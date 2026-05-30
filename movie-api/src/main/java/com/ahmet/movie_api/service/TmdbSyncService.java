package com.ahmet.movie_api.service;

import com.ahmet.movie_api.entity.Genre;
import com.ahmet.movie_api.entity.Movie;
import com.ahmet.movie_api.entity.Platform;
import com.ahmet.movie_api.repository.GenreRepository;
import com.ahmet.movie_api.repository.MovieRepository;
import com.ahmet.movie_api.repository.PlatformRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.http.HttpMethod;
import org.springframework.http.ResponseEntity;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.*;

@Service
@RequiredArgsConstructor
@Slf4j
public class TmdbSyncService {

    private final RestTemplate restTemplate;
    private final GenreRepository genreRepository;
    private final MovieRepository movieRepository;
    private final PlatformRepository platformRepository;

    @Value("${tmdb.api.key}")
    private String apiKey;

    private static final String BASE_URL = "https://api.themoviedb.org/3";
    private static final String IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

    // ===================== GENRE SYNC =====================

    public void syncGenres() {
        String url = BASE_URL + "/genre/movie/list?language=tr-TR&api_key=" + apiKey;
        log.info("Türler TMDB'den çekiliyor: {}", url);

        try {
            ResponseEntity<Map<String, Object>> response = restTemplate.exchange(
                    url,
                    HttpMethod.GET,
                    null,
                    new ParameterizedTypeReference<>() {}
            );

            Map<String, Object> body = response.getBody();
            if (body == null || !body.containsKey("genres")) {
                log.warn("TMDB'den tür verisi alınamadı.");
                return;
            }

            @SuppressWarnings("unchecked")
            List<Map<String, Object>> genres = (List<Map<String, Object>>) body.get("genres");

            int savedCount = 0;
            for (Map<String, Object> genreMap : genres) {
                Long id = ((Number) genreMap.get("id")).longValue();
                String name = (String) genreMap.get("name");

                if (!genreRepository.existsById(id)) {
                    Genre genre = new Genre(id, name);
                    genreRepository.save(genre);
                    savedCount++;
                }
            }
            log.info("Tür senkronizasyonu tamamlandı. {} yeni tür kaydedildi.", savedCount);

        } catch (Exception e) {
            log.error("Türler senkronize edilirken hata oluştu: {}", e.getMessage(), e);
        }
    }

    // ===================== MOVIE SYNC =====================

    @Scheduled(cron = "0 0 3 * * ?", zone = "Europe/Istanbul")
    public void syncMovies() {
        log.info("Günlük TMDB otomatik film senkronizasyonu başlatıldı...");
        log.info("Film senkronizasyonu başlatılıyor...");

        // Önce türleri senkronize et
        syncGenres();

        // Platform tanımları: TMDB provider ID -> Platform bilgisi
        Map<Long, String> platformMap = Map.of(
                8L, "Netflix",
                337L, "Disney Plus"
        );

        for (Map.Entry<Long, String> entry : platformMap.entrySet()) {
            Long providerId = entry.getKey();
            String platformName = entry.getValue();

            // Platformu veritabanında oluştur veya getir
            Platform platform = platformRepository.findById(providerId)
                    .orElseGet(() -> {
                        Platform newPlatform = new Platform(providerId, platformName, null);
                        return platformRepository.save(newPlatform);
                    });

            syncMoviesForPlatform(platform);
        }

        log.info("Film senkronizasyonu tamamlandı.");
    }

    private void syncMoviesForPlatform(Platform platform) {
        int page = 1;
        int totalPages = 1;

        log.info("'{}' platformu için filmler çekiliyor (Provider ID: {})...", platform.getName(), platform.getId());

        while (page <= totalPages && page <= 20) { // Güvenlik: en fazla 20 sayfa
            try {
                String url = BASE_URL + "/discover/movie"
                        + "?api_key=" + apiKey
                        + "&with_watch_providers=" + platform.getId()
                        + "&watch_region=TR"
                        + "&language=tr-TR"
                        + "&sort_by=popularity.desc"
                        + "&page=" + page;

                ResponseEntity<Map<String, Object>> response = restTemplate.exchange(
                        url,
                        HttpMethod.GET,
                        null,
                        new ParameterizedTypeReference<>() {}
                );

                Map<String, Object> body = response.getBody();
                if (body == null) {
                    log.warn("Sayfa {} için boş yanıt alındı.", page);
                    break;
                }

                totalPages = ((Number) body.getOrDefault("total_pages", 1)).intValue();

                @SuppressWarnings("unchecked")
                List<Map<String, Object>> results = (List<Map<String, Object>>) body.get("results");

                if (results == null || results.isEmpty()) {
                    break;
                }

                for (Map<String, Object> movieData : results) {
                    try {
                        processMovie(movieData, platform);
                    } catch (Exception e) {
                        log.error("Film işlenirken hata ({}): {}", movieData.get("title"), e.getMessage());
                    }
                }

                log.info("'{}' platformu - Sayfa {}/{} işlendi ({} film).",
                        platform.getName(), page, totalPages, results.size());
                page++;

            } catch (Exception e) {
                log.error("'{}' platformu için sayfa {} çekilirken hata: {}",
                        platform.getName(), page, e.getMessage(), e);
                break;
            }
        }
    }

    // ===================== MOVIE MAPPING =====================

    private void processMovie(Map<String, Object> movieData, Platform platform) {
        Long movieId = ((Number) movieData.get("id")).longValue();
        String title = (String) movieData.get("title");
        String overview = (String) movieData.get("overview");
        Double voteAverage = movieData.get("vote_average") != null
                ? ((Number) movieData.get("vote_average")).doubleValue()
                : null;
        String posterPath = (String) movieData.get("poster_path");
        String releaseDate = (String) movieData.get("release_date");

        // release_date -> sadece yılı al
        Integer releaseYear = parseYear(releaseDate);

        // poster_path -> tam URL
        String posterUrl = (posterPath != null && !posterPath.isEmpty())
                ? IMAGE_BASE_URL + posterPath
                : null;

        // Filmi DB'den al veya yeni oluştur
        Movie movie = movieRepository.findById(movieId).orElse(new Movie());
        movie.setId(movieId);
        movie.setName(title);
        movie.setSynopsis(overview);
        movie.setImdbRating(voteAverage);
        movie.setReleaseYear(releaseYear);
        movie.setPosterUrl(posterUrl);

        // Genre ilişkilerini kur
        @SuppressWarnings("unchecked")
        List<Number> genreIds = (List<Number>) movieData.get("genre_ids");
        if (genreIds != null) {
            Set<Genre> genres = new HashSet<>();
            for (Number genreId : genreIds) {
                genreRepository.findById(genreId.longValue()).ifPresent(genres::add);
            }
            movie.setGenres(genres);
        }

        // Platform ilişkisini kur
        if (movie.getPlatforms() == null) {
            movie.setPlatforms(new HashSet<>());
        }
        movie.getPlatforms().add(platform);

        movieRepository.save(movie);
    }

    // ===================== YARDIMCI METODLAR =====================

    private Integer parseYear(String releaseDate) {
        if (releaseDate == null || releaseDate.isBlank()) {
            return null;
        }
        try {
            // Format: "2024-05-15" -> 2024
            return Integer.parseInt(releaseDate.substring(0, 4));
        } catch (NumberFormatException | StringIndexOutOfBoundsException e) {
            log.warn("Yıl parse edilemedi: {}", releaseDate);
            return null;
        }
    }
}


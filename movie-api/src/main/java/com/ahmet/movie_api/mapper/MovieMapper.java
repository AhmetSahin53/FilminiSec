package com.ahmet.movie_api.mapper;

import com.ahmet.movie_api.dto.MovieResponseDTO;
import com.ahmet.movie_api.entity.Movie;
import com.ahmet.movie_api.entity.Platform;

import java.util.Comparator;
import java.util.List;
import java.util.stream.Collectors;

public class MovieMapper {

    private MovieMapper() {
        // utility class
    }

    public static MovieResponseDTO toDTO(Movie movie) {
        // Platformları id'ye göre sırala, adlarını " · " ile birleştir
        String platformName = movie.getPlatforms().stream()
                .sorted(Comparator.comparing(Platform::getId))
                .map(Platform::getName)
                .collect(Collectors.joining(" · "));

        return new MovieResponseDTO(
                movie.getId(),
                movie.getPosterUrl(),
                movie.getName(),
                movie.getReleaseYear(),
                movie.getImdbRating(),
                movie.getSynopsis(),
                movie.getCastMembers(),
                movie.getWatchUrl(),
                platformName.isBlank() ? null : platformName
        );
    }

    public static List<MovieResponseDTO> toDTOList(List<Movie> movies) {
        return movies.stream()
                .map(MovieMapper::toDTO)
                .collect(Collectors.toList());
    }
}


package com.ahmet.movie_api.service;

import com.ahmet.movie_api.dto.MovieResponseDTO;
import com.ahmet.movie_api.entity.Movie;
import com.ahmet.movie_api.mapper.MovieMapper;
import com.ahmet.movie_api.repository.MovieRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class MovieService {

    private final MovieRepository movieRepository;

    public List<MovieResponseDTO> getMoviesByPlatformAndGenre(Long platformId, Long genreId) {
        List<Movie> movies;

        if (genreId != null) {
            movies = movieRepository.findByPlatformIdAndGenreId(platformId, genreId);
        } else {
            movies = movieRepository.findByPlatformId(platformId);
        }

        return MovieMapper.toDTOList(movies);
    }

    public MovieResponseDTO getMovieById(Long id) {
        Movie movie = movieRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Film bulunamadı: ID = " + id));
        return MovieMapper.toDTO(movie);
    }

    public List<MovieResponseDTO> searchMovies(String query) {
        List<Movie> movies = movieRepository.findByNameContainingIgnoreCase(query);
        return MovieMapper.toDTOList(movies);
    }
}


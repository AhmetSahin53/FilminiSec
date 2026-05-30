package com.ahmet.movie_api.controller;

import com.ahmet.movie_api.dto.MovieResponseDTO;
import com.ahmet.movie_api.service.MovieService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/movies")
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
public class MovieController {

    private final MovieService movieService;

    @GetMapping("/platform/{platformId}")
    public ResponseEntity<List<MovieResponseDTO>> getMoviesByPlatform(
            @PathVariable Long platformId,
            @RequestParam(required = false) Long genreId) {

        List<MovieResponseDTO> movies = movieService.getMoviesByPlatformAndGenre(platformId, genreId);
        return ResponseEntity.ok(movies);
    }

    @GetMapping("/{id}")
    public ResponseEntity<MovieResponseDTO> getMovieById(@PathVariable Long id) {
        MovieResponseDTO movie = movieService.getMovieById(id);
        return ResponseEntity.ok(movie);
    }

    @GetMapping("/search")
    public ResponseEntity<List<MovieResponseDTO>> searchMovies(
            @RequestParam String query) {
        List<MovieResponseDTO> results = movieService.searchMovies(query);
        return ResponseEntity.ok(results);
    }
}


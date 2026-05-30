package com.ahmet.movie_api.dto;

public record MovieResponseDTO(
        Long id,
        String posterUrl,
        String name,
        Integer year,
        Double imdbRating,
        String synopsis,
        String cast,
        String watchUrl,
        String platformName
) {
}


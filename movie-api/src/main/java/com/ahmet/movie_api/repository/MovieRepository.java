package com.ahmet.movie_api.repository;

import com.ahmet.movie_api.entity.Movie;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MovieRepository extends JpaRepository<Movie, Long> {

    @Query("SELECT m FROM Movie m JOIN m.platforms p WHERE p.id = :platformId")
    List<Movie> findByPlatformId(@Param("platformId") Long platformId);

    @Query("SELECT m FROM Movie m JOIN m.platforms p JOIN m.genres g WHERE p.id = :platformId AND g.id = :genreId")
    List<Movie> findByPlatformIdAndGenreId(@Param("platformId") Long platformId, @Param("genreId") Long genreId);

    List<Movie> findByNameContainingIgnoreCase(String name);
}


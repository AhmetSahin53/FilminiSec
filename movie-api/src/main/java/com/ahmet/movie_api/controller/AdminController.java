package com.ahmet.movie_api.controller;

import com.ahmet.movie_api.service.TmdbSyncService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDateTime;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
@Slf4j
public class AdminController {

    private final TmdbSyncService tmdbSyncService;

    /**
     * Tüm film ve tür senkronizasyonunu manuel tetikler.
     * POST http://localhost:8080/api/admin/sync
     */
    @PostMapping("/sync")
    public ResponseEntity<Map<String, String>> triggerSync() {
        log.info("Manuel senkronizasyon tetiklendi.");
        long start = System.currentTimeMillis();

        try {
            tmdbSyncService.syncMovies();
            long duration = (System.currentTimeMillis() - start) / 1000;
            return ResponseEntity.ok(Map.of(
                    "status", "success",
                    "message", "Senkronizasyon tamamlandı.",
                    "duration", duration + " saniye",
                    "timestamp", LocalDateTime.now().toString()
            ));
        } catch (Exception e) {
            log.error("Manuel senkronizasyon sırasında hata oluştu: {}", e.getMessage(), e);
            return ResponseEntity.internalServerError().body(Map.of(
                    "status", "error",
                    "message", e.getMessage()
            ));
        }
    }

    /**
     * Yalnızca türleri senkronize eder.
     * POST http://localhost:8080/api/admin/sync/genres
     */
    @PostMapping("/sync/genres")
    public ResponseEntity<Map<String, String>> triggerGenreSync() {
        log.info("Manuel tür senkronizasyonu tetiklendi.");
        try {
            tmdbSyncService.syncGenres();
            return ResponseEntity.ok(Map.of(
                    "status", "success",
                    "message", "Tür senkronizasyonu tamamlandı.",
                    "timestamp", LocalDateTime.now().toString()
            ));
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body(Map.of(
                    "status", "error",
                    "message", e.getMessage()
            ));
        }
    }
}



package com.skillswap.controller;

import com.skillswap.dto.ExchangeRequest;
import com.skillswap.dto.ExchangeResponse;
import com.skillswap.entity.ExchangeStatus;
import com.skillswap.service.ExchangeService;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/exchanges")
@CrossOrigin(origins = "http://localhost:5173")
public class ExchangeController {

    private final ExchangeService exchangeService;

    public ExchangeController(ExchangeService exchangeService) {
        this.exchangeService = exchangeService;
    }

    // Create a new exchange request
    @PostMapping
    public ResponseEntity<ExchangeResponse> createExchange(
            @Valid @RequestBody ExchangeRequest request) {

        ExchangeResponse exchange =
                exchangeService.createExchange(request);

        return ResponseEntity.status(HttpStatus.CREATED).body(exchange);
    }

    // Get all exchange requests
    @GetMapping
    public ResponseEntity<?> getAllExchanges() {
        return ResponseEntity.ok(exchangeService.getAllExchanges());
    }

    // Get exchange by ID
    @GetMapping("/{exchangeId}")
    public ResponseEntity<ExchangeResponse> getExchangeById(
            @PathVariable Long exchangeId) {

        return ResponseEntity.ok(
                exchangeService.getExchangeById(exchangeId)
        );
    }

    // Get all exchanges involving a particular user
    @GetMapping("/users/{userId}")
    public ResponseEntity<?> getUserExchanges(
            @PathVariable Long userId) {

        return ResponseEntity.ok(
                exchangeService.getExchangesByUserId(userId)
        );
    }

    // Accept or reject an exchange request
    @PatchMapping("/{exchangeId}/status")
    public ResponseEntity<ExchangeResponse> updateExchangeStatus(
            @PathVariable Long exchangeId,
            @RequestParam ExchangeStatus status) {

        return ResponseEntity.ok(
                exchangeService.updateExchangeStatus(exchangeId, status)
        );
    }

    // Cancel an exchange request
    @PatchMapping("/{exchangeId}/cancel")
    public ResponseEntity<ExchangeResponse> cancelExchange(
            @PathVariable Long exchangeId) {

        return ResponseEntity.ok(
                exchangeService.cancelExchange(exchangeId)
        );
    }

    // Delete an exchange request
    @DeleteMapping("/{exchangeId}")
    public ResponseEntity<Void> deleteExchange(
            @PathVariable Long exchangeId) {

        exchangeService.deleteExchange(exchangeId);

        return ResponseEntity.noContent().build();
    }
}

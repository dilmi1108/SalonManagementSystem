package com.bellehair.salon.controller;

import com.bellehair.salon.entity.Stylist;
import com.bellehair.salon.service.StylistService;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/stylists")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:3000")
public class StylistController {

    private final StylistService stylistService;

    @GetMapping
    public ResponseEntity<List<Stylist>> getStylists(@RequestParam(value = "activeOnly", defaultValue = "false") boolean activeOnly) {
        if (activeOnly) {
            return ResponseEntity.ok(stylistService.getActiveStylists());
        }
        return ResponseEntity.ok(stylistService.getAllStylists());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Stylist> getStylist(@PathVariable Integer id) {
        return ResponseEntity.ok(stylistService.getStylistById(id));
    }

    @PostMapping
    public ResponseEntity<Stylist> createStylist(@RequestBody Stylist stylist) {
        return ResponseEntity.ok(stylistService.createStylist(stylist));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Stylist> updateStylist(@PathVariable Integer id, @RequestBody Stylist stylist) {
        return ResponseEntity.ok(stylistService.updateStylist(id, stylist));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteStylist(@PathVariable Integer id) {
        stylistService.deleteStylist(id);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/{id}/availability")
    public ResponseEntity<List<String>> getAvailability(
            @PathVariable Integer id,
            @RequestParam("date") @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date
    ) {
        return ResponseEntity.ok(stylistService.getAvailableTimeSlots(id, date));
    }
}

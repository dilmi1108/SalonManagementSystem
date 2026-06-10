package com.bellehair.salon.controller;

import com.bellehair.salon.entity.SalonPackage;
import com.bellehair.salon.service.PackageService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/packages")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:3000")
public class PackageController {

    private final PackageService packageService;

    @GetMapping
    public ResponseEntity<List<SalonPackage>> getPackages(@RequestParam(value = "activeOnly", defaultValue = "false") boolean activeOnly) {
        if (activeOnly) {
            return ResponseEntity.ok(packageService.getActivePackages());
        }
        return ResponseEntity.ok(packageService.getAllPackages());
    }

    @GetMapping("/{id}")
    public ResponseEntity<SalonPackage> getPackage(@PathVariable Integer id) {
        return ResponseEntity.ok(packageService.getPackageById(id));
    }

    @PostMapping
    public ResponseEntity<SalonPackage> createPackage(@RequestBody SalonPackage salonPackage) {
        return ResponseEntity.ok(packageService.createPackage(salonPackage));
    }

    @PutMapping("/{id}")
    public ResponseEntity<SalonPackage> updatePackage(@PathVariable Integer id, @RequestBody SalonPackage packageDetails) {
        return ResponseEntity.ok(packageService.updatePackage(id, packageDetails));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletePackage(@PathVariable Integer id) {
        packageService.deletePackage(id);
        return ResponseEntity.ok().build();
    }
}

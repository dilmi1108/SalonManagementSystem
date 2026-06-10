package com.bellehair.salon.controller;

import com.bellehair.salon.entity.GalleryImage;
import com.bellehair.salon.service.GalleryService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/gallery")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:3000")
public class GalleryController {

    private final GalleryService galleryService;

    @GetMapping
    public ResponseEntity<List<GalleryImage>> getImages(@RequestParam(value = "type", required = false) String type) {
        if (type != null) {
            return ResponseEntity.ok(galleryService.getImagesByType(type));
        }
        return ResponseEntity.ok(galleryService.getAllImages());
    }

    @PostMapping
    public ResponseEntity<GalleryImage> addImage(@RequestBody GalleryImage image) {
        return ResponseEntity.ok(galleryService.addImage(image));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteImage(@PathVariable Integer id) {
        galleryService.deleteImage(id);
        return ResponseEntity.ok().build();
    }
}

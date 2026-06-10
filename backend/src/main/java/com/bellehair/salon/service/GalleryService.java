package com.bellehair.salon.service;

import com.bellehair.salon.entity.GalleryImage;
import com.bellehair.salon.repository.GalleryRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class GalleryService {
    private final GalleryRepository galleryRepository;

    public List<GalleryImage> getAllImages() {
        return galleryRepository.findAll();
    }

    public List<GalleryImage> getImagesByType(String type) {
        return galleryRepository.findByType(type);
    }

    public GalleryImage addImage(GalleryImage image) {
        return galleryRepository.save(image);
    }

    public void deleteImage(Integer id) {
        galleryRepository.deleteById(id);
    }
}

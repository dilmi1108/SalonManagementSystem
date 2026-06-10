package com.bellehair.salon.repository;

import com.bellehair.salon.entity.GalleryImage;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface GalleryRepository extends JpaRepository<GalleryImage, Integer> {
    List<GalleryImage> findByType(String type);
}

package com.bellehair.salon.repository;

import com.bellehair.salon.entity.Review;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ReviewRepository extends JpaRepository<Review, Integer> {
    List<Review> findByStatus(String status);
}

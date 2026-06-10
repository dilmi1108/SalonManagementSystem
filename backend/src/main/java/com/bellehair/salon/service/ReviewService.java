package com.bellehair.salon.service;

import com.bellehair.salon.entity.Review;
import com.bellehair.salon.entity.User;
import com.bellehair.salon.repository.ReviewRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ReviewService {
    private final ReviewRepository reviewRepository;

    public Review submitReview(User user, Integer rating, String comment) {
        if (rating < 1 || rating > 5) {
            throw new RuntimeException("Rating must be between 1 and 5");
        }
        Review review = Review.builder()
                .user(user)
                .rating(rating)
                .comment(comment)
                .status("PENDING")
                .build();
        return reviewRepository.save(review);
    }

    public List<Review> getApprovedReviews() {
        return reviewRepository.findByStatus("APPROVED");
    }

    public List<Review> getAllReviews() {
        return reviewRepository.findAll();
    }

    public Review approveReview(Integer reviewId) {
        Review review = reviewRepository.findById(reviewId)
                .orElseThrow(() -> new RuntimeException("Review not found"));
        review.setStatus("APPROVED");
        return reviewRepository.save(review);
    }

    public void deleteReview(Integer reviewId) {
        reviewRepository.deleteById(reviewId);
    }
}

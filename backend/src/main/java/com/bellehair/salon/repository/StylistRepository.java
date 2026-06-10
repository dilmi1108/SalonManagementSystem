package com.bellehair.salon.repository;

import com.bellehair.salon.entity.Stylist;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface StylistRepository extends JpaRepository<Stylist, Integer> {
    List<Stylist> findByActiveTrue();
}

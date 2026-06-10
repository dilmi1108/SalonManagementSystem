package com.bellehair.salon.repository;

import com.bellehair.salon.entity.SalonPackage;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface PackageRepository extends JpaRepository<SalonPackage, Integer> {
    List<SalonPackage> findByActiveTrue();
}

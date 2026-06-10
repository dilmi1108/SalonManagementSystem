package com.bellehair.salon.repository;

import com.bellehair.salon.entity.Service;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ServiceRepository extends JpaRepository<Service, Integer> {
    List<Service> findByActiveTrue();
}

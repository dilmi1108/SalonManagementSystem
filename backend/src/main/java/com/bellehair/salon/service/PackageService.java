package com.bellehair.salon.service;

import com.bellehair.salon.entity.SalonPackage;
import com.bellehair.salon.repository.PackageRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class PackageService {
    private final PackageRepository packageRepository;

    public List<SalonPackage> getAllPackages() {
        return packageRepository.findAll();
    }

    public List<SalonPackage> getActivePackages() {
        return packageRepository.findByActiveTrue();
    }

    public SalonPackage getPackageById(Integer id) {
        return packageRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Package not found"));
    }

    public SalonPackage createPackage(SalonPackage salonPackage) {
        return packageRepository.save(salonPackage);
    }

    public SalonPackage updatePackage(Integer id, SalonPackage packageDetails) {
        SalonPackage salonPackage = getPackageById(id);
        salonPackage.setName(packageDetails.getName());
        salonPackage.setDescription(packageDetails.getDescription());
        salonPackage.setPrice(packageDetails.getPrice());
        salonPackage.setActive(packageDetails.getActive());
        if (packageDetails.getServices() != null) {
            salonPackage.setServices(packageDetails.getServices());
        }
        return packageRepository.save(salonPackage);
    }

    public void deletePackage(Integer id) {
        SalonPackage salonPackage = getPackageById(id);
        salonPackage.setActive(false);
        packageRepository.save(salonPackage);
    }
}

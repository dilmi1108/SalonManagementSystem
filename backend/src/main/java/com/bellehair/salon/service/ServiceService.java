package com.bellehair.salon.service;

import com.bellehair.salon.entity.Service;
import com.bellehair.salon.repository.ServiceRepository;
import lombok.RequiredArgsConstructor;

import java.util.List;

@org.springframework.stereotype.Service
@RequiredArgsConstructor
public class ServiceService {
    private final ServiceRepository serviceRepository;

    public List<Service> getAllServices() {
        return serviceRepository.findAll();
    }

    public List<Service> getActiveServices() {
        return serviceRepository.findByActiveTrue();
    }

    public Service getServiceById(Integer id) {
        return serviceRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Service not found"));
    }

    public Service createService(Service service) {
        return serviceRepository.save(service);
    }

    public Service updateService(Integer id, Service serviceDetails) {
        Service service = getServiceById(id);
        service.setName(serviceDetails.getName());
        service.setDescription(serviceDetails.getDescription());
        service.setDurationMinutes(serviceDetails.getDurationMinutes());
        service.setPrice(serviceDetails.getPrice());
        service.setImageUrl(serviceDetails.getImageUrl());
        service.setActive(serviceDetails.getActive());
        return serviceRepository.save(service);
    }

    public void deleteService(Integer id) {
        Service service = getServiceById(id);
        service.setActive(false);
        serviceRepository.save(service);
    }
}

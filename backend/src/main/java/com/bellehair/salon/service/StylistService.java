package com.bellehair.salon.service;

import com.bellehair.salon.entity.Stylist;
import com.bellehair.salon.repository.AppointmentRepository;
import com.bellehair.salon.repository.StylistRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class StylistService {

    private final StylistRepository stylistRepository;
    private final AppointmentRepository appointmentRepository;

    private static final List<String> STANDARD_SLOTS = List.of(
            "09:00 AM - 10:00 AM",
            "10:00 AM - 11:00 AM",
            "11:00 AM - 12:00 PM",
            "01:00 PM - 02:00 PM",
            "02:00 PM - 03:00 PM",
            "03:00 PM - 04:00 PM",
            "04:00 PM - 05:00 PM"
    );

    public List<Stylist> getAllStylists() {
        return stylistRepository.findAll();
    }

    public List<Stylist> getActiveStylists() {
        return stylistRepository.findByActiveTrue();
    }

    public Stylist getStylistById(Integer id) {
        return stylistRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Stylist not found"));
    }

    public Stylist createStylist(Stylist stylist) {
        return stylistRepository.save(stylist);
    }

    public Stylist updateStylist(Integer id, Stylist stylistDetails) {
        Stylist stylist = getStylistById(id);
        stylist.setName(stylistDetails.getName());
        stylist.setExperienceYears(stylistDetails.getExperienceYears());
        stylist.setSpecialty(stylistDetails.getSpecialty());
        stylist.setProfileImageUrl(stylistDetails.getProfileImageUrl());
        stylist.setAvailabilitySchedule(stylistDetails.getAvailabilitySchedule());
        stylist.setActive(stylistDetails.getActive());
        return stylistRepository.save(stylist);
    }

    public void deleteStylist(Integer id) {
        Stylist stylist = getStylistById(id);
        stylist.setActive(false);
        stylistRepository.save(stylist);
    }

    public List<String> getAvailableTimeSlots(Integer stylistId, LocalDate date) {
        Stylist stylist = getStylistById(stylistId);
        if (!stylist.getActive()) {
            return new ArrayList<>();
        }

        List<String> bookedSlots = appointmentRepository.findBookedSlotsByStylistAndDate(stylistId, date);

        return STANDARD_SLOTS.stream()
                .filter(slot -> !bookedSlots.contains(slot))
                .toList();
    }
}

package com.bellehair.salon.service;

import com.bellehair.salon.dto.AppointmentRequest;
import com.bellehair.salon.entity.*;
import com.bellehair.salon.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class AppointmentService {

    private final AppointmentRepository appointmentRepository;
    private final UserRepository userRepository;
    private final StylistRepository stylistRepository;
    private final ServiceRepository serviceRepository;
    private final PackageRepository packageRepository;
    private final NotificationService notificationService;

    public Appointment createAppointment(User user, AppointmentRequest request) {
        List<String> bookedSlots = appointmentRepository.findBookedSlotsByStylistAndDate(request.getStylistId(), request.getAppointmentDate());
        if (bookedSlots.contains(request.getTimeSlot())) {
            throw new RuntimeException("Stylist is already booked for this time slot");
        }

        Stylist stylist = stylistRepository.findById(request.getStylistId())
                .orElseThrow(() -> new RuntimeException("Stylist not found"));

        com.bellehair.salon.entity.Service service = null;
        SalonPackage salonPackage = null;
        BigDecimal totalAmount = BigDecimal.ZERO;

        if (request.getServiceId() != null) {
            service = serviceRepository.findById(request.getServiceId())
                    .orElseThrow(() -> new RuntimeException("Service not found"));
            totalAmount = service.getPrice();
        } else if (request.getPackageId() != null) {
            salonPackage = packageRepository.findById(request.getPackageId())
                    .orElseThrow(() -> new RuntimeException("Package not found"));
            totalAmount = salonPackage.getPrice();
        } else {
            throw new RuntimeException("Either a service or a package must be selected");
        }

        BigDecimal advancePayment = totalAmount.multiply(new BigDecimal("0.30"));

        Appointment appointment = Appointment.builder()
                .user(user)
                .stylist(stylist)
                .service(service)
                .salonPackage(salonPackage)
                .appointmentDate(request.getAppointmentDate())
                .timeSlot(request.getTimeSlot())
                .status("PENDING")
                .totalAmount(totalAmount)
                .advancePaymentAmount(advancePayment)
                .build();

        Appointment savedAppointment = appointmentRepository.save(appointment);

        notificationService.sendNotification(user, "Appointment Pending Payment", 
                "Your booking for " + (service != null ? service.getName() : salonPackage.getName()) + 
                " on " + request.getAppointmentDate() + " at " + request.getTimeSlot() + 
                " is pending. Please complete the 30% advance payment (Rs. " + advancePayment + ") to confirm.");

        return savedAppointment;
    }

    public List<Appointment> getClientAppointments(User user) {
        return appointmentRepository.findByUser(user);
    }

    public List<Appointment> getAllAppointments() {
        return appointmentRepository.findAll();
    }

    public Appointment getAppointmentById(Integer id) {
        return appointmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Appointment not found"));
    }

    public Appointment updateStatus(Integer id, String status) {
        Appointment appointment = getAppointmentById(id);
        String oldStatus = appointment.getStatus();
        appointment.setStatus(status);
        Appointment updated = appointmentRepository.save(appointment);

        if ("COMPLETED".equals(status) && !"COMPLETED".equals(oldStatus)) {
            int pointsEarned = appointment.getTotalAmount().divide(new BigDecimal("100")).intValue();
            User user = appointment.getUser();
            user.setLoyaltyPoints(user.getLoyaltyPoints() + pointsEarned);
            userRepository.save(user);

            notificationService.sendNotification(user, "Loyalty Points Earned!", 
                    "Congratulations! You completed your appointment and earned " + pointsEarned + " loyalty points. Total points: " + user.getLoyaltyPoints());
        }

        if ("CANCELLED".equals(status)) {
            notificationService.sendNotification(appointment.getUser(), "Appointment Cancelled", 
                    "Your appointment on " + appointment.getAppointmentDate() + " has been cancelled.");
        } else if ("CONFIRMED".equals(status)) {
            notificationService.sendNotification(appointment.getUser(), "Appointment Confirmed!", 
                    "Your appointment on " + appointment.getAppointmentDate() + " is now confirmed. We look forward to seeing you!");
        }

        return updated;
    }

    public Appointment assignStylist(Integer id, Integer stylistId) {
        Appointment appointment = getAppointmentById(id);
        Stylist stylist = stylistRepository.findById(stylistId)
                .orElseThrow(() -> new RuntimeException("Stylist not found"));
        
        appointment.setStylist(stylist);
        Appointment updated = appointmentRepository.save(appointment);

        notificationService.sendNotification(appointment.getUser(), "Stylist Assigned", 
                "Stylist " + stylist.getName() + " has been assigned to your appointment on " + appointment.getAppointmentDate());

        return updated;
    }
    
    public Appointment reschedule(Integer id, LocalDate newDate, String newSlot) {
        Appointment appointment = getAppointmentById(id);
        
        List<String> bookedSlots = appointmentRepository.findBookedSlotsByStylistAndDate(appointment.getStylist().getId(), newDate);
        if (bookedSlots.contains(newSlot)) {
            throw new RuntimeException("Stylist is booked for this rescheduled slot");
        }
        
        appointment.setAppointmentDate(newDate);
        appointment.setTimeSlot(newSlot);
        Appointment updated = appointmentRepository.save(appointment);
        
        notificationService.sendNotification(appointment.getUser(), "Appointment Rescheduled", 
                "Your appointment has been rescheduled to " + newDate + " at " + newSlot);
        
        return updated;
    }
}

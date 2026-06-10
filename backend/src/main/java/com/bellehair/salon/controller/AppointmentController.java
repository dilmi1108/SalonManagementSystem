package com.bellehair.salon.controller;

import com.bellehair.salon.dto.AppointmentRequest;
import com.bellehair.salon.entity.Appointment;
import com.bellehair.salon.entity.User;
import com.bellehair.salon.service.AppointmentService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/appointments")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:3000")
public class AppointmentController {

    private final AppointmentService appointmentService;

    @PostMapping("/book")
    public ResponseEntity<Appointment> bookAppointment(
            @AuthenticationPrincipal User user,
            @RequestBody AppointmentRequest request
    ) {
        return ResponseEntity.ok(appointmentService.createAppointment(user, request));
    }

    @GetMapping("/my-bookings")
    public ResponseEntity<List<Appointment>> getMyBookings(@AuthenticationPrincipal User user) {
        return ResponseEntity.ok(appointmentService.getClientAppointments(user));
    }

    @GetMapping("/all")
    public ResponseEntity<List<Appointment>> getAllAppointments() {
        return ResponseEntity.ok(appointmentService.getAllAppointments());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Appointment> getAppointment(@PathVariable Integer id) {
        return ResponseEntity.ok(appointmentService.getAppointmentById(id));
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<Appointment> updateStatus(
            @PathVariable Integer id,
            @RequestBody Map<String, String> body
    ) {
        String status = body.get("status");
        return ResponseEntity.ok(appointmentService.updateStatus(id, status));
    }

    @PutMapping("/{id}/assign-stylist")
    public ResponseEntity<Appointment> assignStylist(
            @PathVariable Integer id,
            @RequestBody Map<String, Integer> body
    ) {
        Integer stylistId = body.get("stylistId");
        return ResponseEntity.ok(appointmentService.assignStylist(id, stylistId));
    }
    
    @PutMapping("/{id}/reschedule")
    public ResponseEntity<Appointment> reschedule(
            @PathVariable Integer id,
            @RequestBody Map<String, Object> body
    ) {
        LocalDate date = LocalDate.parse(body.get("date").toString());
        String timeSlot = body.get("timeSlot").toString();
        return ResponseEntity.ok(appointmentService.reschedule(id, date, timeSlot));
    }
}

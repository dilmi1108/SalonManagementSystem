package com.bellehair.salon.repository;

import com.bellehair.salon.entity.Appointment;
import com.bellehair.salon.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDate;
import java.util.List;

public interface AppointmentRepository extends JpaRepository<Appointment, Integer> {
    List<Appointment> findByUser(User user);
    List<Appointment> findByAppointmentDate(LocalDate date);
    
    @Query("SELECT a FROM Appointment a WHERE a.appointmentDate >= :startDate AND a.appointmentDate <= :endDate")
    List<Appointment> findAppointmentsInDateRange(@Param("startDate") LocalDate startDate, @Param("endDate") LocalDate endDate);

    @Query("SELECT a.timeSlot FROM Appointment a WHERE a.stylist.id = :stylistId AND a.appointmentDate = :date AND a.status <> 'CANCELLED'")
    List<String> findBookedSlotsByStylistAndDate(@Param("stylistId") Integer stylistId, @Param("date") LocalDate date);
}

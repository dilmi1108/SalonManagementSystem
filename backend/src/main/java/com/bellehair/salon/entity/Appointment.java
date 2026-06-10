package com.bellehair.salon.entity;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "appointments")
public class Appointment {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "stylist_id", nullable = false)
    private Stylist stylist;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "service_id")
    private Service service;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "package_id")
    private SalonPackage salonPackage;

    @Column(name = "appointment_date", nullable = false)
    private LocalDate appointmentDate;

    @Column(name = "time_slot", nullable = false, length = 50)
    private String timeSlot;

    @Column(nullable = false, length = 50)
    private String status = "PENDING"; // PENDING, CONFIRMED, COMPLETED, CANCELLED

    @Column(name = "advance_payment_amount", nullable = false, precision = 10, scale = 2)
    private BigDecimal advancePaymentAmount;

    @Column(name = "total_amount", nullable = false, precision = 10, scale = 2)
    private BigDecimal totalAmount;

    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt = LocalDateTime.now();

    public Appointment() {}

    public Appointment(Integer id, User user, Stylist stylist, Service service, SalonPackage salonPackage, LocalDate appointmentDate, String timeSlot, String status, BigDecimal advancePaymentAmount, BigDecimal totalAmount, LocalDateTime createdAt) {
        this.id = id;
        this.user = user;
        this.stylist = stylist;
        this.service = service;
        this.salonPackage = salonPackage;
        this.appointmentDate = appointmentDate;
        this.timeSlot = timeSlot;
        this.status = status != null ? status : "PENDING";
        this.advancePaymentAmount = advancePaymentAmount;
        this.totalAmount = totalAmount;
        this.createdAt = createdAt != null ? createdAt : LocalDateTime.now();
    }

    public Integer getId() { return id; }
    public void setId(Integer id) { this.id = id; }

    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }

    public Stylist getStylist() { return stylist; }
    public void setStylist(Stylist stylist) { this.stylist = stylist; }

    public Service getService() { return service; }
    public void setService(Service service) { this.service = service; }

    public SalonPackage getSalonPackage() { return salonPackage; }
    public void setSalonPackage(SalonPackage salonPackage) { this.salonPackage = salonPackage; }

    public LocalDate getAppointmentDate() { return appointmentDate; }
    public void setAppointmentDate(LocalDate appointmentDate) { this.appointmentDate = appointmentDate; }

    public String getTimeSlot() { return timeSlot; }
    public void setTimeSlot(String timeSlot) { this.timeSlot = timeSlot; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public BigDecimal getAdvancePaymentAmount() { return advancePaymentAmount; }
    public void setAdvancePaymentAmount(BigDecimal advancePaymentAmount) { this.advancePaymentAmount = advancePaymentAmount; }

    public BigDecimal getTotalAmount() { return totalAmount; }
    public void setTotalAmount(BigDecimal totalAmount) { this.totalAmount = totalAmount; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private Integer id;
        private User user;
        private Stylist stylist;
        private Service service;
        private SalonPackage salonPackage;
        private LocalDate appointmentDate;
        private String timeSlot;
        private String status = "PENDING";
        private BigDecimal advancePaymentAmount;
        private BigDecimal totalAmount;
        private LocalDateTime createdAt = LocalDateTime.now();

        public Builder id(Integer id) { this.id = id; return this; }
        public Builder user(User user) { this.user = user; return this; }
        public Builder stylist(Stylist stylist) { this.stylist = stylist; return this; }
        public Builder service(Service service) { this.service = service; return this; }
        public Builder salonPackage(SalonPackage salonPackage) { this.salonPackage = salonPackage; return this; }
        public Builder appointmentDate(LocalDate appointmentDate) { this.appointmentDate = appointmentDate; return this; }
        public Builder timeSlot(String timeSlot) { this.timeSlot = timeSlot; return this; }
        public Builder status(String status) { this.status = status; return this; }
        public Builder advancePaymentAmount(BigDecimal advancePaymentAmount) { this.advancePaymentAmount = advancePaymentAmount; return this; }
        public Builder totalAmount(BigDecimal totalAmount) { this.totalAmount = totalAmount; return this; }
        public Builder createdAt(LocalDateTime createdAt) { this.createdAt = createdAt; return this; }

        public Appointment build() {
            return new Appointment(id, user, stylist, service, salonPackage, appointmentDate, timeSlot, status, advancePaymentAmount, totalAmount, createdAt);
        }
    }
}

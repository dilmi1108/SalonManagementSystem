package com.bellehair.salon.dto;

import java.time.LocalDate;

public class AppointmentRequest {
    private Integer stylistId;
    private Integer serviceId;
    private Integer packageId;
    private LocalDate appointmentDate;
    private String timeSlot;

    public AppointmentRequest() {}

    public AppointmentRequest(Integer stylistId, Integer serviceId, Integer packageId, LocalDate appointmentDate, String timeSlot) {
        this.stylistId = stylistId;
        this.serviceId = serviceId;
        this.packageId = packageId;
        this.appointmentDate = appointmentDate;
        this.timeSlot = timeSlot;
    }

    public Integer getStylistId() { return stylistId; }
    public void setStylistId(Integer stylistId) { this.stylistId = stylistId; }

    public Integer getServiceId() { return serviceId; }
    public void setServiceId(Integer serviceId) { this.serviceId = serviceId; }

    public Integer getPackageId() { return packageId; }
    public void setPackageId(Integer packageId) { this.packageId = packageId; }

    public LocalDate getAppointmentDate() { return appointmentDate; }
    public void setAppointmentDate(LocalDate appointmentDate) { this.appointmentDate = appointmentDate; }

    public String getTimeSlot() { return timeSlot; }
    public void setTimeSlot(String timeSlot) { this.timeSlot = timeSlot; }
}

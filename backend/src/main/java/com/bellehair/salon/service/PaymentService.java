package com.bellehair.salon.service;

import com.bellehair.salon.dto.PaymentRequest;
import com.bellehair.salon.entity.Appointment;
import com.bellehair.salon.entity.Payment;
import com.bellehair.salon.repository.PaymentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class PaymentService {

    private final PaymentRepository paymentRepository;
    private final AppointmentService appointmentService;
    private final NotificationService notificationService;

    public Payment processPayment(PaymentRequest request) {
        Appointment appointment = appointmentService.getAppointmentById(request.getAppointmentId());

        Payment payment = Payment.builder()
                .appointment(appointment)
                .transactionId(request.getTransactionId())
                .paymentGateway(request.getPaymentGateway())
                .amount(request.getAmount())
                .paymentStatus("PAID")
                .build();

        Payment savedPayment = paymentRepository.save(payment);

        appointmentService.updateStatus(appointment.getId(), "CONFIRMED");

        notificationService.sendNotification(appointment.getUser(), "Payment Successful!", 
                "Your advance payment of Rs. " + request.getAmount() + " was successfully processed. " +
                "Transaction ID: " + request.getTransactionId() + ". Your appointment is now Confirmed!");

        return savedPayment;
    }

    public List<Payment> getAllPayments() {
        return paymentRepository.findAll();
    }
}

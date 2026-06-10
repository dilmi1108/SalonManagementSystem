package com.bellehair.salon.dto;

import java.math.BigDecimal;

public class PaymentRequest {
    private Integer appointmentId;
    private String transactionId;
    private String paymentGateway;
    private BigDecimal amount;

    public PaymentRequest() {}

    public PaymentRequest(Integer appointmentId, String transactionId, String paymentGateway, BigDecimal amount) {
        this.appointmentId = appointmentId;
        this.transactionId = transactionId;
        this.paymentGateway = paymentGateway;
        this.amount = amount;
    }

    public Integer getAppointmentId() { return appointmentId; }
    public void setAppointmentId(Integer appointmentId) { this.appointmentId = appointmentId; }

    public String getTransactionId() { return transactionId; }
    public void setTransactionId(String transactionId) { this.transactionId = transactionId; }

    public String getPaymentGateway() { return paymentGateway; }
    public void setPaymentGateway(String paymentGateway) { this.paymentGateway = paymentGateway; }

    public BigDecimal getAmount() { return amount; }
    public void setAmount(BigDecimal amount) { this.amount = amount; }
}

package com.bellehair.salon.service;

import com.bellehair.salon.entity.Appointment;
import com.bellehair.salon.entity.User;
import com.bellehair.salon.repository.AppointmentRepository;
import com.bellehair.salon.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ReportService {

    private final AppointmentRepository appointmentRepository;
    private final UserRepository userRepository;

    public Map<String, Object> getDashboardStats() {
        Map<String, Object> stats = new HashMap<>();

        List<User> clients = userRepository.findAll().stream()
                .filter(u -> "ROLE_CLIENT".equals(u.getRole().getName()))
                .toList();
        stats.put("totalCustomers", clients.size());

        List<Appointment> allAppointments = appointmentRepository.findAll();
        stats.put("totalAppointments", allAppointments.size());

        long todaysAppointmentsCount = allAppointments.stream()
                .filter(a -> a.getAppointmentDate().equals(LocalDate.now()))
                .count();
        stats.put("todaysAppointments", todaysAppointmentsCount);

        LocalDate startOfMonth = LocalDate.now().withDayOfMonth(1);
        BigDecimal monthlyRevenue = allAppointments.stream()
                .filter(a -> !a.getAppointmentDate().isBefore(startOfMonth))
                .filter(a -> "CONFIRMED".equals(a.getStatus()) || "COMPLETED".equals(a.getStatus()))
                .map(Appointment::getTotalAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);
        stats.put("monthlyRevenue", monthlyRevenue);

        long pendingPaymentsCount = allAppointments.stream()
                .filter(a -> "PENDING".equals(a.getStatus()))
                .count();
        stats.put("pendingPayments", pendingPaymentsCount);

        return stats;
    }

    public Map<String, Double> getServicePopularity() {
        List<Appointment> appointments = appointmentRepository.findAll();
        Map<String, Long> counts = appointments.stream()
                .filter(a -> a.getService() != null)
                .collect(Collectors.groupingBy(a -> a.getService().getName(), Collectors.counting()));
        
        appointments.stream()
                .filter(a -> a.getSalonPackage() != null)
                .forEach(a -> {
                    String name = a.getSalonPackage().getName();
                    counts.put(name, counts.getOrDefault(name, 0L) + 1);
                });

        Map<String, Double> popularity = new HashMap<>();
        counts.forEach((k, v) -> popularity.put(k, v.doubleValue()));
        return popularity;
    }

    public Map<String, Double> getRevenueReport() {
        Map<String, Double> revenue = new HashMap<>();
        List<Appointment> all = appointmentRepository.findAll();
        
        for (int i = 0; i < 6; i++) {
            LocalDate monthDate = LocalDate.now().minusMonths(i);
            String monthName = monthDate.getMonth().toString() + " " + monthDate.getYear();
            
            BigDecimal sum = all.stream()
                    .filter(a -> a.getAppointmentDate().getMonth() == monthDate.getMonth() 
                            && a.getAppointmentDate().getYear() == monthDate.getYear())
                    .filter(a -> "CONFIRMED".equals(a.getStatus()) || "COMPLETED".equals(a.getStatus()))
                    .map(Appointment::getTotalAmount)
                    .reduce(BigDecimal.ZERO, BigDecimal::add);
                    
            revenue.put(monthName, sum.doubleValue());
        }
        return revenue;
    }

    public String exportRevenueReportCSV() {
        StringBuilder csv = new StringBuilder();
        csv.append("Month,Revenue (Rs.)\n");
        Map<String, Double> report = getRevenueReport();
        report.forEach((month, rev) -> csv.append(month).append(",").append(rev).append("\n"));
        return csv.toString();
    }
}

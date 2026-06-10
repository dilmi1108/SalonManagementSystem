package com.bellehair.salon.controller;

import com.bellehair.salon.service.ReportService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/reports")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:3000")
public class ReportController {

    private final ReportService reportService;

    @GetMapping("/dashboard")
    public ResponseEntity<Map<String, Object>> getDashboardStats() {
        return ResponseEntity.ok(reportService.getDashboardStats());
    }

    @GetMapping("/service-popularity")
    public ResponseEntity<Map<String, Double>> getServicePopularity() {
        return ResponseEntity.ok(reportService.getServicePopularity());
    }

    @GetMapping("/revenue")
    public ResponseEntity<Map<String, Double>> getRevenue() {
        return ResponseEntity.ok(reportService.getRevenueReport());
    }

    @GetMapping("/export/csv")
    public ResponseEntity<byte[]> exportCSV() {
        String csvContent = reportService.exportRevenueReportCSV();
        byte[] csvBytes = csvContent.getBytes();
        
        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=revenue_report.csv")
                .contentType(MediaType.parseMediaType("text/csv"))
                .body(csvBytes);
    }
}

package com.bellehair.salon.service;

import com.bellehair.salon.entity.Notification;
import com.bellehair.salon.entity.User;
import com.bellehair.salon.repository.NotificationRepository;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class NotificationService {

    private static final Logger log = LoggerFactory.getLogger(NotificationService.class);
    private final NotificationRepository notificationRepository;

    public void sendNotification(User user, String title, String message) {
        Notification notification = Notification.builder()
                .user(user)
                .title(title)
                .message(message)
                .isRead(false)
                .build();
        notificationRepository.save(notification);

        // Mock Email Notification
        log.info("MOCK EMAIL SENT to {}: [{}] {}", user.getEmail(), title, message);

        // Mock SMS Reminder
        if (user.getPhoneNumber() != null && !user.getPhoneNumber().isEmpty()) {
            log.info("MOCK SMS SENT to {}: {}", user.getPhoneNumber(), message);
        }
    }

    public List<Notification> getUserNotifications(User user) {
        return notificationRepository.findByUserOrderByCreatedAtDesc(user);
    }

    public List<Notification> getUnreadNotifications(User user) {
        return notificationRepository.findByUserAndIsReadFalseOrderByCreatedAtDesc(user);
    }

    public void markAsRead(Integer notificationId) {
        notificationRepository.findById(notificationId).ifPresent(n -> {
            n.setIsRead(true);
            notificationRepository.save(n);
        });
    }
}

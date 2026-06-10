package com.bellehair.salon.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "gallery")
public class GalleryImage {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "service_id")
    private Service service;

    @Column(name = "before_image_url")
    private String beforeImageUrl;

    @Column(name = "after_image_url")
    private String afterImageUrl;

    @Column(length = 100)
    private String title;

    @Column(nullable = false, length = 50)
    private String type = "SHOWCASE";

    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt = LocalDateTime.now();

    public GalleryImage() {}

    public GalleryImage(Integer id, Service service, String beforeImageUrl, String afterImageUrl, String title, String type, LocalDateTime createdAt) {
        this.id = id;
        this.service = service;
        this.beforeImageUrl = beforeImageUrl;
        this.afterImageUrl = afterImageUrl;
        this.title = title;
        this.type = type != null ? type : "SHOWCASE";
        this.createdAt = createdAt != null ? createdAt : LocalDateTime.now();
    }

    public Integer getId() { return id; }
    public void setId(Integer id) { this.id = id; }

    public Service getService() { return service; }
    public void setService(Service service) { this.service = service; }

    public String getBeforeImageUrl() { return beforeImageUrl; }
    public void setBeforeImageUrl(String beforeImageUrl) { this.beforeImageUrl = beforeImageUrl; }

    public String getAfterImageUrl() { return afterImageUrl; }
    public void setAfterImageUrl(String afterImageUrl) { this.afterImageUrl = afterImageUrl; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getType() { return type; }
    public void setType(String type) { this.type = type; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private Integer id;
        private Service service;
        private String beforeImageUrl;
        private String afterImageUrl;
        private String title;
        private String type = "SHOWCASE";
        private LocalDateTime createdAt = LocalDateTime.now();

        public Builder id(Integer id) { this.id = id; return this; }
        public Builder service(Service service) { this.service = service; return this; }
        public Builder beforeImageUrl(String beforeImageUrl) { this.beforeImageUrl = beforeImageUrl; return this; }
        public Builder afterImageUrl(String afterImageUrl) { this.afterImageUrl = afterImageUrl; return this; }
        public Builder title(String title) { this.title = title; return this; }
        public Builder type(String type) { this.type = type; return this; }
        public Builder createdAt(LocalDateTime createdAt) { this.createdAt = createdAt; return this; }

        public GalleryImage build() {
            return new GalleryImage(id, service, beforeImageUrl, afterImageUrl, title, type, createdAt);
        }
    }
}

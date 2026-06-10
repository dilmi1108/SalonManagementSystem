package com.bellehair.salon.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "stylists")
public class Stylist {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(nullable = false, length = 100)
    private String name;

    @Column(name = "experience_years", nullable = false)
    private Integer experienceYears;

    @Column(nullable = false, length = 100)
    private String specialty;

    @Column(name = "profile_image_url")
    private String profileImageUrl;

    @Column(name = "availability_schedule", columnDefinition = "TEXT")
    private String availabilitySchedule;

    @Column(nullable = false)
    private Boolean active = true;

    public Stylist() {}

    public Stylist(Integer id, String name, Integer experienceYears, String specialty, String profileImageUrl, String availabilitySchedule, Boolean active) {
        this.id = id;
        this.name = name;
        this.experienceYears = experienceYears;
        this.specialty = specialty;
        this.profileImageUrl = profileImageUrl;
        this.availabilitySchedule = availabilitySchedule;
        this.active = active != null ? active : true;
    }

    public Integer getId() { return id; }
    public void setId(Integer id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public Integer getExperienceYears() { return experienceYears; }
    public void setExperienceYears(Integer experienceYears) { this.experienceYears = experienceYears; }

    public String getSpecialty() { return specialty; }
    public void setSpecialty(String specialty) { this.specialty = specialty; }

    public String getProfileImageUrl() { return profileImageUrl; }
    public void setProfileImageUrl(String profileImageUrl) { this.profileImageUrl = profileImageUrl; }

    public String getAvailabilitySchedule() { return availabilitySchedule; }
    public void setAvailabilitySchedule(String availabilitySchedule) { this.availabilitySchedule = availabilitySchedule; }

    public Boolean getActive() { return active; }
    public void setActive(Boolean active) { this.active = active; }

    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private Integer id;
        private String name;
        private Integer experienceYears;
        private String specialty;
        private String profileImageUrl;
        private String availabilitySchedule;
        private Boolean active = true;

        public Builder id(Integer id) { this.id = id; return this; }
        public Builder name(String name) { this.name = name; return this; }
        public Builder experienceYears(Integer experienceYears) { this.experienceYears = experienceYears; return this; }
        public Builder specialty(String specialty) { this.specialty = specialty; return this; }
        public Builder profileImageUrl(String profileImageUrl) { this.profileImageUrl = profileImageUrl; return this; }
        public Builder availabilitySchedule(String availabilitySchedule) { this.availabilitySchedule = availabilitySchedule; return this; }
        public Builder active(Boolean active) { this.active = active; return this; }

        public Stylist build() {
            return new Stylist(id, name, experienceYears, specialty, profileImageUrl, availabilitySchedule, active);
        }
    }
}

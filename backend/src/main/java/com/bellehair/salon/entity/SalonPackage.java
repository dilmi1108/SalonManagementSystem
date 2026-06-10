package com.bellehair.salon.entity;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.util.HashSet;
import java.util.Set;

@Entity
@Table(name = "packages")
public class SalonPackage {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(nullable = false, length = 100)
    private String name;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal price;

    @Column(nullable = false)
    private Boolean active = true;

    @ManyToMany(fetch = FetchType.LAZY)
    @JoinTable(
        name = "package_services",
        joinColumns = @JoinColumn(name = "package_id"),
        inverseJoinColumns = @JoinColumn(name = "service_id")
    )
    private Set<Service> services = new HashSet<>();

    public SalonPackage() {}

    public SalonPackage(Integer id, String name, String description, BigDecimal price, Boolean active, Set<Service> services) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.price = price;
        this.active = active != null ? active : true;
        this.services = services != null ? services : new HashSet<>();
    }

    public Integer getId() { return id; }
    public void setId(Integer id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public BigDecimal getPrice() { return price; }
    public void setPrice(BigDecimal price) { this.price = price; }

    public Boolean getActive() { return active; }
    public void setActive(Boolean active) { this.active = active; }

    public Set<Service> getServices() { return services; }
    public void setServices(Set<Service> services) { this.services = services; }

    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private Integer id;
        private String name;
        private String description;
        private BigDecimal price;
        private Boolean active = true;
        private Set<Service> services = new HashSet<>();

        public Builder id(Integer id) { this.id = id; return this; }
        public Builder name(String name) { this.name = name; return this; }
        public Builder description(String description) { this.description = description; return this; }
        public Builder price(BigDecimal price) { this.price = price; return this; }
        public Builder active(Boolean active) { this.active = active; return this; }
        public Builder services(Set<Service> services) { this.services = services; return this; }

        public SalonPackage build() {
            return new SalonPackage(id, name, description, price, active, services);
        }
    }
}

package com.bellehair.salon.dto;

public class AuthResponse {
    private String token;
    private Integer id;
    private String email;
    private String firstName;
    private String lastName;
    private String role;
    private Integer loyaltyPoints;

    public AuthResponse() {}

    public AuthResponse(String token, Integer id, String email, String firstName, String lastName, String role, Integer loyaltyPoints) {
        this.token = token;
        this.id = id;
        this.email = email;
        this.firstName = firstName;
        this.lastName = lastName;
        this.role = role;
        this.loyaltyPoints = loyaltyPoints;
    }

    public String getToken() { return token; }
    public void setToken(String token) { this.token = token; }

    public Integer getId() { return id; }
    public void setId(Integer id) { this.id = id; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getFirstName() { return firstName; }
    public void setFirstName(String firstName) { this.firstName = firstName; }

    public String getLastName() { return lastName; }
    public void setLastName(String lastName) { this.lastName = lastName; }

    public String getRole() { return role; }
    public void setRole(String role) { this.role = role; }

    public Integer getLoyaltyPoints() { return loyaltyPoints; }
    public void setLoyaltyPoints(Integer loyaltyPoints) { this.loyaltyPoints = loyaltyPoints; }

    public static Builder builder() {
        return new Builder();
    }

    public static class Builder {
        private String token;
        private Integer id;
        private String email;
        private String firstName;
        private String lastName;
        private String role;
        private Integer loyaltyPoints;

        public Builder token(String token) { this.token = token; return this; }
        public Builder id(Integer id) { this.id = id; return this; }
        public Builder email(String email) { this.email = email; return this; }
        public Builder firstName(String firstName) { this.firstName = firstName; return this; }
        public Builder lastName(String lastName) { this.lastName = lastName; return this; }
        public Builder role(String role) { this.role = role; return this; }
        public Builder loyaltyPoints(Integer loyaltyPoints) { this.loyaltyPoints = loyaltyPoints; return this; }

        public AuthResponse build() {
            return new AuthResponse(token, id, email, firstName, lastName, role, loyaltyPoints);
        }
    }
}

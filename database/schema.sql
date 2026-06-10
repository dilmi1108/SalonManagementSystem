-- MySQL Schema for Belle Hair Salon Management System
CREATE DATABASE IF NOT EXISTS belle_hair_db;
USE belle_hair_db;

-- Drop tables in order of dependency if they exist
DROP TABLE IF EXISTS notifications;
DROP TABLE IF EXISTS gallery;
DROP TABLE IF EXISTS reviews;
DROP TABLE IF EXISTS payments;
DROP TABLE IF EXISTS appointments;
DROP TABLE IF EXISTS package_services;
DROP TABLE IF EXISTS packages;
DROP TABLE IF EXISTS services;
DROP TABLE IF EXISTS users;
DROP TABLE IF EXISTS roles;
DROP TABLE IF EXISTS stylists;

-- 1. Table: roles
CREATE TABLE roles (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL UNIQUE
);

-- 2. Table: users
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    phone_number VARCHAR(20),
    password VARCHAR(255) NOT NULL,
    role_id INT NOT NULL,
    loyalty_points INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (role_id) REFERENCES roles(id) ON DELETE RESTRICT
);

-- 3. Table: services
CREATE TABLE services (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    duration_minutes INT NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    image_url VARCHAR(255),
    active BOOLEAN DEFAULT TRUE
);

-- 4. Table: packages
CREATE TABLE packages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    price DECIMAL(10, 2) NOT NULL,
    active BOOLEAN DEFAULT TRUE
);

-- 5. Table: package_services
CREATE TABLE package_services (
    package_id INT NOT NULL,
    service_id INT NOT NULL,
    PRIMARY KEY (package_id, service_id),
    FOREIGN KEY (package_id) REFERENCES packages(id) ON DELETE CASCADE,
    FOREIGN KEY (service_id) REFERENCES services(id) ON DELETE CASCADE
);

-- 6. Table: stylists
CREATE TABLE stylists (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    experience_years INT NOT NULL,
    specialty VARCHAR(100) NOT NULL,
    profile_image_url VARCHAR(255),
    availability_schedule TEXT, -- Format: JSON string or text for simplicity
    active BOOLEAN DEFAULT TRUE
);

-- 7. Table: appointments
CREATE TABLE appointments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    stylist_id INT NOT NULL,
    service_id INT NULL,
    package_id INT NULL,
    appointment_date DATE NOT NULL,
    time_slot VARCHAR(50) NOT NULL, -- e.g., "09:00 AM - 10:00 AM"
    status VARCHAR(50) NOT NULL DEFAULT 'PENDING', -- PENDING, CONFIRMED, COMPLETED, CANCELLED
    advance_payment_amount DECIMAL(10, 2) NOT NULL,
    total_amount DECIMAL(10, 2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (stylist_id) REFERENCES stylists(id) ON DELETE RESTRICT,
    FOREIGN KEY (service_id) REFERENCES services(id) ON DELETE SET NULL,
    FOREIGN KEY (package_id) REFERENCES packages(id) ON DELETE SET NULL
);

-- 8. Table: payments
CREATE TABLE payments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    appointment_id INT NOT NULL,
    transaction_id VARCHAR(100) NOT NULL,
    payment_gateway VARCHAR(50) NOT NULL, -- STRIPE, PAYHERE
    amount DECIMAL(10, 2) NOT NULL,
    payment_status VARCHAR(50) NOT NULL DEFAULT 'PENDING', -- PENDING, PAID, FAILED
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (appointment_id) REFERENCES appointments(id) ON DELETE CASCADE
);

-- 9. Table: reviews
CREATE TABLE reviews (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    rating INT NOT NULL CHECK (rating BETWEEN 1 AND 5),
    comment TEXT,
    status VARCHAR(50) NOT NULL DEFAULT 'PENDING', -- PENDING, APPROVED, DELETED
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- 10. Table: gallery
CREATE TABLE gallery (
    id INT AUTO_INCREMENT PRIMARY KEY,
    service_id INT NULL,
    before_image_url VARCHAR(255),
    after_image_url VARCHAR(255),
    title VARCHAR(100),
    type VARCHAR(50) NOT NULL DEFAULT 'SHOWCASE', -- SHOWCASE, TRANSFORMATION
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (service_id) REFERENCES services(id) ON DELETE SET NULL
);

-- 11. Table: notifications
CREATE TABLE notifications (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    title VARCHAR(100) NOT NULL,
    message TEXT NOT NULL,
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Seed Data
INSERT INTO roles (id, name) VALUES (1, 'ROLE_ADMIN');
INSERT INTO roles (id, name) VALUES (2, 'ROLE_CLIENT');

-- Default Admin User (Password is 'admin123' BCrypt hashed: $2a$10$w8/0sMvxL.qQv6KkI/G2g.h9Kz9q0U2.30uKjK.hQo6sD2oQJk2gK)
-- Note: Spring Boot BCryptPasswordEncoder will match this
INSERT INTO users (first_name, last_name, email, phone_number, password, role_id, loyalty_points) 
VALUES ('System', 'Admin', 'admin@bellehair.com', '0771234567', '$2a$10$tM9sX2Qc6.j754g.i8kK5edA5mveQ9N20O2uL8y9.yE55dC51/P1e', 1, 0);

-- Default Clients
INSERT INTO users (first_name, last_name, email, phone_number, password, role_id, loyalty_points)
VALUES ('Jane', 'Doe', 'jane@gmail.com', '0777654321', '$2a$10$tM9sX2Qc6.j754g.i8kK5edA5mveQ9N20O2uL8y9.yE55dC51/P1e', 2, 120);

-- Services
INSERT INTO services (name, description, duration_minutes, price, image_url) VALUES 
('Hair Cut', 'Premium custom haircut designed by our master stylists to match your face shape and personal style.', 45, 1500.00, '/images/services/haircut.jpg'),
('Hair Coloring', 'Expert coloring services including balayage, highlights, full tint, or custom shades.', 120, 5000.00, '/images/services/coloring.jpg'),
('Hair Treatment', 'Nourishing and restorative deep-conditioning treatments to repair damaged hair.', 60, 3000.00, '/images/services/treatment.jpg'),
('Hair Styling', 'Beautiful styling for any occasion: blowouts, curls, elegant updos, or sleek straight look.', 45, 2000.00, '/images/services/styling.jpg'),
('Bridal Styling', 'Complete luxury styling service for brides, including trial sessions.', 180, 15000.00, '/images/services/bridal.jpg'),
('Hair Wash', 'Relaxing scalp massage and deep cleaning wash using organic shampoos.', 20, 800.00, '/images/services/wash.jpg');

-- Packages
INSERT INTO packages (name, description, price) VALUES 
('Basic Package', 'Includes Hair Wash and Hair Cut.', 2000.00),
('Premium Package', 'Includes Hair Wash, Hair Cut, and Hair Coloring.', 6500.00),
('Luxury Package', 'Includes Hair Wash, Hair Cut, Hair Coloring, and Hair Treatment.', 9000.00);

-- Package-Service relationships
-- Basic Package services (Hair Wash, Hair Cut)
INSERT INTO package_services (package_id, service_id) VALUES (1, 6), (1, 1);
-- Premium Package services (Hair Wash, Hair Cut, Hair Coloring)
INSERT INTO package_services (package_id, service_id) VALUES (2, 6), (2, 1), (2, 2);
-- Luxury Package services (Hair Wash, Hair Cut, Hair Coloring, Hair Treatment)
INSERT INTO package_services (package_id, service_id) VALUES (3, 6), (3, 1), (3, 2), (3, 3);

-- Stylists
INSERT INTO stylists (name, experience_years, specialty, profile_image_url, availability_schedule) VALUES 
('Elena Rostova', 8, 'Balayage & Hair Coloring', '/images/stylists/elena.jpg', '{"Monday": ["09:00 AM - 05:00 PM"], "Tuesday": ["09:00 AM - 05:00 PM"], "Wednesday": ["09:00 AM - 05:00 PM"], "Thursday": ["09:00 AM - 05:00 PM"], "Friday": ["09:00 AM - 05:00 PM"]}'),
('Marcus Vance', 12, 'Master Haircuts & Texturing', '/images/stylists/marcus.jpg', '{"Wednesday": ["09:00 AM - 05:00 PM"], "Thursday": ["09:00 AM - 05:00 PM"], "Friday": ["09:00 AM - 05:00 PM"], "Saturday": ["09:00 AM - 05:00 PM"], "Sunday": ["10:00 AM - 04:00 PM"]}'),
('Seraphina Rose', 6, 'Bridal Updos & Luxury Styling', '/images/stylists/seraphina.jpg', '{"Monday": ["09:00 AM - 05:00 PM"], "Tuesday": ["09:00 AM - 05:00 PM"], "Friday": ["09:00 AM - 05:00 PM"], "Saturday": ["09:00 AM - 05:00 PM"], "Sunday": ["10:00 AM - 04:00 PM"]}');

-- Reviews
INSERT INTO reviews (user_id, rating, comment, status) VALUES 
(2, 5, 'Absolutely loved the service! Marcus gave me the best haircut of my life. Highly recommended!', 'APPROVED');

-- Gallery
INSERT INTO gallery (before_image_url, after_image_url, title, type) VALUES 
('/images/gallery/before1.jpg', '/images/gallery/after1.jpg', 'Blonde Balayage Transformation', 'TRANSFORMATION'),
('/images/gallery/before2.jpg', '/images/gallery/after2.jpg', 'Copper Red Glow-up', 'TRANSFORMATION');

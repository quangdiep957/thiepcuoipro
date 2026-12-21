-- ThiepCuoiPro MySQL 8 Reference Schema
CREATE DATABASE IF NOT EXISTS thiepcuoipro CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE thiepcuoipro;

CREATE TABLE IF NOT EXISTS users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(150) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    full_name VARCHAR(100),
    phone VARCHAR(20),
    role ENUM('user', 'studio', 'admin') DEFAULT 'user',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS templates (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    code VARCHAR(50) UNIQUE NOT NULL,
    name VARCHAR(150) NOT NULL,
    category VARCHAR(50),
    tier ENUM('free', 'basic', 'pro') DEFAULT 'basic',
    description TEXT,
    thumbnail_url VARCHAR(255),
    preview_slug VARCHAR(100),
    default_config_json JSON,
    is_active BOOLEAN DEFAULT TRUE,
    sort_order INT DEFAULT 0
);

CREATE TABLE IF NOT EXISTS weddings (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    template_id BIGINT NOT NULL,
    slug VARCHAR(120) UNIQUE NOT NULL,
    plan_type ENUM('trial', 'basic', 'pro') DEFAULT 'trial',
    status ENUM('draft', 'published', 'expired') DEFAULT 'draft',
    expires_at DATETIME NULL,
    wedding_data_json JSON NOT NULL,
    custom_theme_json JSON,
    view_count INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (template_id) REFERENCES templates(id)
);

CREATE TABLE IF NOT EXISTS guests (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    wedding_id BIGINT NOT NULL,
    guest_name VARCHAR(150) NOT NULL,
    guest_group VARCHAR(100),
    guest_code VARCHAR(50) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY uk_wedding_guest (wedding_id, guest_code),
    FOREIGN KEY (wedding_id) REFERENCES weddings(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS rsvps (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    wedding_id BIGINT NOT NULL,
    guest_name VARCHAR(150) NOT NULL,
    phone VARCHAR(20),
    attend_status ENUM('yes', 'no', 'maybe') DEFAULT 'yes',
    guest_count INT DEFAULT 1,
    wish_message TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (wedding_id) REFERENCES weddings(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS orders (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    order_code VARCHAR(50) UNIQUE NOT NULL,
    user_id BIGINT NOT NULL,
    wedding_id BIGINT NOT NULL,
    plan_type ENUM('basic', 'pro') NOT NULL,
    amount INT NOT NULL,
    status ENUM('pending', 'paid', 'cancelled') DEFAULT 'pending',
    paid_at DATETIME NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (wedding_id) REFERENCES weddings(id)
);

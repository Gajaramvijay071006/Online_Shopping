-- Online Shopping Management System - Database Schema
-- Run this script in MySQL to create the database and tables

CREATE DATABASE IF NOT EXISTS online_shopping_db;
USE online_shopping_db;

-- 1. Users table
CREATE TABLE IF NOT EXISTS users (
    user_id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    address TEXT,
    role ENUM('customer', 'admin') DEFAULT 'customer'
);

-- 2. Categories table
CREATE TABLE IF NOT EXISTS categories (
    category_id INT PRIMARY KEY AUTO_INCREMENT,
    category_name VARCHAR(100) NOT NULL UNIQUE
);

-- 3. Products table
CREATE TABLE IF NOT EXISTS products (
    product_id INT PRIMARY KEY AUTO_INCREMENT,
    product_name VARCHAR(150) NOT NULL,
    category_id INT NOT NULL,
    description TEXT,
    price DECIMAL(10, 2) NOT NULL,
    stock INT NOT NULL DEFAULT 0,
    FOREIGN KEY (category_id) REFERENCES categories(category_id) ON DELETE CASCADE
);

-- 4. Cart table
CREATE TABLE IF NOT EXISTS cart (
    cart_id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    product_id INT NOT NULL,
    quantity INT NOT NULL DEFAULT 1,
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(product_id) ON DELETE CASCADE,
    UNIQUE KEY unique_user_product (user_id, product_id)
);

-- 5. Orders table
CREATE TABLE IF NOT EXISTS orders (
    order_id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    order_date DATETIME DEFAULT CURRENT_TIMESTAMP,
    total_amount DECIMAL(10, 2) NOT NULL,
    status ENUM('pending', 'processing', 'shipped', 'delivered', 'cancelled') DEFAULT 'pending',
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE
);

-- 6. Order items table
CREATE TABLE IF NOT EXISTS order_items (
    order_item_id INT PRIMARY KEY AUTO_INCREMENT,
    order_id INT NOT NULL,
    product_id INT NOT NULL,
    quantity INT NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(order_id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(product_id) ON DELETE CASCADE
);

-- 7. Payments table
CREATE TABLE IF NOT EXISTS payments (
    payment_id INT PRIMARY KEY AUTO_INCREMENT,
    order_id INT NOT NULL,
    payment_method ENUM('credit_card', 'debit_card', 'upi', 'cash_on_delivery') NOT NULL,
    payment_status ENUM('pending', 'completed', 'failed') DEFAULT 'pending',
    FOREIGN KEY (order_id) REFERENCES orders(order_id) ON DELETE CASCADE
);

-- Sample data: Categories
INSERT INTO categories (category_name) VALUES
('Electronics'),
('Clothing'),
('Books'),
('Home & Kitchen'),
('Sports');

-- Sample data: Admin user (password: admin123)
INSERT INTO users (name, email, password, phone, address, role) VALUES
('Admin User', 'admin@shop.com', 'admin123', '9876543210', '123 Admin Street', 'admin');

-- Sample data: Customer user (password: customer123)
INSERT INTO users (name, email, password, phone, address, role) VALUES
('John Doe', 'john@email.com', 'customer123', '9123456789', '456 Customer Lane', 'customer');

-- Sample data: Products
INSERT INTO products (product_name, category_id, description, price, stock) VALUES
('Wireless Headphones', 1, 'High-quality Bluetooth headphones with noise cancellation', 2499.00, 50),
('Smartphone', 1, 'Latest Android smartphone with 128GB storage', 15999.00, 30),
('Laptop', 1, '15-inch laptop with 8GB RAM and 512GB SSD', 45999.00, 20),
('Men T-Shirt', 2, 'Comfortable cotton t-shirt, available in multiple colors', 599.00, 100),
('Women Jeans', 2, 'Stylish slim-fit jeans for women', 1299.00, 75),
('Java Programming Book', 3, 'Complete guide to Java programming for beginners', 499.00, 200),
('Cookware Set', 4, 'Non-stick cookware set with 5 pieces', 2999.00, 40),
('Yoga Mat', 5, 'Premium anti-slip yoga mat', 799.00, 60),
('Running Shoes', 5, 'Lightweight running shoes for men and women', 2499.00, 45),
('Smart Watch', 1, 'Fitness tracker with heart rate monitor', 3999.00, 35);

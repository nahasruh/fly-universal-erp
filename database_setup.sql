-- ============================================================
-- Fly Universal ERP - Database Setup Script
-- For MySQL / MariaDB
-- ============================================================

-- Create database
CREATE DATABASE IF NOT EXISTS fly_universal 
  CHARACTER SET utf8mb4 
  COLLATE utf8mb4_unicode_ci;

USE fly_universal;

-- ============================================================
-- 1. USERS TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255),
  name VARCHAR(255) NOT NULL,
  role ENUM('admin', 'staff', 'accountant') DEFAULT 'staff' NOT NULL,
  avatar VARCHAR(500),
  is_active BOOLEAN DEFAULT TRUE NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NOT NULL,
  INDEX user_email_idx (email),
  INDEX user_role_idx (role)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- 2. SUPPLIERS TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS suppliers (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  code VARCHAR(50) UNIQUE,
  email VARCHAR(255),
  phone VARCHAR(50),
  address TEXT,
  wallet_balance DECIMAL(15, 2) DEFAULT '0.00' NOT NULL,
  credit_limit DECIMAL(15, 2) DEFAULT '0.00' NOT NULL,
  credit_used DECIMAL(15, 2) DEFAULT '0.00' NOT NULL,
  currency ENUM('SAR', 'AED', 'INR', 'USD') DEFAULT 'SAR' NOT NULL,
  is_active BOOLEAN DEFAULT TRUE NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NOT NULL,
  INDEX supplier_code_idx (code),
  INDEX supplier_name_idx (name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- 3. SUB AGENTS TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS sub_agents (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  code VARCHAR(50) UNIQUE,
  email VARCHAR(255),
  phone VARCHAR(50),
  address TEXT,
  credit_limit DECIMAL(15, 2) DEFAULT '0.00' NOT NULL,
  credit_used DECIMAL(15, 2) DEFAULT '0.00' NOT NULL,
  commission_rate DECIMAL(5, 2) DEFAULT '0.00' NOT NULL,
  currency ENUM('SAR', 'AED', 'INR', 'USD') DEFAULT 'SAR' NOT NULL,
  is_active BOOLEAN DEFAULT TRUE NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- 4. CUSTOMERS TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS customers (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255),
  phone VARCHAR(50),
  passport_number VARCHAR(100),
  nationality VARCHAR(100),
  date_of_birth TIMESTAMP,
  address TEXT,
  travel_history TEXT,
  is_active BOOLEAN DEFAULT TRUE NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NOT NULL,
  INDEX customer_email_idx (email),
  INDEX customer_phone_idx (phone)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- 5. TICKETS TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS tickets (
  id INT AUTO_INCREMENT PRIMARY KEY,
  ticket_number VARCHAR(100) NOT NULL UNIQUE,
  pnr VARCHAR(20) NOT NULL,
  passenger_name VARCHAR(255) NOT NULL,
  customer_id INT,
  sub_agent_id INT,
  supplier_id INT,
  airline VARCHAR(100) NOT NULL,
  flight_number VARCHAR(50),
  from_airport VARCHAR(10) NOT NULL,
  to_airport VARCHAR(10) NOT NULL,
  departure_date TIMESTAMP NOT NULL,
  arrival_date TIMESTAMP,
  class ENUM('economy', 'business', 'first') DEFAULT 'economy' NOT NULL,
  base_fare DECIMAL(15, 2) DEFAULT '0.00' NOT NULL,
  tax DECIMAL(15, 2) DEFAULT '0.00' NOT NULL,
  service_charge DECIMAL(15, 2) DEFAULT '0.00' NOT NULL,
  total_amount DECIMAL(15, 2) DEFAULT '0.00' NOT NULL,
  currency ENUM('SAR', 'AED', 'INR', 'USD') DEFAULT 'SAR' NOT NULL,
  status ENUM('confirmed', 'pending', 'cancelled', 'refunded') DEFAULT 'confirmed' NOT NULL,
  payment_status ENUM('paid', 'partial', 'unpaid', 'refunded') DEFAULT 'unpaid' NOT NULL,
  notes TEXT,
  created_by INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NOT NULL,
  INDEX ticket_number_idx (ticket_number),
  INDEX ticket_pnr_idx (pnr),
  INDEX ticket_status_idx (status),
  INDEX ticket_departure_idx (departure_date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- 6. PAYMENTS TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS payments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  type ENUM('incoming', 'outgoing') NOT NULL,
  reference_id INT NOT NULL,
  reference_type ENUM('ticket', 'supplier', 'sub_agent', 'expense') NOT NULL,
  amount DECIMAL(15, 2) NOT NULL,
  currency ENUM('SAR', 'AED', 'INR', 'USD') DEFAULT 'SAR' NOT NULL,
  payment_method ENUM('cash', 'bank_transfer', 'credit_card', 'cheque', 'wallet') NOT NULL,
  transaction_id VARCHAR(255),
  description TEXT,
  received_by INT,
  payment_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- 7. REFUNDS TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS refunds (
  id INT AUTO_INCREMENT PRIMARY KEY,
  ticket_id INT NOT NULL,
  original_amount DECIMAL(15, 2) NOT NULL,
  refund_amount DECIMAL(15, 2) NOT NULL,
  penalty_amount DECIMAL(15, 2) DEFAULT '0.00' NOT NULL,
  reason TEXT,
  status ENUM('requested', 'approved', 'processed', 'rejected') DEFAULT 'requested' NOT NULL,
  processed_by INT,
  processed_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- 8. LEDGER ENTRIES TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS ledger_entries (
  id INT AUTO_INCREMENT PRIMARY KEY,
  date TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
  account_type ENUM('asset', 'liability', 'equity', 'revenue', 'expense') NOT NULL,
  account_name VARCHAR(255) NOT NULL,
  description TEXT,
  debit DECIMAL(15, 2) DEFAULT '0.00' NOT NULL,
  credit DECIMAL(15, 2) DEFAULT '0.00' NOT NULL,
  reference_id INT,
  reference_type VARCHAR(50),
  created_by INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- 9. CASH BOX TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS cash_box (
  id INT AUTO_INCREMENT PRIMARY KEY,
  opening_balance DECIMAL(15, 2) NOT NULL,
  closing_balance DECIMAL(15, 2),
  cash_in DECIMAL(15, 2) DEFAULT '0.00' NOT NULL,
  cash_out DECIMAL(15, 2) DEFAULT '0.00' NOT NULL,
  date TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
  opened_by INT,
  closed_by INT,
  closed_at TIMESTAMP,
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- 10. SERVICES TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS services (
  id INT AUTO_INCREMENT PRIMARY KEY,
  type ENUM('visa', 'insurance', 'hotel', 'tour', 'transfer') NOT NULL,
  customer_id INT,
  reference_number VARCHAR(100),
  provider VARCHAR(255),
  destination VARCHAR(255),
  start_date TIMESTAMP,
  end_date TIMESTAMP,
  cost DECIMAL(15, 2) DEFAULT '0.00' NOT NULL,
  selling_price DECIMAL(15, 2) DEFAULT '0.00' NOT NULL,
  profit DECIMAL(15, 2) DEFAULT '0.00' NOT NULL,
  currency ENUM('SAR', 'AED', 'INR', 'USD') DEFAULT 'SAR' NOT NULL,
  status ENUM('pending', 'confirmed', 'completed', 'cancelled') DEFAULT 'pending' NOT NULL,
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- 11. EXPENSES TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS expenses (
  id INT AUTO_INCREMENT PRIMARY KEY,
  category ENUM('office', 'rent', 'salary', 'utilities', 'marketing', 'travel', 'other') NOT NULL,
  description TEXT NOT NULL,
  amount DECIMAL(15, 2) NOT NULL,
  currency ENUM('SAR', 'AED', 'INR', 'USD') DEFAULT 'SAR' NOT NULL,
  payment_method ENUM('cash', 'bank_transfer', 'credit_card', 'cheque') NOT NULL,
  receipt_number VARCHAR(100),
  expense_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
  created_by INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- 12. AUDIT LOGS TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS audit_logs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,
  action VARCHAR(100) NOT NULL,
  entity_type VARCHAR(100) NOT NULL,
  entity_id INT,
  old_values TEXT,
  new_values TEXT,
  ip_address VARCHAR(45),
  user_agent TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
  INDEX audit_user_idx (user_id),
  INDEX audit_action_idx (action),
  INDEX audit_entity_idx (entity_type, entity_id),
  INDEX audit_date_idx (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- 13. NOTIFICATIONS TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS notifications (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  title VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  type ENUM('info', 'warning', 'error', 'success') DEFAULT 'info' NOT NULL,
  is_read BOOLEAN DEFAULT FALSE NOT NULL,
  link VARCHAR(500),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- 14. SUPPLIER STATEMENTS TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS supplier_statements (
  id INT AUTO_INCREMENT PRIMARY KEY,
  supplier_id INT NOT NULL,
  statement_period VARCHAR(50) NOT NULL,
  opening_balance DECIMAL(15, 2) DEFAULT '0.00' NOT NULL,
  total_sales DECIMAL(15, 2) DEFAULT '0.00' NOT NULL,
  total_payments DECIMAL(15, 2) DEFAULT '0.00' NOT NULL,
  closing_balance DECIMAL(15, 2) DEFAULT '0.00' NOT NULL,
  matched_amount DECIMAL(15, 2) DEFAULT '0.00' NOT NULL,
  unmatched_amount DECIMAL(15, 2) DEFAULT '0.00' NOT NULL,
  is_reconciled BOOLEAN DEFAULT FALSE NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- 15. EXCHANGE RATES TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS exchange_rates (
  id INT AUTO_INCREMENT PRIMARY KEY,
  from_currency ENUM('SAR', 'AED', 'INR', 'USD') NOT NULL,
  to_currency ENUM('SAR', 'AED', 'INR', 'USD') NOT NULL,
  rate DECIMAL(15, 6) NOT NULL,
  effective_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
  UNIQUE KEY unique_rate (from_currency, to_currency, effective_date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- 16. WHATSAPP LOGS TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS whatsapp_logs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  ticket_id INT,
  customer_id INT,
  phone_number VARCHAR(50) NOT NULL,
  message TEXT NOT NULL,
  media_url VARCHAR(500),
  status ENUM('sent', 'delivered', 'read', 'failed') DEFAULT 'sent' NOT NULL,
  error_message TEXT,
  sent_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- 17. REPORTS CACHE TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS reports_cache (
  id INT AUTO_INCREMENT PRIMARY KEY,
  report_type VARCHAR(100) NOT NULL,
  parameters TEXT,
  data TEXT NOT NULL,
  generated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
  expires_at TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- 18. SESSIONS TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS sessions (
  id VARCHAR(255) PRIMARY KEY,
  user_id INT NOT NULL,
  expires_at TIMESTAMP NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- INSERT SAMPLE DATA
-- ============================================================

-- Default admin user
INSERT INTO users (email, password, name, role) VALUES
('admin@flyuniversal.com', '$2b$10$YourHashedPasswordHere', 'System Administrator', 'admin');

-- Sample suppliers
INSERT INTO suppliers (name, code, email, phone, wallet_balance, credit_limit, currency) VALUES
('Saudi Airlines', 'SV', 'contact@saudia.com', '+966-920-000-000', '50000.00', '100000.00', 'SAR'),
('Emirates', 'EK', 'support@emirates.com', '+971-600-555-555', '75000.00', '150000.00', 'AED'),
('Air India', 'AI', 'help@airindia.com', '+91-11-2463-0000', '30000.00', '50000.00', 'INR');

-- Sample customers
INSERT INTO customers (name, email, phone, passport_number, nationality) VALUES
('Ahmed Mohammed', 'ahmed@email.com', '+966-50-123-4567', 'A1234567', 'Saudi'),
('Fatima Ali', 'fatima@email.com', '+966-55-987-6543', 'B7654321', 'Saudi'),
('John Smith', 'john@email.com', '+1-555-0100', 'C9876543', 'American');

-- Sample exchange rates
INSERT INTO exchange_rates (from_currency, to_currency, rate, effective_date) VALUES
('USD', 'SAR', '3.750000', NOW()),
('USD', 'AED', '3.672500', NOW()),
('USD', 'INR', '83.120000', NOW()),
('SAR', 'AED', '0.979300', NOW()),
('SAR', 'INR', '22.165300', NOW());

-- ============================================================
-- DONE
-- ============================================================
SELECT 'Fly Universal ERP database setup complete!' AS status;

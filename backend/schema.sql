CREATE DATABASE hackit5 CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'hackit_app'@'localhost' IDENTIFIED BY 'choose_a_local_password';
GRANT SELECT, INSERT ON hackit5.* TO 'hackit_app'@'localhost';
USE hackit5;
CREATE TABLE registrations (
 id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
 reference VARCHAR(32) NOT NULL UNIQUE,
 team_name VARCHAR(120) NOT NULL,
 leader_name VARCHAR(120) NOT NULL,
 email VARCHAR(254) NOT NULL,
 phone VARCHAR(24) NOT NULL,
 college VARCHAR(180) NOT NULL,
 domain VARCHAR(150) NULL,
 created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
 INDEX registrations_email_idx (email)
);
CREATE TABLE team_members (
 id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
 registration_id BIGINT UNSIGNED NOT NULL,
 name VARCHAR(120) NOT NULL,
 email VARCHAR(254) NOT NULL,
 department VARCHAR(120) NOT NULL,
 created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
 CONSTRAINT team_members_registration_fk FOREIGN KEY (registration_id) REFERENCES registrations(id) ON DELETE CASCADE,
 INDEX team_members_registration_idx (registration_id)
);

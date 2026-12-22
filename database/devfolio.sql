-- DevFolio database
-- Import this file in phpMyAdmin: Import > Choose File > devfolio.sql > Go
-- It is safe to import again: existing tables and data are kept.

CREATE DATABASE IF NOT EXISTS devfolio
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE devfolio;

-- People who registered on DevFolio
CREATE TABLE IF NOT EXISTS users (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL,
  password VARCHAR(255) NOT NULL,          -- hash made by password_hash()
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_users_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- One user can own many portfolios
CREATE TABLE IF NOT EXISTS portfolios (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  user_id INT UNSIGNED NOT NULL,
  title VARCHAR(100) NOT NULL,
  full_name VARCHAR(100) NOT NULL DEFAULT '',
  professional_title VARCHAR(150) NOT NULL DEFAULT '',
  bio TEXT NULL,
  profile_image VARCHAR(255) NOT NULL DEFAULT '',   -- file name inside backend/uploads
  email VARCHAR(150) NOT NULL DEFAULT '',
  phone VARCHAR(30) NOT NULL DEFAULT '',
  location VARCHAR(100) NOT NULL DEFAULT '',
  github VARCHAR(255) NOT NULL DEFAULT '',
  linkedin VARCHAR(255) NOT NULL DEFAULT '',
  website VARCHAR(255) NOT NULL DEFAULT '',
  template ENUM('minimal','modern','dark') NOT NULL DEFAULT 'minimal',
  theme_color CHAR(7) NOT NULL DEFAULT '#0b7a53',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_portfolios_user (user_id),
  CONSTRAINT fk_portfolios_user FOREIGN KEY (user_id)
    REFERENCES users (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- One portfolio has many projects
CREATE TABLE IF NOT EXISTS projects (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  portfolio_id INT UNSIGNED NOT NULL,
  title VARCHAR(150) NOT NULL,
  description TEXT NULL,
  technologies VARCHAR(255) NOT NULL DEFAULT '',    -- comma separated: React, PHP, MySQL
  github_link VARCHAR(255) NOT NULL DEFAULT '',
  demo_link VARCHAR(255) NOT NULL DEFAULT '',
  image VARCHAR(255) NOT NULL DEFAULT '',
  PRIMARY KEY (id),
  KEY idx_projects_portfolio (portfolio_id),
  CONSTRAINT fk_projects_portfolio FOREIGN KEY (portfolio_id)
    REFERENCES portfolios (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- One portfolio has many skills (the same skill cannot be added twice)
CREATE TABLE IF NOT EXISTS skills (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  portfolio_id INT UNSIGNED NOT NULL,
  skill_name VARCHAR(50) NOT NULL,
  PRIMARY KEY (id),
  UNIQUE KEY uq_skills_portfolio_name (portfolio_id, skill_name),
  CONSTRAINT fk_skills_portfolio FOREIGN KEY (portfolio_id)
    REFERENCES portfolios (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- One portfolio has many education entries
CREATE TABLE IF NOT EXISTS education (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  portfolio_id INT UNSIGNED NOT NULL,
  institution VARCHAR(150) NOT NULL,
  degree VARCHAR(150) NOT NULL,
  field_of_study VARCHAR(150) NOT NULL DEFAULT '',
  start_year SMALLINT UNSIGNED NOT NULL,
  end_year SMALLINT UNSIGNED NULL,                  -- NULL means "Present"
  description TEXT NULL,
  PRIMARY KEY (id),
  KEY idx_education_portfolio (portfolio_id),
  CONSTRAINT fk_education_portfolio FOREIGN KEY (portfolio_id)
    REFERENCES portfolios (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

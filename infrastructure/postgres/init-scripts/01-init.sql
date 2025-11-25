-- Create databases for different services
CREATE DATABASE insurtech;
CREATE DATABASE insurtech_claims;
CREATE DATABASE insurtech_analytics;

-- Create users
CREATE USER insurtech_user WITH PASSWORD 'insurtech_password';
CREATE USER claims_user WITH PASSWORD 'claims_password';

-- Grant privileges
GRANT ALL PRIVILEGES ON DATABASE insurtech TO insurtech_user;
GRANT ALL PRIVILEGES ON DATABASE insurtech_claims TO claims_user;

-- Switch to insurtech database
\c insurtech;

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create enum types
CREATE TYPE user_role AS ENUM ('USER', 'ADMIN', 'AGENT');
CREATE TYPE kyc_status AS ENUM ('PENDING', 'VERIFIED', 'REJECTED');
CREATE TYPE policy_type AS ENUM ('AUTO_CLAIMS', 'LIFE_DYNAMIC', 'PROPERTY_IOT');
CREATE TYPE policy_status AS ENUM ('ACTIVE', 'SUSPENDED', 'EXPIRED', 'CANCELLED');
CREATE TYPE claim_type AS ENUM ('AUTO_ACCIDENT', 'AUTO_THEFT', 'PROPERTY_DAMAGE', 'PROPERTY_THEFT', 'HEALTH', 'LIFE');
CREATE TYPE claim_status AS ENUM ('PENDING', 'UNDER_REVIEW', 'APPROVED', 'REJECTED', 'PAID', 'CANCELLED');

-- Users table
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    phone VARCHAR(20),
    date_of_birth DATE,
    profile_image TEXT,
    role user_role DEFAULT 'USER',
    is_verified BOOLEAN DEFAULT FALSE,
    kyc_status kyc_status DEFAULT 'PENDING',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Sessions table
CREATE TABLE sessions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    refresh_token VARCHAR(500) UNIQUE NOT NULL,
    device_info TEXT,
    ip_address VARCHAR(45),
    expires_at TIMESTAMP NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Policies table
CREATE TABLE policies (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id),
    type policy_type NOT NULL,
    status policy_status DEFAULT 'ACTIVE',
    policy_number VARCHAR(50) UNIQUE NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    premium DECIMAL(10, 2) NOT NULL,
    coverage_amount DECIMAL(12, 2) NOT NULL,
    deductible DECIMAL(10, 2),
    metadata JSONB,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Claims table
CREATE TABLE claims (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id),
    policy_id UUID NOT NULL REFERENCES policies(id),
    type claim_type NOT NULL,
    status claim_status DEFAULT 'PENDING',
    claim_number VARCHAR(50) UNIQUE NOT NULL,
    incident_date TIMESTAMP NOT NULL,
    description TEXT NOT NULL,
    estimated_amount DECIMAL(10, 2),
    approved_amount DECIMAL(10, 2),
    metadata JSONB,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_sessions_user_id ON sessions(user_id);
CREATE INDEX idx_sessions_refresh_token ON sessions(refresh_token);
CREATE INDEX idx_policies_user_id ON policies(user_id);
CREATE INDEX idx_policies_policy_number ON policies(policy_number);
CREATE INDEX idx_policies_type ON policies(type);
CREATE INDEX idx_claims_user_id ON claims(user_id);
CREATE INDEX idx_claims_policy_id ON claims(policy_id);
CREATE INDEX idx_claims_claim_number ON claims(claim_number);
CREATE INDEX idx_claims_status ON claims(status);

-- Switch to claims database
\c insurtech_claims;

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Claims AI tables
CREATE TABLE damage_assessments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    claim_id UUID NOT NULL,
    media_url TEXT NOT NULL,
    media_type VARCHAR(20) NOT NULL,
    detected_parts JSONB NOT NULL,
    severity VARCHAR(20) NOT NULL,
    estimated_cost DECIMAL(10, 2) NOT NULL,
    confidence DECIMAL(5, 4) NOT NULL,
    auto_approved BOOLEAN DEFAULT FALSE,
    ai_model_version VARCHAR(20),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_damage_assessments_claim_id ON damage_assessments(claim_id);
CREATE INDEX idx_damage_assessments_auto_approved ON damage_assessments(auto_approved);

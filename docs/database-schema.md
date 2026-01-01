# Database Schema (Logical)

This document outlines the logical database schema for the high-performance betting platform. Each microservice has its own dedicated database, ensuring loose coupling and independent data management. The schema is designed to be normalized and efficient, with appropriate indexing for fast query performance.

## User Profile Service

**Users Table**
- `user_id` (Primary Key, UUID)
- `username` (VARCHAR, UNIQUE)
- `email` (VARCHAR, UNIQUE)
- `password_hash` (VARCHAR)
- `first_name` (VARCHAR)
- `last_name` (VARCHAR)
- `date_of_birth` (DATE)
- `country` (VARCHAR)
- `role` (VARCHAR, 'user' or 'admin')
- `created_at` (TIMESTAMP)
- `updated_at` (TIMESTAMP)

## Wallet & Ledger Service

**Wallets Table**
- `wallet_id` (Primary Key, UUID)
- `user_id` (Foreign Key to Users, UNIQUE)
- `balance` (DECIMAL)
- `currency` (VARCHAR)
- `created_at` (TIMESTAMP)
- `updated_at` (TIMESTAMP)

**Transactions Table**
- `transaction_id` (Primary Key, UUID)
- `wallet_id` (Foreign Key to Wallets)
- `amount` (DECIMAL)
- `type` (VARCHAR, 'deposit', 'withdrawal', 'bet', 'payout')
- `status` (VARCHAR, 'pending', 'completed', 'failed')
- `created_at` (TIMESTAMP)

## Betting Engine Service

**Events Table**
- `event_id` (Primary Key, UUID)
- `name` (VARCHAR)
- `start_time` (TIMESTAMP)
- `end_time` (TIMESTAMP)
- `status` (VARCHAR, 'upcoming', 'live', 'finished')

**Markets Table**
- `market_id` (Primary Key, UUID)
- `event_id` (Foreign Key to Events)
- `name` (VARCHAR)

**Odds Table**
- `odd_id` (Primary Key, UUID)
- `market_id` (Foreign Key to Markets)
- `outcome` (VARCHAR)
- `price` (DECIMAL)
- `is_active` (BOOLEAN)
- `created_at` (TIMESTAMP)
- `updated_at` (TIMESTAMP)

**Bets Table**
- `bet_id` (Primary Key, UUID)
- `user_id` (UUID)
- `odd_id` (Foreign Key to Odds)
- `stake` (DECIMAL)
- `odds` (DECIMAL)
- `status` (VARCHAR, 'pending', 'won', 'lost', 'void')
- `created_at` (TIMESTAMP)
- `updated_at` (TIMESTAMP)

## Odds Management Service

This service primarily consumes data from external odds providers and caches it in Redis. It may also have a persistent store for historical odds data.

**Odds_History Table**
- `id` (Primary Key, BIGINT)
- `market_id` (UUID)
- `outcome` (VARCHAR)
- `price` (DECIMAL)
- `timestamp` (TIMESTAMP)

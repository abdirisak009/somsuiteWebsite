-- One-time setup for native PostgreSQL on the VPS (not Docker).
-- Matches backend/.env DATABASE_USER, DATABASE_PASSWORD, DATABASE_NAME (lines 8–10).
-- Run as superuser (use stdin: postgres cannot read -f paths under mode-750 $HOME):
--   sudo -u postgres psql -v ON_ERROR_STOP=1 < /path/to/backend/scripts/create-db-for-vps.sql
-- Or: sudo cp ... /tmp/create-db.sql && sudo chmod a+r /tmp/create-db.sql && sudo -u postgres psql -f /tmp/create-db.sql

CREATE ROLE somsuit WITH LOGIN PASSWORD 'Somsuit@2026';
CREATE DATABASE somsuit_db OWNER somsuit;

import { Pool } from 'pg';
import fs from 'fs';
import path from 'path';

const envPath = path.resolve(process.cwd(), '.env');
const envFile = fs.readFileSync(envPath, 'utf8');
envFile.split('\n').forEach(line => {
  const match = line.match(/^([^=]+)=(.*)$/);
  if (match) process.env[match[1]] = match[2];
});

const pool = new Pool({
  connectionString: process.env.POSTGRESQL_ADDON_URI,
  ssl: { rejectUnauthorized: false }
});

async function main() {
  console.log('Connecting to database to run migrations...');
  const client = await pool.connect();
  try {
    console.log('Adding new configuration columns to proposals table...');
    
    // Add columns if they don't exist
    await client.query(`
      ALTER TABLE proposals 
      ADD COLUMN IF NOT EXISTS client_tier TEXT NOT NULL DEFAULT 'Medium Ticket',
      ADD COLUMN IF NOT EXISTS dev_approach TEXT NOT NULL DEFAULT 'Custom Code',
      ADD COLUMN IF NOT EXISTS pricing_model TEXT NOT NULL DEFAULT 'Fixed Per Project';
    `);

    console.log('Migration completed successfully!');
  } catch (error) {
    console.error('Migration failed:', error);
  } finally {
    client.release();
    await pool.end();
  }
}

main();

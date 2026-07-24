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
    console.log('Adding modules JSONB column and dropping NOT NULL constraints...');
    
    await client.query(`
      ALTER TABLE proposals 
      ADD COLUMN IF NOT EXISTS modules JSONB,
      ALTER COLUMN expected_budget DROP NOT NULL,
      ALTER COLUMN timeline DROP NOT NULL;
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

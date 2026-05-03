const { Client } = require('pg');
const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: '.env.local' });

async function pushSchema() {
  const client = new Client({
    connectionString: process.env.SUPABASE_DB_URL,
    ssl: { rejectUnauthorized: false }
  });

  try {
    await client.connect();
    console.log("Connected to Live Supabase DB");

    const schemaPath = path.join(__dirname, '../supabase/schema.sql');
    const schemaSql = fs.readFileSync(schemaPath, 'utf8');

    console.log("Applying schema...");
    await client.query(schemaSql);
    console.log("Schema applied successfully.");

  } catch (err) {
    console.error("Error applying schema:", err);
  } finally {
    await client.end();
  }
}

pushSchema();

import pg from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const { Pool } = pg;

const dbPassword = process.env.DB_PASSWORD;
const dbUrl = process.env.DATABASE_URL;

if (!dbUrl && (!dbPassword || dbPassword === 'your_password_here')) {
  console.error('\nERROR: PostgreSQL password is not configured or is still using the placeholder value.');
  console.error('Please open backend/.env and set DB_PASSWORD to your PostgreSQL password.');
  console.error('If you are running Postgres locally with the default postgres user, use that password.\n');
  process.exit(1);
}

/**
 * PostgreSQL Connection Pool
 * Manages database connections with optimized settings
 */
const pool = dbUrl
  ? new Pool({
      connectionString: dbUrl,
      ssl: process.env.DB_SSL === 'true' || process.env.NODE_ENV === 'production'
        ? { rejectUnauthorized: false }
        : false,
      max: 20,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 2000,
    })
  : new Pool({
      host: process.env.DB_HOST || 'localhost',
      port: process.env.DB_PORT || 5432,
      database: process.env.DB_NAME || 'branding_db',
      user: process.env.DB_USER || 'postgres',
      password: dbPassword,
      max: 20,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 2000,
    });

pool.on('error', (err) => {
  console.error('Unexpected error on idle client', err);
});

pool.on('connect', () => {
  console.log('Database connected successfully');
});

/**
 * Execute a SQL query with parameters
 * @param {string} text - SQL query
 * @param {array} params - Query parameters
 * @returns {Promise} Query result
 */
export const query = async (text, params) => {
  const start = Date.now();
  try {
    const result = await pool.query(text, params);
    const duration = Date.now() - start;
    console.log('Executed query', { text, duration, rows: result.rowCount });
    return result;
  } catch (error) {
    console.error('Database query error', { text, error: error.message });
    throw error;
  }
};

/**
 * Get a client from the pool for transaction support
 */
export const getClient = async () => {
  return await pool.connect();
};

export default pool;

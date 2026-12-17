import { Pool } from 'pg';
import { env } from '../config';

export const pool = new Pool({
    connectionString: env.CONNECTION_DB
});

pool.on('error', (err: any) => {
    console.error('Erro inesperado no pool do PostgreSQL:', err);
});

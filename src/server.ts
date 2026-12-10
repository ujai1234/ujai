import { buildApp } from './app.js';
import { env } from './config/env.js';
import { pool } from './db/client.js';
const app=buildApp();
async function shutdown(signal:string){app.log.info({signal},'Shutting down');await app.close();await pool.end();process.exit(0)}
process.on('SIGINT',()=>void shutdown('SIGINT'));process.on('SIGTERM',()=>void shutdown('SIGTERM'));
await app.listen({port:env.PORT,host:'0.0.0.0'});

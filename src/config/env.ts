import 'dotenv/config';
import { z } from 'zod';
const schema=z.object({NODE_ENV:z.enum(['development','test','production']).default('development'),PORT:z.coerce.number().int().positive().default(4000),DATABASE_URL:z.string().min(1),OPENAI_API_KEY:z.string().optional(),OPENAI_MODEL:z.string().default('gpt-5.6-sol')});
export const env=schema.parse(process.env);

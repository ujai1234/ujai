import Fastify from 'fastify';
import cors from '@fastify/cors';
import { ZodError } from 'zod';
import { AppError } from './lib/errors.js';
import { projectRoutes } from './routes/projects.js';
export function buildApp(){const app=Fastify({logger:true});app.register(cors,{origin:true});app.get('/health',async()=>({status:'ok'}));app.register(projectRoutes,{prefix:'/api'});app.setErrorHandler((e,_q,r)=>{if(e instanceof ZodError)return r.code(400).send({error:{code:'VALIDATION_ERROR',message:'Invalid request',details:e.issues}});if(e instanceof AppError)return r.code(e.statusCode).send({error:{code:e.code,message:e.message}});app.log.error(e);return r.code(500).send({error:{code:'INTERNAL_ERROR',message:'Internal server error'}})});return app;}

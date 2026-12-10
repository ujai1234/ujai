import type { FastifyPluginAsync } from 'fastify';
import { asc,eq } from 'drizzle-orm';
import { z } from 'zod';
import { db } from '../db/client.js';
import { phases,projects,requirements,tasks } from '../db/schema.js';
const projectInput=z.object({name:z.string().min(2).max(160),description:z.string().optional()});
const reqInput=z.object({code:z.string().min(3).max(32),title:z.string().min(2),description:z.string().min(2),type:z.enum(['functional','non_functional']),priority:z.enum(['critical','high','medium','low']).default('medium')});
const phaseInput=z.object({code:z.string().min(3).max(32),name:z.string().min(2),objective:z.string().min(2),position:z.number().int().nonnegative()});
export const projectRoutes:FastifyPluginAsync=async app=>{
 app.get('/projects',async()=>({data:await db.select().from(projects)}));
 app.post('/projects',async(req,reply)=>{const body=projectInput.parse(req.body);const [row]=await db.insert(projects).values(body).returning();return reply.code(201).send({data:row})});
 app.get('/projects/:projectId',async req=>{const {projectId}=req.params as {projectId:string};const [row]=await db.select().from(projects).where(eq(projects.id,projectId));return {data:row??null}});
 app.get('/projects/:projectId/requirements',async req=>{const {projectId}=req.params as {projectId:string};return {data:await db.select().from(requirements).where(eq(requirements.projectId,projectId))}});
 app.post('/projects/:projectId/requirements',async(req,reply)=>{const {projectId}=req.params as {projectId:string};const body=reqInput.parse(req.body);const [row]=await db.insert(requirements).values({...body,projectId}).returning();return reply.code(201).send({data:row})});
 app.get('/projects/:projectId/phases',async req=>{const {projectId}=req.params as {projectId:string};return {data:await db.select().from(phases).where(eq(phases.projectId,projectId)).orderBy(asc(phases.position))}});
 app.post('/projects/:projectId/phases',async(req,reply)=>{const {projectId}=req.params as {projectId:string};const body=phaseInput.parse(req.body);const [row]=await db.insert(phases).values({...body,projectId}).returning();return reply.code(201).send({data:row})});
 app.get('/projects/:projectId/tasks',async req=>{const {projectId}=req.params as {projectId:string};return {data:await db.select().from(tasks).where(eq(tasks.projectId,projectId))}});
};

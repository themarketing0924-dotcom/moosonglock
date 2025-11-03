import { users, sampleRequests, type User, type InsertUser, type SampleRequest, type InsertSampleRequest } from "@shared/schema";
import { db } from "./db";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  createSampleRequest(request: InsertSampleRequest): Promise<SampleRequest>;
  getAllSampleRequests(): Promise<SampleRequest[]>;
  getSampleRequest(id: string): Promise<SampleRequest | undefined>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  async createSampleRequest(insertRequest: InsertSampleRequest): Promise<SampleRequest> {
    const [request] = await db
      .insert(sampleRequests)
      .values(insertRequest)
      .returning();
    return request;
  }

  async getAllSampleRequests(): Promise<SampleRequest[]> {
    const requests = await db
      .select()
      .from(sampleRequests)
      .orderBy(desc(sampleRequests.createdAt));
    return requests;
  }

  async getSampleRequest(id: string): Promise<SampleRequest | undefined> {
    const [request] = await db
      .select()
      .from(sampleRequests)
      .where(eq(sampleRequests.id, id));
    return request || undefined;
  }
}

export const storage = new DatabaseStorage();

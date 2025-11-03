import { type User, type InsertUser, type SampleRequest, type InsertSampleRequest } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  createSampleRequest(request: InsertSampleRequest): Promise<SampleRequest>;
  getAllSampleRequests(): Promise<SampleRequest[]>;
  getSampleRequest(id: string): Promise<SampleRequest | undefined>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private sampleRequests: Map<string, SampleRequest>;

  constructor() {
    this.users = new Map();
    this.sampleRequests = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async createSampleRequest(insertRequest: InsertSampleRequest): Promise<SampleRequest> {
    const id = randomUUID();
    const request: SampleRequest = {
      ...insertRequest,
      id,
      createdAt: new Date(),
    };
    this.sampleRequests.set(id, request);
    return request;
  }

  async getAllSampleRequests(): Promise<SampleRequest[]> {
    return Array.from(this.sampleRequests.values()).sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
    );
  }

  async getSampleRequest(id: string): Promise<SampleRequest | undefined> {
    return this.sampleRequests.get(id);
  }
}

export const storage = new MemStorage();

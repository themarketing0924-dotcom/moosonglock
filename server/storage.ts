import { 
  users, 
  sampleRequests, 
  affiliates,
  referralClicks,
  referralConversions,
  type User, 
  type InsertUser, 
  type SampleRequest, 
  type InsertSampleRequest,
  type Affiliate,
  type InsertAffiliate,
  type ReferralClick,
  type InsertReferralClick,
  type ReferralConversion,
  type InsertReferralConversion
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, and, count, sum, sql } from "drizzle-orm";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  createSampleRequest(request: InsertSampleRequest): Promise<SampleRequest>;
  getAllSampleRequests(): Promise<SampleRequest[]>;
  getSampleRequest(id: string): Promise<SampleRequest | undefined>;
  updateSampleRequestWithReferral(id: string, referralCode: string): Promise<void>;
  
  createAffiliate(affiliate: InsertAffiliate): Promise<Affiliate>;
  getAffiliateByUserId(userId: string): Promise<Affiliate | undefined>;
  getAffiliateByReferralCode(referralCode: string): Promise<Affiliate | undefined>;
  getAffiliate(id: string): Promise<Affiliate | undefined>;
  getAllAffiliates(): Promise<Affiliate[]>;
  
  createReferralClick(click: InsertReferralClick): Promise<ReferralClick>;
  getReferralClicksByAffiliate(affiliateId: string): Promise<ReferralClick[]>;
  
  createReferralConversion(conversion: InsertReferralConversion): Promise<ReferralConversion>;
  getReferralConversionsByAffiliate(affiliateId: string): Promise<ReferralConversion[]>;
  updateConversionStatus(id: string, status: string, paidAt?: Date): Promise<void>;
  
  getAffiliateStats(affiliateId: string): Promise<{
    totalClicks: number;
    totalConversions: number;
    pendingCommission: string;
    paidCommission: string;
  }>;
  
  getAffiliateDailyPerformance(affiliateId: string, days: number): Promise<{
    date: string;
    clicks: number;
    conversions: number;
  }[]>;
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

  async updateSampleRequestWithReferral(id: string, referralCode: string): Promise<void> {
    // Store referral code in existing painArea field for now (can be refactored later)
    await db
      .update(sampleRequests)
      .set({ painArea: `REFERRAL:${referralCode}` })
      .where(eq(sampleRequests.id, id));
  }

  async createAffiliate(insertAffiliate: InsertAffiliate): Promise<Affiliate> {
    const [affiliate] = await db
      .insert(affiliates)
      .values(insertAffiliate)
      .returning();
    return affiliate;
  }

  async getAffiliateByUserId(userId: string): Promise<Affiliate | undefined> {
    const [affiliate] = await db
      .select()
      .from(affiliates)
      .where(eq(affiliates.userId, userId));
    return affiliate || undefined;
  }

  async getAffiliateByReferralCode(referralCode: string): Promise<Affiliate | undefined> {
    const [affiliate] = await db
      .select()
      .from(affiliates)
      .where(eq(affiliates.referralCode, referralCode));
    return affiliate || undefined;
  }

  async getAffiliate(id: string): Promise<Affiliate | undefined> {
    const [affiliate] = await db
      .select()
      .from(affiliates)
      .where(eq(affiliates.id, id));
    return affiliate || undefined;
  }

  async getAllAffiliates(): Promise<Affiliate[]> {
    return await db
      .select()
      .from(affiliates)
      .orderBy(desc(affiliates.createdAt));
  }

  async createReferralClick(insertClick: InsertReferralClick): Promise<ReferralClick> {
    const [click] = await db
      .insert(referralClicks)
      .values(insertClick)
      .returning();
    return click;
  }

  async getReferralClicksByAffiliate(affiliateId: string): Promise<ReferralClick[]> {
    return await db
      .select()
      .from(referralClicks)
      .where(eq(referralClicks.affiliateId, affiliateId))
      .orderBy(desc(referralClicks.clickedAt));
  }

  async createReferralConversion(insertConversion: InsertReferralConversion): Promise<ReferralConversion> {
    const [conversion] = await db
      .insert(referralConversions)
      .values(insertConversion)
      .returning();
    return conversion;
  }

  async getReferralConversionsByAffiliate(affiliateId: string): Promise<ReferralConversion[]> {
    return await db
      .select()
      .from(referralConversions)
      .where(eq(referralConversions.affiliateId, affiliateId))
      .orderBy(desc(referralConversions.convertedAt));
  }

  async updateConversionStatus(id: string, status: string, paidAt?: Date): Promise<void> {
    await db
      .update(referralConversions)
      .set({ status, paidAt })
      .where(eq(referralConversions.id, id));
  }

  async getAffiliateStats(affiliateId: string): Promise<{
    totalClicks: number;
    totalConversions: number;
    pendingCommission: string;
    paidCommission: string;
  }> {
    const clicks = await db
      .select({ count: count() })
      .from(referralClicks)
      .where(eq(referralClicks.affiliateId, affiliateId));

    const conversions = await db
      .select({ count: count() })
      .from(referralConversions)
      .where(eq(referralConversions.affiliateId, affiliateId));

    const pendingCommissionResult = await db
      .select({ total: sum(referralConversions.commissionAmount) })
      .from(referralConversions)
      .where(and(
        eq(referralConversions.affiliateId, affiliateId),
        eq(referralConversions.status, 'pending')
      ));

    const paidCommissionResult = await db
      .select({ total: sum(referralConversions.commissionAmount) })
      .from(referralConversions)
      .where(and(
        eq(referralConversions.affiliateId, affiliateId),
        eq(referralConversions.status, 'paid')
      ));

    return {
      totalClicks: clicks[0]?.count || 0,
      totalConversions: conversions[0]?.count || 0,
      pendingCommission: pendingCommissionResult[0]?.total || '0',
      paidCommission: paidCommissionResult[0]?.total || '0',
    };
  }

  async getAffiliateDailyPerformance(affiliateId: string, days: number = 7): Promise<{
    date: string;
    clicks: number;
    conversions: number;
  }[]> {
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);
    
    const clicksData = await db
      .select({
        date: sql<string>`DATE(${referralClicks.clickedAt})`,
        count: count()
      })
      .from(referralClicks)
      .where(and(
        eq(referralClicks.affiliateId, affiliateId),
        sql`${referralClicks.clickedAt} >= ${startDate}`
      ))
      .groupBy(sql`DATE(${referralClicks.clickedAt})`);
    
    const conversionsData = await db
      .select({
        date: sql<string>`DATE(${referralConversions.convertedAt})`,
        count: count()
      })
      .from(referralConversions)
      .where(and(
        eq(referralConversions.affiliateId, affiliateId),
        sql`${referralConversions.convertedAt} >= ${startDate}`
      ))
      .groupBy(sql`DATE(${referralConversions.convertedAt})`);
    
    // 날짜별로 데이터 합치기
    const clicksMap = new Map(clicksData.map(d => [d.date, d.count]));
    const conversionsMap = new Map(conversionsData.map(d => [d.date, d.count]));
    
    const result = [];
    for (let i = days - 1; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      const displayDate = `${date.getMonth() + 1}/${date.getDate()}`;
      
      result.push({
        date: displayDate,
        clicks: clicksMap.get(dateStr) || 0,
        conversions: conversionsMap.get(dateStr) || 0,
      });
    }
    
    return result;
  }
}

export const storage = new DatabaseStorage();

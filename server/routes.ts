import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertSampleRequestSchema, insertAffiliateSchema } from "@shared/schema";
import bcrypt from "bcryptjs";
import { nanoid } from "nanoid";

export async function registerRoutes(app: Express): Promise<Server> {
  // Authentication routes
  app.post("/api/auth/register", async (req, res) => {
    try {
      const { username, password } = req.body;
      
      const existingUser = await storage.getUserByUsername(username);
      if (existingUser) {
        return res.status(400).json({ error: "사용자 이름이 이미 존재합니다" });
      }

      const hashedPassword = await bcrypt.hash(password, 10);
      const user = await storage.createUser({
        username,
        password: hashedPassword,
      });

      const { password: _, ...userWithoutPassword } = user;
      res.json(userWithoutPassword);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.post("/api/auth/login", async (req, res) => {
    try {
      const { username, password } = req.body;
      
      const user = await storage.getUserByUsername(username);
      if (!user) {
        return res.status(401).json({ error: "잘못된 사용자 이름 또는 비밀번호" });
      }

      const isValidPassword = await bcrypt.compare(password, user.password);
      if (!isValidPassword) {
        return res.status(401).json({ error: "잘못된 사용자 이름 또는 비밀번호" });
      }

      const { password: _, ...userWithoutPassword } = user;
      res.json(userWithoutPassword);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // Affiliate routes
  app.post("/api/affiliates", async (req, res) => {
    try {
      const { userId, name, email, phone, bankName, bankAccount, accountHolder } = req.body;
      
      const existingAffiliate = await storage.getAffiliateByUserId(userId);
      if (existingAffiliate) {
        return res.status(400).json({ error: "이미 어필리에이트로 등록되어 있습니다" });
      }

      const referralCode = nanoid(8).toUpperCase();
      
      const affiliate = await storage.createAffiliate({
        userId,
        referralCode,
        name,
        email,
        phone: phone || null,
        bankName: bankName || null,
        bankAccount: bankAccount || null,
        accountHolder: accountHolder || null,
        commissionRate: "10.00",
        status: "active",
      });

      res.json(affiliate);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.get("/api/affiliates/user/:userId", async (req, res) => {
    try {
      const affiliate = await storage.getAffiliateByUserId(req.params.userId);
      if (!affiliate) {
        return res.status(404).json({ error: "어필리에이트를 찾을 수 없습니다" });
      }
      res.json(affiliate);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/affiliates/code/:referralCode", async (req, res) => {
    try {
      const affiliate = await storage.getAffiliateByReferralCode(req.params.referralCode);
      if (!affiliate) {
        return res.status(404).json({ error: "추천 코드를 찾을 수 없습니다" });
      }
      res.json(affiliate);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/affiliates/:id/stats", async (req, res) => {
    try {
      const stats = await storage.getAffiliateStats(req.params.id);
      res.json(stats);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/affiliates/:id/performance", async (req, res) => {
    try {
      const days = req.query.days ? parseInt(req.query.days as string) : 7;
      const performance = await storage.getAffiliateDailyPerformance(req.params.id, days);
      res.json(performance);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/affiliates", async (_req, res) => {
    try {
      const affiliates = await storage.getAllAffiliates();
      res.json(affiliates);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Referral tracking routes
  app.post("/api/referrals/click", async (req, res) => {
    try {
      const { referralCode, ipAddress, userAgent } = req.body;
      
      const affiliate = await storage.getAffiliateByReferralCode(referralCode);
      if (!affiliate) {
        return res.status(404).json({ error: "추천 코드를 찾을 수 없습니다" });
      }

      const click = await storage.createReferralClick({
        affiliateId: affiliate.id,
        referralCode,
        ipAddress: ipAddress || null,
        userAgent: userAgent || null,
      });

      res.json(click);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.post("/api/referrals/conversion", async (req, res) => {
    try {
      const { referralCode, sampleRequestId, commissionAmount } = req.body;
      
      const affiliate = await storage.getAffiliateByReferralCode(referralCode);
      if (!affiliate) {
        return res.status(404).json({ error: "추천 코드를 찾을 수 없습니다" });
      }

      const conversion = await storage.createReferralConversion({
        affiliateId: affiliate.id,
        sampleRequestId: sampleRequestId || null,
        referralCode,
        commissionAmount: commissionAmount || null,
        status: "pending",
        paidAt: null,
      });

      res.json(conversion);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.get("/api/referrals/clicks/:affiliateId", async (req, res) => {
    try {
      const clicks = await storage.getReferralClicksByAffiliate(req.params.affiliateId);
      res.json(clicks);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/referrals/conversions/:affiliateId", async (req, res) => {
    try {
      const conversions = await storage.getReferralConversionsByAffiliate(req.params.affiliateId);
      res.json(conversions);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.patch("/api/referrals/conversions/:id/status", async (req, res) => {
    try {
      const { status, paidAt } = req.body;
      await storage.updateConversionStatus(
        req.params.id,
        status,
        paidAt ? new Date(paidAt) : undefined
      );
      res.json({ success: true });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // Sample requests
  app.post("/api/sample-requests", async (req, res) => {
    try {
      const validatedData = insertSampleRequestSchema.parse(req.body);
      const sampleRequest = await storage.createSampleRequest(validatedData);
      
      // Track referral conversion if referral code exists in cookie or body
      const referralCode = req.cookies?.referralCode || req.body.referralCode;
      if (referralCode) {
        try {
          const affiliate = await storage.getAffiliateByReferralCode(referralCode);
          if (affiliate) {
            await storage.createReferralConversion({
              affiliateId: affiliate.id,
              sampleRequestId: sampleRequest.id,
              referralCode,
              commissionAmount: "5000",
              status: "pending",
              paidAt: null,
            });
          }
        } catch (error) {
          console.error("Error tracking referral conversion:", error);
        }
      }
      
      res.json(sampleRequest);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.get("/api/sample-requests", async (_req, res) => {
    try {
      const requests = await storage.getAllSampleRequests();
      res.json(requests);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}

import { useEffect } from "react";
import { useRoute } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ProblemSection from "@/components/ProblemSection";
import SolutionSection from "@/components/SolutionSection";
import CostComparisonSection from "@/components/CostComparisonSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import ComparisonTable from "@/components/ComparisonTable";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

interface Affiliate {
  id: string;
  name: string;
  referralCode: string;
}

export default function PersonalLanding() {
  const [match, params] = useRoute("/ref/:code");
  const referralCode = params?.code;

  const { data: affiliate } = useQuery<Affiliate>({
    queryKey: ["/api/affiliates/code", referralCode],
    enabled: !!referralCode,
  });

  const trackClickMutation = useMutation({
    mutationFn: async (code: string) => {
      const res = await apiRequest("POST", "/api/referrals/click", {
        referralCode: code,
        ipAddress: null,
        userAgent: navigator.userAgent,
      });
      return res.json();
    },
  });

  useEffect(() => {
    if (referralCode) {
      document.cookie = `referralCode=${referralCode}; path=/; max-age=2592000`;
      trackClickMutation.mutate(referralCode);
    }
  }, [referralCode]);

  if (!match) return null;

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* 추천인 배너 */}
      {affiliate && (
        <div className="bg-gradient-to-r from-primary to-primary/80 text-white py-4">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <p className="text-lg font-semibold">
              ✨ <strong>{affiliate.name}</strong>님이 추천하는 MOOSONGROCK 3MIN PATCH ✨
            </p>
            <p className="text-sm mt-1 opacity-90">
              신뢰할 수 있는 추천인을 통해 특별한 혜택을 받으세요
            </p>
          </div>
        </div>
      )}

      <main className="pt-16">
        <Hero />
        <ProblemSection />
        <SolutionSection />
        <CostComparisonSection />
        <TestimonialsSection />
        <ComparisonTable />
        <CTASection />
        
        {/* 추천인 정보 푸터 */}
        {affiliate && (
          <section className="py-12 bg-muted/30">
            <div className="max-w-4xl mx-auto px-4 text-center">
              <Card className="bg-primary/5 border-primary/20">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold mb-4">
                    {affiliate.name}님의 추천으로 여기까지 오셨네요!
                  </h3>
                  <p className="text-muted-foreground mb-6">
                    신뢰할 수 있는 분의 추천을 통해 MOOSONGROCK 3MIN PATCH를 만나보세요.
                    <br />
                    3분 만에 느껴지는 놀라운 변화를 경험하실 수 있습니다.
                  </p>
                  <Link href="/sample">
                    <Button size="lg" data-testid="button-cta-bottom">
                      지금 무료 샘플 신청하기
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
}

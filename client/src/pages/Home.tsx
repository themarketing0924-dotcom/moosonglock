import { useEffect } from "react";
import { useMutation } from "@tanstack/react-query";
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

export default function Home() {
  const trackClickMutation = useMutation({
    mutationFn: async (referralCode: string) => {
      const res = await apiRequest("POST", "/api/referrals/click", {
        referralCode,
        ipAddress: null,
        userAgent: navigator.userAgent,
      });
      return res.json();
    },
  });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const refCode = params.get("ref");
    
    if (refCode) {
      document.cookie = `referralCode=${refCode}; path=/; max-age=2592000`;
      
      trackClickMutation.mutate(refCode);
    }
  }, []);

  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-16">
        <Hero />
        <ProblemSection />
        <SolutionSection />
        <CostComparisonSection />
        <TestimonialsSection />
        <ComparisonTable />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}

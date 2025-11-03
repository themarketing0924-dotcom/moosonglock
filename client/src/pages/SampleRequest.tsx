import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { CheckCircle2, Package, Shield, Clock } from "lucide-react";

export default function SampleRequest() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    consentGiven: false,
    painArea: "",
    jobType: "",
    postureDuration: "",
    discomfortType: "",
    currentSolution: ""
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const quizAnswers = localStorage.getItem("quizAnswers");
    if (quizAnswers) {
      const answers = JSON.parse(quizAnswers);
      setFormData(prev => ({ ...prev, ...answers }));
    }
  }, []);

  const mutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      return await apiRequest("/api/sample-requests", {
        method: "POST",
        body: JSON.stringify(data),
        headers: { "Content-Type": "application/json" }
      });
    },
    onSuccess: () => {
      setSubmitted(true);
      toast({
        title: "샘플 신청 완료!",
        description: "2~3일 내 발송될 예정입니다.",
      });
    },
    onError: () => {
      toast({
        title: "오류 발생",
        description: "다시 시도해주세요.",
        variant: "destructive"
      });
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.consentGiven) {
      toast({
        title: "개인정보 동의 필요",
        description: "개인정보 수집 및 이용에 동의해주세요.",
        variant: "destructive"
      });
      return;
    }
    mutation.mutate(formData);
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 pt-24 pb-16 flex items-center justify-center">
          <div className="max-w-2xl mx-auto px-4 text-center">
            <div className="mb-8">
              <CheckCircle2 className="h-20 w-20 text-primary mx-auto mb-6" />
              <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
                샘플 신청이 완료되었습니다!
              </h1>
              <p className="text-lg text-muted-foreground mb-8">
                {formData.name}님, 신청해주셔서 감사합니다.
                <br />
                2~3일 내 샘플이 발송될 예정입니다.
              </p>
            </div>

            <Card className="mb-8">
              <CardContent className="p-6">
                <div className="grid sm:grid-cols-3 gap-6">
                  <div className="flex flex-col items-center gap-2">
                    <Package className="h-8 w-8 text-primary" />
                    <p className="text-sm font-semibold">빠른 배송</p>
                    <p className="text-xs text-muted-foreground">2~3일 내 발송</p>
                  </div>
                  <div className="flex flex-col items-center gap-2">
                    <Clock className="h-8 w-8 text-primary" />
                    <p className="text-sm font-semibold">사용 안내</p>
                    <p className="text-xs text-muted-foreground">이메일로 전송</p>
                  </div>
                  <div className="flex flex-col items-center gap-2">
                    <Shield className="h-8 w-8 text-primary" />
                    <p className="text-sm font-semibold">만족 보장</p>
                    <p className="text-xs text-muted-foreground">14일 보장제</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" data-testid="button-home">
                <a href="/">홈으로</a>
              </Button>
              <Button asChild variant="outline" size="lg" data-testid="button-purchase">
                <a href="/">본품 구매하기</a>
              </Button>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 pt-24 pb-16">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              무료 샘플 신청
            </h1>
            <p className="text-lg text-muted-foreground">
              3분의 체감을 직접 경험해보세요
            </p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>신청자 정보</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name">이름 *</Label>
                  <Input
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="홍길동"
                    data-testid="input-name"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">연락처 *</Label>
                  <Input
                    id="phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="010-0000-0000"
                    data-testid="input-phone"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">이메일 *</Label>
                  <Input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="example@email.com"
                    data-testid="input-email"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="address">주소 *</Label>
                  <Textarea
                    id="address"
                    required
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    placeholder="서울시 강남구..."
                    rows={3}
                    data-testid="input-address"
                  />
                </div>

                <div className="flex items-start gap-3 p-4 bg-muted/50 rounded-lg">
                  <Checkbox
                    id="consent"
                    checked={formData.consentGiven}
                    onCheckedChange={(checked) =>
                      setFormData({ ...formData, consentGiven: checked as boolean })
                    }
                    data-testid="checkbox-consent"
                  />
                  <div className="flex-1">
                    <Label htmlFor="consent" className="text-sm font-normal cursor-pointer">
                      개인정보 수집 및 이용에 동의합니다. 수집된 정보는 샘플 발송 목적으로만 사용되며, 
                      목적 달성 후 즉시 파기됩니다.
                    </Label>
                  </div>
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full"
                  disabled={mutation.isPending}
                  data-testid="button-submit"
                >
                  {mutation.isPending ? "처리 중..." : "무료 샘플 신청하기"}
                </Button>

                <p className="text-xs text-center text-muted-foreground">
                  * 표시된 항목은 필수 입력 사항입니다
                </p>
              </form>
            </CardContent>
          </Card>

          <div className="mt-8 p-6 bg-primary/5 rounded-xl border border-primary/20 text-center">
            <p className="text-sm text-muted-foreground">
              샘플 사용 후 본품 구매 고객의 <strong className="text-primary">82%가 재구매</strong>를 선택했습니다
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

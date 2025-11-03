import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLocation } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { CheckCircle2, Package, Shield, Clock } from "lucide-react";
import { insertSampleRequestSchema, type InsertSampleRequest } from "@shared/schema";
import { z } from "zod";

const formSchema = insertSampleRequestSchema.extend({
  consentGiven: z.boolean().refine((val) => val === true, {
    message: "개인정보 수집 및 이용에 동의해주세요."
  })
});

type FormData = z.infer<typeof formSchema>;

export default function SampleRequest() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [submitted, setSubmitted] = useState(false);
  const [submittedName, setSubmittedName] = useState("");

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      address: "",
      painArea: "",
      jobType: "",
      postureDuration: "",
      discomfortType: "",
      currentSolution: "",
      consentGiven: false
    }
  });

  useEffect(() => {
    const quizAnswers = localStorage.getItem("quizAnswers");
    if (quizAnswers) {
      const answers = JSON.parse(quizAnswers);
      form.reset({ ...form.getValues(), ...answers });
    }
  }, []);

  const mutation = useMutation({
    mutationFn: async (data: InsertSampleRequest) => {
      const response = await apiRequest("POST", "/api/sample-requests", data);
      return await response.json();
    },
    onSuccess: () => {
      setSubmittedName(form.getValues("name"));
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

  const onSubmit = (data: FormData) => {
    mutation.mutate(data);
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
                {submittedName}님, 신청해주셔서 감사합니다.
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
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>이름 *</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="홍길동"
                            data-testid="input-name"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>연락처 *</FormLabel>
                        <FormControl>
                          <Input
                            type="tel"
                            placeholder="010-0000-0000"
                            data-testid="input-phone"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>이메일 *</FormLabel>
                        <FormControl>
                          <Input
                            type="email"
                            placeholder="example@email.com"
                            data-testid="input-email"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="address"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>주소 *</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="서울시 강남구..."
                            rows={3}
                            data-testid="input-address"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="consentGiven"
                    render={({ field }) => (
                      <FormItem className="flex items-start gap-3 p-4 bg-muted/50 rounded-lg">
                        <FormControl>
                          <Checkbox
                            checked={field.value}
                            onCheckedChange={field.onChange}
                            data-testid="checkbox-consent"
                          />
                        </FormControl>
                        <div className="flex-1">
                          <FormLabel className="text-sm font-normal cursor-pointer">
                            개인정보 수집 및 이용에 동의합니다. 수집된 정보는 샘플 발송 목적으로만 사용되며, 
                            목적 달성 후 즉시 파기됩니다.
                          </FormLabel>
                          <FormMessage />
                        </div>
                      </FormItem>
                    )}
                  />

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
              </Form>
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

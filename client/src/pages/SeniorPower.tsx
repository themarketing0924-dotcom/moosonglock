import { Helmet } from "react-helmet";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { CheckCircle2, Heart, Shield, Thermometer, Users, Award } from "lucide-react";
import seniorHero from "@assets/generated_images/Senior_park_bench_knee_6cd8a05d.png";

export default function SeniorPower() {
  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>Ultra Power | 허리·무릎 편안함 | 진통제 없이 3분 루틴</title>
        <meta name="description" content="허리·무릎 통증으로 지친 하루, Ultra Power로 깊은 온기와 편안함을 체감하세요. 비약물·비침습, 14일 환불 보장." />
        <meta name="keywords" content="허리통증, 무릎통증, 만성통증, Ultra Power, 비약물패치" />
      </Helmet>
      
      <Header />

      <main className="flex-1 pt-20">
        {/* Hero Section */}
        <section className="relative py-24 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              src={seniorHero} 
              alt="중장년층 무릎 패치 사용" 
              className="w-full h-full object-cover opacity-20"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background/90 to-background/95" />
          </div>
          
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 bg-primary/10 rounded-full backdrop-blur-sm">
                <Heart className="h-4 w-4 text-primary" />
                <span className="text-sm font-semibold text-primary">중장년층 맞춤 케어</span>
              </div>
              
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-foreground mb-6">
                진통제 없이<br />편안한 하루
              </h1>
              
              <p className="text-xl text-muted-foreground mb-4">
                허리·무릎이 원하는 3분
              </p>
              
              <p className="text-lg text-muted-foreground mb-8">
                Ultra Power로 깊은 온기와 편안함을 체감하세요.<br />
                계단 오르내리기, 장시간 앉기가 편안해집니다.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Button asChild size="lg" className="text-lg" data-testid="button-senior-sample">
                  <Link href="/sample">오늘부터 편안함 시작하기</Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="text-lg backdrop-blur-sm" data-testid="button-senior-quiz">
                  <Link href="/quiz">통증 진단 먼저 하기</Link>
                </Button>
              </div>

              <div className="flex flex-wrap gap-3">
                <div className="px-4 py-2 bg-primary/10 rounded-full backdrop-blur-sm">
                  <span className="text-sm font-semibold text-primary">10% 할인</span>
                </div>
                <div className="px-4 py-2 bg-primary/10 rounded-full backdrop-blur-sm">
                  <span className="text-sm font-semibold text-primary">무료배송</span>
                </div>
                <div className="px-4 py-2 bg-primary/10 rounded-full backdrop-blur-sm">
                  <span className="text-sm font-semibold text-primary">추가 패치 2매 증정</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Problem Section (PAS) */}
        <section className="py-16 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">
                허리·무릎, 왜 Ultra Power인가?
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-12">
              <Card className="hover-elevate">
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-lg bg-destructive/10 flex items-center justify-center mb-4">
                    <Heart className="h-6 w-6 text-destructive" />
                  </div>
                  <h3 className="font-bold text-foreground mb-2">계단·장시간 앉기의 고민</h3>
                  <p className="text-sm text-muted-foreground">
                    조금만 움직여도 찌릿한 통증, 약은 속이 부담스럽고 파스는 냄새가 불편합니다
                  </p>
                </CardContent>
              </Card>

              <Card className="hover-elevate">
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-lg bg-destructive/10 flex items-center justify-center mb-4">
                    <Thermometer className="h-6 w-6 text-destructive" />
                  </div>
                  <h3 className="font-bold text-foreground mb-2">깊은 온기가 필요합니다</h3>
                  <p className="text-sm text-muted-foreground">
                    표면적 해결이 아닌, 깊은 곳부터 풀어주는 온기와 순환이 중요합니다
                  </p>
                </CardContent>
              </Card>

              <Card className="hover-elevate">
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <CheckCircle2 className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-bold text-foreground mb-2">Ultra Power의 해결책</h3>
                  <p className="text-sm text-muted-foreground">
                    고밀도 메타에너지로 국소 이완을 돕고, 짧은 시간에 편안함을 체감합니다
                  </p>
                </CardContent>
              </Card>
            </div>

            <Card className="bg-primary/5 border-primary/20">
              <CardContent className="p-8">
                <p className="text-lg text-foreground leading-relaxed">
                  <strong className="text-primary">Ultra Power는 집중 에너지 자극으로 허리·무릎 국소 이완을 돕고</strong>
                  짧은 시간에 편안함을 체감하도록 설계되었습니다. 
                  진통제 없이도 움직임이 편한 하루를 만들어드립니다.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* FAB Section */}
        <section className="py-24 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="text-sm font-semibold text-primary uppercase tracking-wide">핵심 기술</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mt-4 mb-6">
                Ultra Power 핵심 포인트
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <Card className="hover-elevate">
                <CardContent className="p-8">
                  <div className="text-center mb-6">
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                      <Award className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-2">Feature</h3>
                    <p className="text-sm text-muted-foreground font-semibold">특징</p>
                  </div>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-foreground">고밀도 메타에너지 시트</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-foreground">허리·무릎 최적화 설계</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-foreground">부드러운 밀착력</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="hover-elevate">
                <CardContent className="p-8">
                  <div className="text-center mb-6">
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                      <Thermometer className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-2">Advantage</h3>
                    <p className="text-sm text-muted-foreground font-semibold">장점</p>
                  </div>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-foreground">깊은 온기감</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-foreground">뻣뻣함 완화 체감</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-foreground">빠른 작용 시간</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="hover-elevate">
                <CardContent className="p-8">
                  <div className="text-center mb-6">
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                      <Heart className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-2">Benefit</h3>
                    <p className="text-sm text-muted-foreground font-semibold">혜택</p>
                  </div>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-foreground">진통제 없이 편안함</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-foreground">움직임이 편한 하루</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-foreground">일상의 자유 회복</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Storytelling (BAB) */}
        <section className="py-16 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">
                실제 사용자들의 변화
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <Card className="hover-elevate">
                <CardContent className="p-6">
                  <div className="mb-4">
                    <span className="text-xs font-semibold text-muted-foreground uppercase">Before</span>
                  </div>
                  <p className="text-foreground italic mb-4">
                    "산책이 두려웠던 무릎, 계단 오르기가 고통이었어요..."
                  </p>
                  <div className="h-1 bg-gradient-to-r from-destructive to-primary rounded" />
                </CardContent>
              </Card>

              <Card className="hover-elevate bg-primary/5 border-primary/20">
                <CardContent className="p-6">
                  <div className="mb-4">
                    <span className="text-xs font-semibold text-primary uppercase">Bridge</span>
                  </div>
                  <p className="text-foreground font-semibold mb-4">
                    Ultra Power와 함께 하는 하루
                  </p>
                  <div className="h-1 bg-primary rounded" />
                </CardContent>
              </Card>

              <Card className="hover-elevate">
                <CardContent className="p-6">
                  <div className="mb-4">
                    <span className="text-xs font-semibold text-primary uppercase">After</span>
                  </div>
                  <p className="text-foreground italic mb-4">
                    "10분 후 가벼운 발걸음, 다시 찾은 산책의 즐거움!"
                  </p>
                  <div className="h-1 bg-gradient-to-r from-primary to-primary/50 rounded" />
                </CardContent>
              </Card>
            </div>

            <Card className="mt-8 bg-background border-2 border-primary/20">
              <CardContent className="p-8 text-center">
                <Users className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-foreground mb-2">사용자 만족도 4.8/5</h3>
                <p className="text-muted-foreground">내부 설문 조사 결과</p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Trust & Authority */}
        <section className="py-24 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="text-sm font-semibold text-primary uppercase tracking-wide">신뢰와 안전</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mt-4 mb-6">
                검증된 품질과 안전성
              </h2>
            </div>

            <div className="grid sm:grid-cols-3 gap-6">
              <Card className="hover-elevate">
                <CardContent className="p-6 text-center">
                  <Shield className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h3 className="font-bold text-foreground mb-2">비침습·비약물</h3>
                  <p className="text-sm text-muted-foreground">
                    속 부담 없이 안전하게 사용
                  </p>
                </CardContent>
              </Card>

              <Card className="hover-elevate">
                <CardContent className="p-6 text-center">
                  <Award className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h3 className="font-bold text-foreground mb-2">ISO 시스템 인증</h3>
                  <p className="text-sm text-muted-foreground">
                    국제 표준 품질 관리 시스템
                  </p>
                </CardContent>
              </Card>

              <Card className="hover-elevate">
                <CardContent className="p-6 text-center">
                  <Users className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h3 className="font-bold text-foreground mb-2">사용자 후기 다수</h3>
                  <p className="text-sm text-muted-foreground">
                    실제 체감 사례 검증
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Tribe & CTA */}
        <section className="py-24 bg-gradient-to-br from-primary/10 to-background">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="mb-8">
              <span className="text-sm font-semibold text-primary uppercase tracking-wide">#3분무릎루틴</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mt-4 mb-6">
                매일 걷는 즐거움을 다시
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                오늘부터 통증 부담 없이 일상을 즐기세요
              </p>
            </div>

            <Card className="bg-background border-2 border-primary/20 mb-8">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-foreground mb-6">런칭 혜택</h3>
                <ul className="space-y-3 mb-8 text-left max-w-md mx-auto">
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                    <span className="text-foreground"><strong className="text-primary">10% 할인</strong> + 무료배송</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                    <span className="text-foreground"><strong className="text-primary">추가 패치 2매</strong> 증정</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                    <span className="text-foreground"><strong className="text-primary">14일</strong> 환불 보장</span>
                  </li>
                </ul>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button asChild size="lg" className="text-lg" data-testid="button-senior-cta">
                    <Link href="/sample">오늘부터 통증 부담 없이</Link>
                  </Button>
                  <Button asChild variant="outline" size="lg" className="text-lg" data-testid="button-senior-quiz-2">
                    <Link href="/quiz">먼저 통증 진단하기</Link>
                  </Button>
                </div>

                <p className="text-sm text-muted-foreground mt-6">
                  본 제품은 비약물·비침습 패치이며 개인에 따라 체감은 다를 수 있습니다.
                </p>
              </CardContent>
            </Card>

            <p className="text-sm text-muted-foreground">
              2~3일 내 무료 배송 • 14일 체감 보장제 • 미사용분 100% 환불
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

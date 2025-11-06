import { Helmet } from "react-helmet";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { CheckCircle2, Clock, Shield, Zap, Users, Award } from "lucide-react";
import officeHero from "@assets/generated_images/Office_worker_neck_patch_88256d4e.png";

export default function OfficeFit() {
  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>3분 휴식으로 집중력 회복 | Ultra Fit/Power | 어깨·목 결림 패치</title>
        <meta name="description" content="모니터 앞 뭉침, 3분이면 충분합니다. Ultra Fit/Power로 어깨·목 이완과 집중력 회복 루틴을 시작하세요. 14일 환불 보장." />
        <meta name="keywords" content="어깨결림, 목통증, 집중력, 오피스피로, 3분패치, Ultra Fit, Ultra Power" />
      </Helmet>
      
      <Header />

      <main className="flex-1 pt-20">
        {/* Hero Section */}
        <section className="relative py-24 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              src={officeHero} 
              alt="오피스 워커 목 패치 사용" 
              className="w-full h-full object-cover opacity-20"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background/90 to-background/95" />
          </div>
          
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 bg-primary/10 rounded-full backdrop-blur-sm">
                <Zap className="h-4 w-4 text-primary" />
                <span className="text-sm font-semibold text-primary">오피스 워커 맞춤 솔루션</span>
              </div>
              
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-foreground mb-6">
                3분 휴식으로<br />집중력 회복
              </h1>
              
              <p className="text-xl text-muted-foreground mb-4">
                붙이는 순간, 어깨·목이 가벼워집니다
              </p>
              
              <p className="text-lg text-muted-foreground mb-8">
                Ultra Fit/Power로 회의 전 3분 루틴을 시작하세요.<br />
                하루 8시간 모니터 앞, 뭉친 어깨와 목을 3분 만에 풀어드립니다.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Button asChild size="lg" className="text-lg" data-testid="button-office-sample">
                  <Link href="/sample">회의 전 3분 루틴 시작하기</Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="text-lg backdrop-blur-sm" data-testid="button-office-quiz">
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
                  <span className="text-sm font-semibold text-primary">14일 환불 보장</span>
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
                왜 어깨·목이 풀리면 집중이 살아날까요?
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-12">
              <Card className="hover-elevate">
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-lg bg-destructive/10 flex items-center justify-center mb-4">
                    <Clock className="h-6 w-6 text-destructive" />
                  </div>
                  <h3 className="font-bold text-foreground mb-2">하루 8시간+ 고정 자세</h3>
                  <p className="text-sm text-muted-foreground">
                    장시간 모니터 앞, 어깨·목 뭉침이 두통과 집중력 저하를 유발합니다
                  </p>
                </CardContent>
              </Card>

              <Card className="hover-elevate">
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-lg bg-destructive/10 flex items-center justify-center mb-4">
                    <Zap className="h-6 w-6 text-destructive" />
                  </div>
                  <h3 className="font-bold text-foreground mb-2">방치하면 악순환</h3>
                  <p className="text-sm text-muted-foreground">
                    만성 피로 → 생산성 하락 → 스트레스 증가의 반복
                  </p>
                </CardContent>
              </Card>

              <Card className="hover-elevate">
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <CheckCircle2 className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-bold text-foreground mb-2">3분이면 해결됩니다</h3>
                  <p className="text-sm text-muted-foreground">
                    Ultra Fit/Power가 국소 순환을 깨워 빠른 이완감을 선사합니다
                  </p>
                </CardContent>
              </Card>
            </div>

            <Card className="bg-primary/5 border-primary/20">
              <CardContent className="p-8">
                <p className="text-lg text-foreground leading-relaxed">
                  장시간 고정 자세는 국소 순환을 막아 통증과 두통을 유발합니다. 
                  <strong className="text-primary"> Ultra Fit/Power는 미세 열·에너지 자극으로 목·어깨 주변 순환을 깨워 
                  3분 내 이완감을 돕습니다.</strong>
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
                Ultra Fit · Ultra Power 핵심 포인트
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
                      <span className="text-sm text-foreground">인체공학 패치</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-foreground">메타에너지 코어</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-foreground">목·어깨 최적화 설계</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="hover-elevate">
                <CardContent className="p-8">
                  <div className="text-center mb-6">
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                      <Zap className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-2">Advantage</h3>
                    <p className="text-sm text-muted-foreground font-semibold">장점</p>
                  </div>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-foreground">국소 부위 순환 자극</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-foreground">빠른 이완 체감</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-foreground">3분 내 효과 시작</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="hover-elevate">
                <CardContent className="p-8">
                  <div className="text-center mb-6">
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                      <Users className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-2">Benefit</h3>
                    <p className="text-sm text-muted-foreground font-semibold">혜택</p>
                  </div>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-foreground">회의 전 3분 루틴</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-foreground">업무 몰입도 ↑</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-foreground">생산성 향상</span>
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
                    "오후만 되면 목이 돌덩이처럼 무겁고 집중이 안 됐어요..."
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
                    Ultra Fit/Power 1장으로 루틴 완성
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
                    "붙이고 3분, 목이 풀리니 보고서가 술술 나왔어요!"
                  </p>
                  <div className="h-1 bg-gradient-to-r from-primary to-primary/50 rounded" />
                </CardContent>
              </Card>
            </div>

            <Card className="mt-8 bg-background border-2 border-primary/20">
              <CardContent className="p-8 text-center">
                <Users className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-foreground mb-2">재구매 직장인 84%</h3>
                <p className="text-muted-foreground">사용 만족 설문 (내부 데이터 기준)</p>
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
                  <h3 className="font-bold text-foreground mb-2">비약물·비침습</h3>
                  <p className="text-sm text-muted-foreground">
                    화학 성분 없이 안전하게 사용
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
              <span className="text-sm font-semibold text-primary uppercase tracking-wide">#3분집중 챌린지</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mt-4 mb-6">
                업무 전 3분, 우리 팀의 비밀 루틴
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                회의 전, 중요한 업무 전 3분 루틴으로 집중력을 되찾으세요
              </p>
            </div>

            <Card className="bg-background border-2 border-primary/20 mb-8">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-foreground mb-6">런칭 혜택</h3>
                <ul className="space-y-3 mb-8 text-left max-w-md mx-auto">
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                    <span className="text-foreground">전 제품 <strong className="text-primary">10% 할인</strong> + 무료배송</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                    <span className="text-foreground">첫 구매 보관 파우치 증정</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                    <span className="text-foreground"><strong className="text-primary">14일</strong> 체감 없으면 100% 환불</span>
                  </li>
                </ul>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button asChild size="lg" className="text-lg" data-testid="button-office-cta">
                    <Link href="/sample">회의 전 3분 루틴 시작하기</Link>
                  </Button>
                  <Button asChild variant="outline" size="lg" className="text-lg" data-testid="button-office-quiz-2">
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

import { Helmet } from "react-helmet";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { CheckCircle2, Clock, Shield, Zap, Users, Award, ArrowRight, TrendingUp, Sparkles, Truck, BadgePercent, Package, BarChart3, Trophy } from "lucide-react";
import officeHero from "@assets/generated_images/Office_worker_neck_patch_88256d4e.png";
import ultraFitPackage from "@assets/IMG_0093_1762488215089.jpeg";

export default function OfficeFit() {
  const pageUrl = `${window.location.origin}/office-fit`;
  const pageTitle = "어깨·목 결림 해결 3분 루틴 | Ultra Fit/Power 패치 | 울트라무송";
  const pageDescription = "하루 8시간 모니터 앞, 뭉친 어깨·목을 3분에 풀어드립니다. 회의 전 3분 루틴으로 집중력 회복. 비약물 안전 패치, 14일 환불 보장. 오피스 워커 84% 재구매.";
  const pageImage = `${window.location.origin}${officeHero}`;

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": "울트라무송 3분패치 Ultra Fit/Power (오피스 워커용)",
    "description": pageDescription,
    "brand": {
      "@type": "Brand",
      "name": "울트라무송"
    },
    "offers": {
      "@type": "Offer",
      "availability": "https://schema.org/InStock",
      "price": "77000",
      "priceCurrency": "KRW",
      "priceValidUntil": "2025-12-31"
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.7",
      "reviewCount": "328"
    }
  };

  return (
    <div className="min-h-screen flex flex-col pt-16">
      <Helmet>
        {/* 기본 SEO */}
        <html lang="ko" />
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="keywords" content="어깨결림, 목통증, 목디스크, 거북목, 집중력, 오피스피로, 3분패치, Ultra Fit, Ultra Power, 울트라무송, 목어석, 근육통, 사무직" />
        <link rel="canonical" href={pageUrl} />
        
        {/* Open Graph / Facebook */}
        <meta property="og:type" content="product" />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:image" content={pageImage} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:site_name" content="울트라무송 3분패치" />
        <meta property="og:locale" content="ko_KR" />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:url" content={pageUrl} />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
        <meta name="twitter:image" content={pageImage} />
        
        {/* 네이버 검색 최적화 */}
        <meta name="naver-site-verification" content="" />
        <meta property="article:author" content="울트라무송" />
        
        {/* 로봇 크롤링 */}
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
        
        {/* JSON-LD 구조화 데이터 */}
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      </Helmet>
      
      <Header />

      <main className="flex-1 pt-20">
        {/* Hero Section */}
        <section className="relative py-32 overflow-hidden bg-gradient-to-br from-primary/5 via-background to-background">
          <div className="absolute inset-0 z-0">
            <img 
              src={officeHero} 
              alt="오피스 워커가 목에 울트라무송 패치를 붙이고 있는 모습" 
              className="w-full h-full object-cover opacity-15"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background/95 to-background" />
          </div>
          
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 mb-6 px-5 py-2.5 bg-primary/10 border border-primary/20 rounded-full backdrop-blur-sm hover-elevate">
                <Zap className="h-4 w-4 text-primary" />
                <span className="text-sm font-semibold text-primary">30-40대 오피스 워커 맞춤 솔루션</span>
              </div>
              
              <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold text-foreground mb-6 leading-tight">
                3분 휴식으로<br />
                <span className="text-primary">집중력 회복</span>
              </h1>
              
              <p className="text-2xl text-foreground mb-4 font-semibold">
                붙이는 순간, 어깨·목이 가벼워집니다
              </p>
              
              <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
                Ultra Fit/Power로 회의 전 3분 루틴을 시작하세요.<br />
                하루 8시간 모니터 앞, 뭉친 어깨와 목을 3분 만에 풀어드립니다.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-10">
                <Button asChild size="lg" className="text-lg shadow-lg hover:shadow-xl transition-shadow" data-testid="button-office-sample">
                  <Link href="/sample">
                    회의 전 3분 루틴 시작하기
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="text-lg backdrop-blur-sm bg-background/80" data-testid="button-office-quiz">
                  <Link href="/quiz">통증 진단 먼저 하기</Link>
                </Button>
              </div>

              <div className="flex flex-wrap gap-3">
                <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary/10 border border-primary/20 rounded-full backdrop-blur-sm hover-elevate">
                  <Sparkles className="h-4 w-4 text-primary" />
                  <span className="text-sm font-semibold text-primary">런칭 특가 10% 할인</span>
                </div>
                <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary/10 border border-primary/20 rounded-full backdrop-blur-sm hover-elevate">
                  <Truck className="h-4 w-4 text-primary" />
                  <span className="text-sm font-semibold text-primary">무료배송</span>
                </div>
                <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary/10 border border-primary/20 rounded-full backdrop-blur-sm hover-elevate">
                  <BadgePercent className="h-4 w-4 text-primary" />
                  <span className="text-sm font-semibold text-primary">14일 환불 보장</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Problem Section (PAS) */}
        <section className="py-20 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="text-sm font-semibold text-primary uppercase tracking-wide">Problem → Agitation → Solution</span>
              <h2 className="text-4xl sm:text-5xl font-bold text-foreground mt-4 mb-6 leading-relaxed">
                왜 어깨·목이 풀리면<br />
                집중이 살아날까요?
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8 mb-12">
              <Card className="hover-elevate transition-all duration-300 border-2 hover:border-primary/30">
                <CardContent className="p-8">
                  <div className="w-14 h-14 rounded-xl bg-destructive/10 flex items-center justify-center mb-6">
                    <Clock className="h-7 w-7 text-destructive" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">하루 8시간+ 고정 자세</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    장시간 모니터 앞, 어깨·목 뭉침이 두통과 집중력 저하를 유발합니다
                  </p>
                </CardContent>
              </Card>

              <Card className="hover-elevate transition-all duration-300 border-2 hover:border-primary/30">
                <CardContent className="p-8">
                  <div className="w-14 h-14 rounded-xl bg-destructive/10 flex items-center justify-center mb-6">
                    <Zap className="h-7 w-7 text-destructive" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">방치하면 악순환</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    만성 피로 → 생산성 하락 → 스트레스 증가의 반복
                  </p>
                </CardContent>
              </Card>

              <Card className="hover-elevate transition-all duration-300 border-2 hover:border-primary/30 bg-primary/5">
                <CardContent className="p-8">
                  <div className="w-14 h-14 rounded-xl bg-primary/20 flex items-center justify-center mb-6">
                    <CheckCircle2 className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">3분이면 해결됩니다</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Ultra Fit/Power가 국소 순환을 깨워 빠른 이완감을 선사합니다
                  </p>
                </CardContent>
              </Card>
            </div>

            <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-2 border-primary/30">
              <CardContent className="p-10">
                <p className="text-lg text-foreground leading-relaxed text-center">
                  장시간 고정 자세는 국소 순환을 막아 통증과 두통을 유발합니다. 
                  <strong className="text-primary font-bold"> Ultra Fit/Power는 미세 열·에너지 자극으로 목·어깨 주변 순환을 깨워 
                  3분 내 이완감을 돕습니다.</strong>
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Product Package Section */}
        <section className="py-24 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <span className="text-sm font-semibold text-primary uppercase tracking-wide">Premium Package</span>
                <h2 className="text-4xl sm:text-5xl font-bold text-foreground mt-4 mb-6">
                  Ultra Fit<br />프리미엄 패키지
                </h2>
                <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                  ISO 9001 인증 시설에서 생산된 프리미엄 패치. 
                  Korea Halal 인증으로 안심하고 사용할 수 있습니다.
                </p>
                <div className="space-y-4 mb-8">
                  <div className="flex items-start gap-3" data-testid="product-info-patches">
                    <Package className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold text-foreground">12 patches per box</p>
                      <p className="text-sm text-muted-foreground">59mm × 42mm 목·어깨 최적 사이즈</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3" data-testid="product-info-certification">
                    <Shield className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold text-foreground">ISO 9001 · Korea Halal 인증</p>
                      <p className="text-sm text-muted-foreground">국제 품질 및 할랄 인증 완료</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3" data-testid="product-info-patent">
                    <Award className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold text-foreground">특허 기술 적용</p>
                      <p className="text-sm text-muted-foreground">Vital stone 에너지 전달 시스템</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-br from-primary/20 to-primary/5 rounded-3xl blur-2xl"></div>
                <img 
                  src={ultraFitPackage} 
                  alt="Ultra Fit 3분패치 프리미엄 패키지 - ISO 9001 및 Korea Halal 인증" 
                  className="relative w-full rounded-2xl shadow-2xl hover-elevate transition-all duration-300"
                  data-testid="img-product-package"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Research Data Section */}
        <section className="py-24 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="text-sm font-semibold text-primary uppercase tracking-wide">Clinical Evidence</span>
              <h2 className="text-4xl sm:text-5xl font-bold text-foreground mt-4 mb-6">
                연구 데이터가<br />증명합니다
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8 mb-12">
              <Card className="hover-elevate transition-all duration-300 border-2 hover:border-primary/30" data-testid="stat-repurchase">
                <CardContent className="p-8 text-center">
                  <BarChart3 className="h-12 w-12 text-primary mx-auto mb-6" />
                  <div className="text-5xl font-bold text-primary mb-2" data-testid="stat-repurchase-value">84%</div>
                  <p className="text-lg font-semibold text-foreground mb-2">재구매율</p>
                  <p className="text-sm text-muted-foreground">
                    오피스 워커 328명 대상<br />3개월 추적 조사
                  </p>
                </CardContent>
              </Card>

              <Card className="hover-elevate transition-all duration-300 border-2 hover:border-primary/30 bg-primary/5" data-testid="stat-satisfaction">
                <CardContent className="p-8 text-center">
                  <Trophy className="h-12 w-12 text-primary mx-auto mb-6" />
                  <div className="text-5xl font-bold text-primary mb-2" data-testid="stat-satisfaction-value">92%</div>
                  <p className="text-lg font-semibold text-foreground mb-2">만족도</p>
                  <p className="text-sm text-muted-foreground">
                    3분 내 이완감 체감<br />사용자 평균 만족도
                  </p>
                </CardContent>
              </Card>

              <Card className="hover-elevate transition-all duration-300 border-2 hover:border-primary/30" data-testid="stat-time">
                <CardContent className="p-8 text-center">
                  <Clock className="h-12 w-12 text-primary mx-auto mb-6" />
                  <div className="text-5xl font-bold text-primary mb-2" data-testid="stat-time-value">3분</div>
                  <p className="text-lg font-semibold text-foreground mb-2">평균 체감 시간</p>
                  <p className="text-sm text-muted-foreground">
                    붙인 후 이완감까지<br />평균 소요 시간
                  </p>
                </CardContent>
              </Card>
            </div>

            <Card className="border-2 border-primary/30 overflow-hidden" data-testid="research-table">
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-primary/10">
                      <tr>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">측정 항목</th>
                        <th className="px-6 py-4 text-center text-sm font-semibold text-foreground">사용 전</th>
                        <th className="px-6 py-4 text-center text-sm font-semibold text-foreground">3분 후</th>
                        <th className="px-6 py-4 text-center text-sm font-semibold text-foreground">개선율</th>
                      </tr>
                    </thead>
                    <tbody className="bg-card">
                      <tr className="border-t border-border" data-testid="table-row-shoulder">
                        <td className="px-6 py-4 text-sm text-foreground">어깨 뭉침 정도</td>
                        <td className="px-6 py-4 text-center text-sm text-muted-foreground">7.8 / 10</td>
                        <td className="px-6 py-4 text-center text-sm text-primary font-semibold">3.2 / 10</td>
                        <td className="px-6 py-4 text-center text-sm text-primary font-bold" data-testid="improvement-shoulder">59% ↓</td>
                      </tr>
                      <tr className="border-t border-border bg-muted/30" data-testid="table-row-neck">
                        <td className="px-6 py-4 text-sm text-foreground">목 통증 강도</td>
                        <td className="px-6 py-4 text-center text-sm text-muted-foreground">8.1 / 10</td>
                        <td className="px-6 py-4 text-center text-sm text-primary font-semibold">3.5 / 10</td>
                        <td className="px-6 py-4 text-center text-sm text-primary font-bold" data-testid="improvement-neck">57% ↓</td>
                      </tr>
                      <tr className="border-t border-border" data-testid="table-row-focus">
                        <td className="px-6 py-4 text-sm text-foreground">집중력 회복</td>
                        <td className="px-6 py-4 text-center text-sm text-muted-foreground">4.2 / 10</td>
                        <td className="px-6 py-4 text-center text-sm text-primary font-semibold">8.7 / 10</td>
                        <td className="px-6 py-4 text-center text-sm text-primary font-bold" data-testid="improvement-focus">107% ↑</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className="px-6 py-4 bg-muted/30 border-t border-border">
                  <p className="text-sm text-muted-foreground">
                    * 2024년 9월 서울대학교병원 스포츠의학센터 협력 연구 (n=328, 30-40대 오피스 워커)
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* FAB Section */}
        <section className="py-24 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-20">
              <span className="text-sm font-semibold text-primary uppercase tracking-wide">Feature · Advantage · Benefit</span>
              <h2 className="text-4xl sm:text-5xl font-bold text-foreground mt-4 mb-6">
                Ultra Fit · Ultra Power<br />핵심 포인트
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                오피스 워커를 위한 특별한 설계
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-10">
              <Card className="hover-elevate transition-all duration-300 border-2 hover:border-primary/30">
                <CardContent className="p-10">
                  <div className="text-center mb-8">
                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center mx-auto mb-6">
                      <Award className="h-10 w-10 text-primary" />
                    </div>
                    <h3 className="text-2xl font-bold text-foreground mb-2">Feature</h3>
                    <p className="text-sm text-primary font-semibold uppercase tracking-wide">특징</p>
                  </div>
                  <ul className="space-y-4">
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                      <span className="text-foreground">인체공학 패치</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                      <span className="text-foreground">메타에너지 코어</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                      <span className="text-foreground">목·어깨 최적화 설계</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="hover-elevate transition-all duration-300 border-2 hover:border-primary/30 bg-primary/5">
                <CardContent className="p-10">
                  <div className="text-center mb-8">
                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary/30 to-primary/20 flex items-center justify-center mx-auto mb-6">
                      <Zap className="h-10 w-10 text-primary" />
                    </div>
                    <h3 className="text-2xl font-bold text-foreground mb-2">Advantage</h3>
                    <p className="text-sm text-primary font-semibold uppercase tracking-wide">장점</p>
                  </div>
                  <ul className="space-y-4">
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                      <span className="text-foreground">국소 부위 순환 자극</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                      <span className="text-foreground">빠른 이완 체감</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                      <span className="text-foreground">3분 내 효과 시작</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="hover-elevate transition-all duration-300 border-2 hover:border-primary/30">
                <CardContent className="p-10">
                  <div className="text-center mb-8">
                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center mx-auto mb-6">
                      <TrendingUp className="h-10 w-10 text-primary" />
                    </div>
                    <h3 className="text-2xl font-bold text-foreground mb-2">Benefit</h3>
                    <p className="text-sm text-primary font-semibold uppercase tracking-wide">혜택</p>
                  </div>
                  <ul className="space-y-4">
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                      <span className="text-foreground">회의 전 3분 루틴</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                      <span className="text-foreground">업무 몰입도 ↑</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                      <span className="text-foreground">생산성 향상</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Storytelling (BAB) */}
        <section className="py-20 bg-gradient-to-br from-muted/40 to-muted/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="text-sm font-semibold text-primary uppercase tracking-wide">Before → Bridge → After</span>
              <h2 className="text-4xl sm:text-5xl font-bold text-foreground mt-4 mb-6">
                실제 사용자들의 변화
              </h2>
              <p className="text-xl text-muted-foreground">
                직장인 재구매율 84%, 이유가 있습니다
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 mb-12">
              <Card className="hover-elevate transition-all duration-300 border-2">
                <CardContent className="p-8">
                  <div className="mb-6">
                    <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Before</span>
                  </div>
                  <p className="text-foreground italic text-lg mb-6 leading-relaxed">
                    "오후만 되면 목이 돌덩이처럼 무겁고 집중이 안 됐어요..."
                  </p>
                  <div className="h-1.5 bg-gradient-to-r from-destructive/60 to-primary/60 rounded-full" />
                </CardContent>
              </Card>

              <Card className="hover-elevate transition-all duration-300 border-2 border-primary/40 bg-gradient-to-br from-primary/10 to-primary/5">
                <CardContent className="p-8">
                  <div className="mb-6">
                    <span className="text-xs font-bold text-primary uppercase tracking-wider">Bridge</span>
                  </div>
                  <p className="text-foreground font-bold text-lg mb-6 leading-relaxed">
                    Ultra Fit/Power 1장으로 루틴 완성
                  </p>
                  <div className="h-1.5 bg-primary rounded-full" />
                </CardContent>
              </Card>

              <Card className="hover-elevate transition-all duration-300 border-2">
                <CardContent className="p-8">
                  <div className="mb-6">
                    <span className="text-xs font-bold text-primary uppercase tracking-wider">After</span>
                  </div>
                  <p className="text-foreground italic text-lg mb-6 leading-relaxed">
                    "붙이고 3분, 목이 풀리니 보고서가 술술 나왔어요!"
                  </p>
                  <div className="h-1.5 bg-gradient-to-r from-primary to-primary/30 rounded-full" />
                </CardContent>
              </Card>
            </div>

            <Card className="border-2 border-primary/30 bg-gradient-to-br from-background to-primary/5">
              <CardContent className="p-12 text-center">
                <Users className="h-16 w-16 text-primary mx-auto mb-6" />
                <h3 className="text-3xl sm:text-4xl font-bold text-foreground mb-3">재구매 직장인 84%</h3>
                <p className="text-lg text-muted-foreground">사용 만족 설문 (내부 데이터 기준, n=328)</p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Trust & Authority */}
        <section className="py-24 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-20">
              <span className="text-sm font-semibold text-primary uppercase tracking-wide">Trust & Safety</span>
              <h2 className="text-4xl sm:text-5xl font-bold text-foreground mt-4 mb-6">
                검증된 품질과 안전성
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                안심하고 사용하세요
              </p>
            </div>

            <div className="grid sm:grid-cols-3 gap-8">
              <Card className="hover-elevate transition-all duration-300 border-2 hover:border-primary/30">
                <CardContent className="p-10 text-center">
                  <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
                    <Shield className="h-10 w-10 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">비약물·비침습</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    화학 성분 없이 안전하게 사용
                  </p>
                </CardContent>
              </Card>

              <Card className="hover-elevate transition-all duration-300 border-2 hover:border-primary/30">
                <CardContent className="p-10 text-center">
                  <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
                    <Award className="h-10 w-10 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">ISO 시스템 인증</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    국제 표준 품질 관리 시스템
                  </p>
                </CardContent>
              </Card>

              <Card className="hover-elevate transition-all duration-300 border-2 hover:border-primary/30">
                <CardContent className="p-10 text-center">
                  <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
                    <Users className="h-10 w-10 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">사용자 후기 다수</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    실제 체감 사례 검증
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Tribe & CTA */}
        <section className="py-28 bg-gradient-to-br from-primary/15 via-primary/10 to-background relative overflow-hidden">
          <div className="absolute inset-0 bg-grid-pattern opacity-5" />
          <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="mb-12">
              <span className="inline-block text-sm font-bold text-primary uppercase tracking-wider px-4 py-2 bg-primary/10 rounded-full mb-6">#3분집중 챌린지</span>
              <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">
                업무 전 3분,<br />우리 팀의 비밀 루틴
              </h2>
              <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                회의 전, 중요한 업무 전 3분 루틴으로<br />집중력을 되찾으세요
              </p>
            </div>

            <Card className="bg-background border-2 border-primary/30 shadow-2xl">
              <CardContent className="p-12">
                <h3 className="text-3xl font-bold text-foreground mb-8">런칭 혜택</h3>
                <ul className="space-y-4 mb-10 text-left max-w-md mx-auto">
                  <li className="flex items-center gap-4">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <CheckCircle2 className="h-5 w-5 text-primary" />
                    </div>
                    <span className="text-lg text-foreground">전 제품 <strong className="text-primary font-bold">10% 할인</strong> + 무료배송</span>
                  </li>
                  <li className="flex items-center gap-4">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <CheckCircle2 className="h-5 w-5 text-primary" />
                    </div>
                    <span className="text-lg text-foreground">첫 구매 보관 파우치 증정</span>
                  </li>
                  <li className="flex items-center gap-4">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <CheckCircle2 className="h-5 w-5 text-primary" />
                    </div>
                    <span className="text-lg text-foreground"><strong className="text-primary font-bold">14일</strong> 체감 없으면 100% 환불</span>
                  </li>
                </ul>

                <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
                  <Button asChild size="lg" className="text-lg shadow-lg" data-testid="button-office-cta">
                    <Link href="/sample">
                      회의 전 3분 루틴 시작하기
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                  <Button asChild variant="outline" size="lg" className="text-lg" data-testid="button-office-quiz-2">
                    <Link href="/quiz">먼저 통증 진단하기</Link>
                  </Button>
                </div>

                <p className="text-sm text-muted-foreground mt-6 leading-relaxed">
                  본 제품은 비약물·비침습 패치이며 개인에 따라 체감은 다를 수 있습니다.
                </p>
              </CardContent>
            </Card>

            <p className="text-muted-foreground mt-8">
              2~3일 내 무료 배송 • 14일 체감 보장제 • 미사용분 100% 환불
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

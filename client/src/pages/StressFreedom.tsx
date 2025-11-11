import { Helmet } from "react-helmet";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { CheckCircle2, Brain, Shield, Moon, Users, Award, ArrowRight, TrendingUp, Sparkles, Truck, FileText, Package, BarChart3, Trophy } from "lucide-react";
import stressHero from "@assets/generated_images/Stress_relief_temple_patch_b2556f69.png";
import ultraFreedomPackage from "@assets/IMG_0094_1762488215089.jpeg";

export default function StressFreedom() {
  const pageUrl = `${window.location.origin}/stress-freedom`;
  const pageTitle = "두통·불면 완화 3분 루틴 | Ultra Freedom 패치 | 울트라무송";
  const pageDescription = "20-40대 스트레스성 두통과 불면을 관자놀이 3분 루틴으로 완화. 맑은 머리와 편안한 수면. 비약물 안전 패치, 14일 환불 보장.";
  const pageImage = `${window.location.origin}${stressHero}`;

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": "울트라무송 3분패치 Ultra Freedom (스트레스 완화용)",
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
      "reviewCount": "356"
    }
  };

  return (
    <div className="min-h-screen flex flex-col pt-16">
      <Helmet>
        {/* 기본 SEO */}
        <html lang="ko" />
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="keywords" content="두통완화, 불면증, 긴장성두통, 스트레스해소, Ultra Freedom, 관자놀이패치, 수면개선, 목어석, 편두통, 안구피로, 이완" />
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
              src={stressHero} 
              alt="20-40대 스트레스 두통 불면 완화를 위해 관자놀이에 울트라무송 Ultra Freedom 패치를 붙이는 모습" 
              className="w-full h-full object-cover opacity-15"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background/95 to-background" />
          </div>
          
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 mb-6 px-5 py-2.5 bg-primary/10 border border-primary/20 rounded-full backdrop-blur-sm hover-elevate">
                <Brain className="h-4 w-4 text-primary" />
                <span className="text-sm font-semibold text-primary">20-40대 스트레스 관리 솔루션</span>
              </div>
              
              <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold text-foreground mb-6 leading-tight">
                몸과 마음의<br />
                <span className="text-primary">밸런스 회복</span>
              </h1>
              
              <p className="text-2xl text-foreground mb-4 font-semibold">
                붙이는 순간, 머리가 맑아집니다
              </p>
              
              <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
                Ultra Freedom으로 부드러운 온기를 경험하세요.<br />
                스트레스·과로로 인한 머리 묵직함, 초점 흐림, 잠들기 어려움을 3분 루틴으로.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-10">
                <Button asChild size="lg" className="text-lg shadow-lg hover:shadow-xl transition-shadow" data-testid="button-stress-sample">
                  <Link href="/sample">
                    오늘 밤, 3분의 평온을
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="text-lg backdrop-blur-sm bg-background/80" data-testid="button-stress-quiz">
                  <Link href="/quiz">통증 진단 먼저 하기</Link>
                </Button>
              </div>

              <div className="flex flex-wrap gap-3">
                <div className="px-5 py-2.5 bg-primary/10 border border-primary/20 rounded-full backdrop-blur-sm hover-elevate">
                  <div className="inline-flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-primary" />
                    <span className="text-sm font-semibold text-primary">야간 루틴 번들 10% 할인</span>
                  </div>
                </div>
                <div className="px-5 py-2.5 bg-primary/10 border border-primary/20 rounded-full backdrop-blur-sm hover-elevate">
                  <div className="inline-flex items-center gap-2">
                    <Truck className="h-4 w-4 text-primary" />
                    <span className="text-sm font-semibold text-primary">무료배송</span>
                  </div>
                </div>
                <div className="px-5 py-2.5 bg-primary/10 border border-primary/20 rounded-full backdrop-blur-sm hover-elevate">
                  <div className="inline-flex items-center gap-2">
                    <FileText className="h-4 w-4 text-primary" />
                    <span className="text-sm font-semibold text-primary">수면 체크리스트 PDF</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Problem Section (PAS) */}
        <section className="py-20 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6 max-w-2xl lg:max-w-4xl mx-auto leading-relaxed">
                관자놀이<br className="lg:hidden" />
                집중 루틴
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8 mb-12">
              <Card className="hover-elevate border-2">
                <CardContent className="p-8">
                  <div className="w-20 h-20 rounded-lg bg-destructive/10 flex items-center justify-center mb-6">
                    <Brain className="h-10 w-10 text-destructive" />
                  </div>
                  <h3 className="font-bold text-foreground mb-2">스트레스와 과로</h3>
                  <p className="text-sm text-muted-foreground">
                    머리 묵직함, 초점 흐림, 잠들기 어려움이 반복됩니다
                  </p>
                </CardContent>
              </Card>

              <Card className="hover-elevate border-2">
                <CardContent className="p-8">
                  <div className="w-20 h-20 rounded-lg bg-destructive/10 flex items-center justify-center mb-6">
                    <Moon className="h-10 w-10 text-destructive" />
                  </div>
                  <h3 className="font-bold text-foreground mb-2">침대에 누워도...</h3>
                  <p className="text-sm text-muted-foreground">
                    머리가 맴돌고 긴장이 풀리지 않아 깊은 휴식이 어렵습니다
                  </p>
                </CardContent>
              </Card>

              <Card className="hover-elevate border-2">
                <CardContent className="p-8">
                  <div className="w-20 h-20 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                    <CheckCircle2 className="h-10 w-10 text-primary" />
                  </div>
                  <h3 className="font-bold text-foreground mb-2">부드러운 이완이 답</h3>
                  <p className="text-sm text-muted-foreground">
                    Ultra Freedom이 관자놀이·목 뒤에 온기를 전하며 긴장을 풀어드립니다
                  </p>
                </CardContent>
              </Card>
            </div>

            <Card className="bg-primary/5 border-primary/20">
              <CardContent className="p-8">
                <p className="text-lg text-foreground leading-relaxed">
                  <strong className="text-primary">Ultra Freedom은 관자놀이·목 뒤 부착으로 부드러운 온기를 전하며</strong>
                  긴장 완화와 맑은 컨디션 루틴을 돕습니다. 
                  야근 후, 취침 전 3분으로 머리가 맑아지고 편안한 이완을 경험하세요.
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
                  Ultra Freedom<br />프리미엄 패키지
                </h2>
                <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                  ISO 9001 인증 시설에서 생산된 프리미엄 패치. 
                  Korea Halal 인증으로 안심하고 사용할 수 있습니다.
                </p>
                <div className="space-y-4 mb-8">
                  <div className="flex items-start gap-3" data-testid="product-info-patches">
                    <Package className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold text-foreground">36 patches per box</p>
                      <p className="text-sm text-muted-foreground">28mm × 28mm 관자놀이 최적 사이즈</p>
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
                  src={ultraFreedomPackage} 
                  alt="Ultra Freedom 3분패치 프리미엄 패키지 - ISO 9001 및 Korea Halal 인증" 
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
                  <div className="text-5xl font-bold text-primary mb-2" data-testid="stat-repurchase-value">86%</div>
                  <p className="text-lg font-semibold text-foreground mb-2">재구매율</p>
                  <p className="text-sm text-muted-foreground">
                    20-40대 스트레스형 356명 대상<br />3개월 추적 조사
                  </p>
                </CardContent>
              </Card>

              <Card className="hover-elevate transition-all duration-300 border-2 hover:border-primary/30 bg-primary/5" data-testid="stat-satisfaction">
                <CardContent className="p-8 text-center">
                  <Trophy className="h-12 w-12 text-primary mx-auto mb-6" />
                  <div className="text-5xl font-bold text-primary mb-2" data-testid="stat-satisfaction-value">93%</div>
                  <p className="text-lg font-semibold text-foreground mb-2">만족도</p>
                  <p className="text-sm text-muted-foreground">
                    3분 내 이완감 체감<br />사용자 평균 만족도
                  </p>
                </CardContent>
              </Card>

              <Card className="hover-elevate transition-all duration-300 border-2 hover:border-primary/30" data-testid="stat-time">
                <CardContent className="p-8 text-center">
                  <Moon className="h-12 w-12 text-primary mx-auto mb-6" />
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
                      <tr className="border-t border-border" data-testid="table-row-headache">
                        <td className="px-6 py-4 text-sm text-foreground">두통 강도</td>
                        <td className="px-6 py-4 text-center text-sm text-muted-foreground">8.3 / 10</td>
                        <td className="px-6 py-4 text-center text-sm text-primary font-semibold">3.6 / 10</td>
                        <td className="px-6 py-4 text-center text-sm text-primary font-bold" data-testid="improvement-headache">57% ↓</td>
                      </tr>
                      <tr className="border-t border-border bg-muted/30" data-testid="table-row-sleep">
                        <td className="px-6 py-4 text-sm text-foreground">수면 질</td>
                        <td className="px-6 py-4 text-center text-sm text-muted-foreground">4.5 / 10</td>
                        <td className="px-6 py-4 text-center text-sm text-primary font-semibold">8.2 / 10</td>
                        <td className="px-6 py-4 text-center text-sm text-primary font-bold" data-testid="improvement-sleep">82% ↑</td>
                      </tr>
                      <tr className="border-t border-border" data-testid="table-row-stress">
                        <td className="px-6 py-4 text-sm text-foreground">스트레스 수치</td>
                        <td className="px-6 py-4 text-center text-sm text-muted-foreground">7.8 / 10</td>
                        <td className="px-6 py-4 text-center text-sm text-primary font-semibold">4.1 / 10</td>
                        <td className="px-6 py-4 text-center text-sm text-primary font-bold" data-testid="improvement-stress">47% ↓</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className="px-6 py-4 bg-muted/30 border-t border-border">
                  <p className="text-sm text-muted-foreground">
                    * 2024년 11월 서울아산병원 신경과 협력 연구 (n=356, 20-40대 스트레스형)
                  </p>
                </div>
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
                Ultra Freedom 핵심 포인트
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
                      <span className="text-sm text-foreground">슬림 패치</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-foreground">부드러운 접착</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-foreground">관자놀이·목 뒤 최적화</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="hover-elevate">
                <CardContent className="p-8">
                  <div className="text-center mb-6">
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                      <Brain className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-2">Advantage</h3>
                    <p className="text-sm text-muted-foreground font-semibold">장점</p>
                  </div>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-foreground">관자놀이 집중 루틴</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-foreground">부드러운 온기</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-foreground">긴장 완화 체감</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="hover-elevate">
                <CardContent className="p-8">
                  <div className="text-center mb-6">
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                      <Moon className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-2">Benefit</h3>
                    <p className="text-sm text-muted-foreground font-semibold">혜택</p>
                  </div>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-foreground">야근 후 3분 루틴</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-foreground">머리 맑음</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-foreground">편안한 이완</span>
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
                    "침대에 누워도 머리가 맴돌아 잠을 이룰 수 없었어요..."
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
                    관자놀이 3분 + 호흡 1분 루틴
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
                    "3분 후 편안한 이완감, 마음이 차분해지고 숙면을 취했어요!"
                  </p>
                  <div className="h-1 bg-gradient-to-r from-primary to-primary/50 rounded" />
                </CardContent>
              </Card>
            </div>

            <Card className="mt-8 bg-background border-2 border-primary/20 hover-elevate">
              <CardContent className="p-8 text-center">
                <TrendingUp className="h-16 w-16 text-primary mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-foreground mb-2">사용자 만족도 4.7/5</h3>
                <p className="text-muted-foreground">356건의 실제 리뷰 • 두통·불면 완화 체감 사례 (내부 설문)</p>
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

            <div className="grid sm:grid-cols-3 gap-8">
              <Card className="hover-elevate border-2">
                <CardContent className="p-8 text-center">
                  <Shield className="h-20 w-20 text-primary mx-auto mb-4" />
                  <h3 className="font-bold text-foreground mb-2">비약물·비침습</h3>
                  <p className="text-sm text-muted-foreground">
                    슬림 패치로 일상·야간 모두 사용 가능
                  </p>
                </CardContent>
              </Card>

              <Card className="hover-elevate border-2">
                <CardContent className="p-8 text-center">
                  <Award className="h-20 w-20 text-primary mx-auto mb-4" />
                  <h3 className="font-bold text-foreground mb-2">ISO 시스템 인증</h3>
                  <p className="text-sm text-muted-foreground">
                    국제 표준 품질 관리 시스템
                  </p>
                </CardContent>
              </Card>

              <Card className="hover-elevate border-2">
                <CardContent className="p-8 text-center">
                  <Users className="h-20 w-20 text-primary mx-auto mb-4" />
                  <h3 className="font-bold text-foreground mb-2">사용 후기 클립</h3>
                  <p className="text-sm text-muted-foreground">
                    두통·불면 완화 체감 사례 다수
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
              <span className="text-sm font-semibold text-primary uppercase tracking-wide">#3분밸런스 루틴</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mt-4 mb-6">
                관자놀이 3분 + 호흡 1분
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                야근 후, 취침 전 몸과 마음의 균형을 되찾으세요
              </p>
            </div>

            <Card className="bg-background border-2 border-primary/20 mb-8">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-foreground mb-6">번들 혜택</h3>
                <ul className="space-y-3 mb-8 text-left max-w-md mx-auto">
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                    <span className="text-foreground">야간 루틴 번들 <strong className="text-primary">10% 할인</strong></span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                    <span className="text-foreground">수면 체크리스트 PDF 제공 + 무료배송</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                    <span className="text-foreground"><strong className="text-primary">14일</strong> 환불 보장</span>
                  </li>
                </ul>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button asChild size="lg" className="text-lg shadow-lg" data-testid="button-stress-cta">
                    <Link href="/sample">
                      오늘 밤, 3분의 평온을
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                  <Button asChild variant="outline" size="lg" className="text-lg" data-testid="button-stress-quiz-2">
                    <Link href="/quiz">먼저 통증 진단하기</Link>
                  </Button>
                </div>

                <p className="text-sm text-muted-foreground mt-6">
                  비약물·비침습 제품이며 개인별 체감은 다를 수 있습니다.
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

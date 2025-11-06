import { Helmet } from "react-helmet";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Droplets, Hand, Clock, Sparkles, CheckCircle2, AlertCircle, ArrowRight } from "lucide-react";
import step1Image from "@assets/generated_images/Preparing_skin_area_cleaning_96a20cca.png";
import step2Image from "@assets/generated_images/Applying_patch_to_shoulder_f67ad91d.png";
import step3Image from "@assets/generated_images/Comfortable_wearing_experience_relaxed_095b705f.png";
import step4Image from "@assets/generated_images/Gentle_patch_removal_skincare_fb2bf8ba.png";

export default function HowToUse() {
  const pageUrl = `${window.location.origin}/how-to-use`;
  const pageTitle = "울트라무송 3분패치 사용법 | 올바른 부착 방법 가이드";
  const pageDescription = "울트라무송 3분패치를 효과적으로 사용하는 방법. 부착 부위 준비부터 제거까지 단계별 가이드를 확인하세요. 8-10시간 편안한 착용으로 최대 효과를 경험하세요.";

  return (
    <>
      <Helmet>
        <html lang="ko" />
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="keywords" content="울트라무송 사용법, 3분패치 붙이는 방법, 패치 부착법, 목어석 패치 사용, 통증 패치 사용법" />
        <link rel="canonical" href={pageUrl} />
        
        <meta property="og:type" content="article" />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:locale" content="ko_KR" />
        <meta property="og:site_name" content="울트라무송 3분패치" />
        
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
        
        <meta name="robots" content="index, follow" />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        
        {/* Hero Section */}
        <section className="relative pt-48 pb-32 bg-gradient-to-br from-primary/5 via-background to-background overflow-hidden">
          <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            <div className="text-center max-w-4xl mx-auto">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6">
                <Sparkles className="h-4 w-4" />
                올바른 사용법
              </span>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground mb-8 leading-tight">
                빠르고 간편한<br />
                <span className="text-primary">4단계 사용법</span>
              </h1>
              <p className="text-xl sm:text-2xl text-muted-foreground leading-relaxed mb-12">
                올바른 부착으로 3분 안에 효과를 경험하세요.<br />
                8-10시간 편안한 착용이 가능합니다.
              </p>
            </div>
          </div>
        </section>

        {/* Step-by-Step Guide */}
        <section className="py-24 bg-background">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="space-y-12">
              {/* Step 1 */}
              <Card className="border-2 border-primary/30 overflow-hidden hover-elevate transition-all duration-300" data-testid="step-prepare">
                <CardContent className="p-0">
                  <div className="grid md:grid-cols-12 gap-0">
                    <div className="md:col-span-3 bg-gradient-to-br from-primary to-primary/80 p-10 flex flex-col items-center justify-center text-center">
                      <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center mb-4">
                        <Droplets className="h-10 w-10 text-white" />
                      </div>
                      <div className="text-6xl font-bold text-white mb-2">01</div>
                      <p className="text-white/90 text-sm font-semibold uppercase tracking-wide">Step</p>
                    </div>
                    <div className="md:col-span-9 p-10">
                      <h3 className="text-3xl font-bold text-foreground mb-4">부착 부위 준비</h3>
                      <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                        패치를 부착할 부위를 깨끗하게 준비하여 최적의 밀착력을 확보하세요.
                      </p>
                      
                      <div className="mb-8 rounded-xl overflow-hidden">
                        <img 
                          src={step1Image} 
                          alt="부착 부위를 깨끗이 세척하는 모습" 
                          className="w-full h-64 object-cover"
                          data-testid="img-step1"
                        />
                      </div>

                      <ul className="space-y-4">
                        <li className="flex items-start gap-3" data-testid="step1-clean">
                          <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                          <div>
                            <p className="font-semibold text-foreground">부위를 깨끗이 세척</p>
                            <p className="text-sm text-muted-foreground">물과 비누로 부착 부위를 깨끗이 씻어주세요.</p>
                          </div>
                        </li>
                        <li className="flex items-start gap-3" data-testid="step1-dry">
                          <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                          <div>
                            <p className="font-semibold text-foreground">물기를 완전히 제거</p>
                            <p className="text-sm text-muted-foreground">깨끗한 수건으로 물기를 완전히 닦아주세요.</p>
                          </div>
                        </li>
                        <li className="flex items-start gap-3" data-testid="step1-check">
                          <AlertCircle className="h-6 w-6 text-amber-500 flex-shrink-0 mt-1" />
                          <div>
                            <p className="font-semibold text-foreground">로션/크림 확인</p>
                            <p className="text-sm text-muted-foreground">피부에 로션이나 크림이 남아있지 않도록 확인하세요.</p>
                          </div>
                        </li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Step 2 */}
              <Card className="border-2 border-primary/30 overflow-hidden hover-elevate transition-all duration-300" data-testid="step-apply">
                <CardContent className="p-0">
                  <div className="grid md:grid-cols-12 gap-0">
                    <div className="md:col-span-3 bg-gradient-to-br from-primary to-primary/80 p-10 flex flex-col items-center justify-center text-center">
                      <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center mb-4">
                        <Hand className="h-10 w-10 text-white" />
                      </div>
                      <div className="text-6xl font-bold text-white mb-2">02</div>
                      <p className="text-white/90 text-sm font-semibold uppercase tracking-wide">Step</p>
                    </div>
                    <div className="md:col-span-9 p-10">
                      <h3 className="text-3xl font-bold text-foreground mb-4">패치 부착</h3>
                      <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                        보호 필름을 제거하고 원하는 부위에 정확하게 부착하세요.
                      </p>
                      
                      <div className="mb-8 rounded-xl overflow-hidden">
                        <img 
                          src={step2Image} 
                          alt="패치를 어깨에 부착하는 모습" 
                          className="w-full h-64 object-cover"
                          data-testid="img-step2"
                        />
                      </div>

                      <ul className="space-y-4">
                        <li className="flex items-start gap-3" data-testid="step2-remove">
                          <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                          <div>
                            <p className="font-semibold text-foreground">보호 필름 제거</p>
                            <p className="text-sm text-muted-foreground">패치 뒷면의 보호 필름을 천천히 벗겨주세요.</p>
                          </div>
                        </li>
                        <li className="flex items-start gap-3" data-testid="step2-position">
                          <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                          <div>
                            <p className="font-semibold text-foreground">정확한 위치에 부착</p>
                            <p className="text-sm text-muted-foreground">통증이나 불편함을 느끼는 부위에 패치를 위치시키세요.</p>
                          </div>
                        </li>
                        <li className="flex items-start gap-3" data-testid="step2-press">
                          <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                          <div>
                            <p className="font-semibold text-foreground">손으로 가볍게 눌러 밀착</p>
                            <p className="text-sm text-muted-foreground">손바닥으로 10-15초간 가볍게 눌러 피부에 잘 밀착시켜주세요.</p>
                          </div>
                        </li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Step 3 */}
              <Card className="border-2 border-primary/30 overflow-hidden hover-elevate transition-all duration-300" data-testid="step-experience">
                <CardContent className="p-0">
                  <div className="grid md:grid-cols-12 gap-0">
                    <div className="md:col-span-3 bg-gradient-to-br from-primary to-primary/80 p-10 flex flex-col items-center justify-center text-center">
                      <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center mb-4">
                        <Clock className="h-10 w-10 text-white" />
                      </div>
                      <div className="text-6xl font-bold text-white mb-2">03</div>
                      <p className="text-white/90 text-sm font-semibold uppercase tracking-wide">Step</p>
                    </div>
                    <div className="md:col-span-9 p-10">
                      <h3 className="text-3xl font-bold text-foreground mb-4">사용 경험</h3>
                      <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                        패치를 부착하면 3분 이내에 편안함을 느낄 수 있습니다.
                      </p>
                      
                      <div className="mb-8 rounded-xl overflow-hidden">
                        <img 
                          src={step3Image} 
                          alt="패치를 부착하고 편안해하는 모습" 
                          className="w-full h-64 object-cover"
                          data-testid="img-step3"
                        />
                      </div>

                      <ul className="space-y-4">
                        <li className="flex items-start gap-3" data-testid="step3-feeling">
                          <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                          <div>
                            <p className="font-semibold text-foreground">3분 내 편안함 체감</p>
                            <p className="text-sm text-muted-foreground">부착 후 3분 이내에 따뜻한 감각과 이완감을 경험할 수 있습니다.</p>
                          </div>
                        </li>
                        <li className="flex items-start gap-3" data-testid="step3-duration">
                          <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                          <div>
                            <p className="font-semibold text-foreground">8-10시간 착용 가능</p>
                            <p className="text-sm text-muted-foreground">일상생활 중에도 안정적으로 착용이 가능합니다.</p>
                          </div>
                        </li>
                        <li className="flex items-start gap-3" data-testid="step3-activity">
                          <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                          <div>
                            <p className="font-semibold text-foreground">일상 활동 자유롭게</p>
                            <p className="text-sm text-muted-foreground">패치 착용 상태에서도 정상적인 활동이 가능합니다.</p>
                          </div>
                        </li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Step 4 */}
              <Card className="border-2 border-primary/30 overflow-hidden hover-elevate transition-all duration-300" data-testid="step-remove">
                <CardContent className="p-0">
                  <div className="grid md:grid-cols-12 gap-0">
                    <div className="md:col-span-3 bg-gradient-to-br from-primary to-primary/80 p-10 flex flex-col items-center justify-center text-center">
                      <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center mb-4">
                        <Sparkles className="h-10 w-10 text-white" />
                      </div>
                      <div className="text-6xl font-bold text-white mb-2">04</div>
                      <p className="text-white/90 text-sm font-semibold uppercase tracking-wide">Step</p>
                    </div>
                    <div className="md:col-span-9 p-10">
                      <h3 className="text-3xl font-bold text-foreground mb-4">제거 및 관리</h3>
                      <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                        패치를 부드럽게 제거하고 피부를 깨끗하게 관리하세요.
                      </p>
                      
                      <div className="mb-8 rounded-xl overflow-hidden">
                        <img 
                          src={step4Image} 
                          alt="패치를 부드럽게 제거하고 피부 관리하는 모습" 
                          className="w-full h-64 object-cover"
                          data-testid="img-step4"
                        />
                      </div>

                      <ul className="space-y-4">
                        <li className="flex items-start gap-3" data-testid="step4-gentle">
                          <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                          <div>
                            <p className="font-semibold text-foreground">부드럽게 제거</p>
                            <p className="text-sm text-muted-foreground">패치를 천천히, 부드럽게 떼어내세요.</p>
                          </div>
                        </li>
                        <li className="flex items-start gap-3" data-testid="step4-clean">
                          <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                          <div>
                            <p className="font-semibold text-foreground">피부 세척</p>
                            <p className="text-sm text-muted-foreground">피부에 남은 접착제는 따뜻한 물과 비누로 깨끗이 세척하세요.</p>
                          </div>
                        </li>
                        <li className="flex items-start gap-3" data-testid="step4-care">
                          <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                          <div>
                            <p className="font-semibold text-foreground">피부 보습</p>
                            <p className="text-sm text-muted-foreground">필요시 보습 로션을 발라 피부를 관리하세요.</p>
                          </div>
                        </li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Tips Section */}
        <section className="py-24 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="text-sm font-semibold text-primary uppercase tracking-wide">Pro Tips</span>
              <h2 className="text-4xl sm:text-5xl font-bold text-foreground mt-4 mb-6">
                더 나은 효과를 위한 팁
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <Card className="hover-elevate transition-all duration-300 border-2 hover:border-primary/30" data-testid="tip-timing">
                <CardContent className="p-8">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center mb-6">
                    <Clock className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">최적 사용 시간</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    아침에 부착하여 하루 종일 편안함을 유지하거나, 취침 전 부착하여 숙면을 취하세요.
                  </p>
                </CardContent>
              </Card>

              <Card className="hover-elevate transition-all duration-300 border-2 hover:border-primary/30" data-testid="tip-location">
                <CardContent className="p-8">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center mb-6">
                    <Hand className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">정확한 부위 선택</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    통증이나 불편함이 가장 심한 부위 중심에 부착하면 더욱 효과적입니다.
                  </p>
                </CardContent>
              </Card>

              <Card className="hover-elevate transition-all duration-300 border-2 hover:border-primary/30" data-testid="tip-replacement">
                <CardContent className="p-8">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center mb-6">
                    <Sparkles className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">정기적 교체</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    최대 효과를 위해 8-10시간 후 새로운 패치로 교체해주세요.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-gradient-to-br from-primary/10 via-background to-background">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">
              지금 바로 시작하세요
            </h2>
            <p className="text-xl text-muted-foreground mb-10 leading-relaxed">
              올바른 사용법으로 3분 안에 차이를 경험하세요.<br />
              무료 샘플을 신청하고 직접 확인해보세요.
            </p>
            <Link href="/sample">
              <Button size="lg" className="text-lg px-10 py-6 h-auto" data-testid="button-sample-request">
                무료 샘플 신청하기
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}

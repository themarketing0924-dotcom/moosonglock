import { Helmet } from "react-helmet";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Droplets, Hand, Clock, Sparkles, CheckCircle2, AlertCircle, ArrowRight, AlertTriangle, Info, MapPin, Shield, Baby, Calendar } from "lucide-react";
import step1Image from "@assets/generated_images/Preparing_skin_area_cleaning_96a20cca.png";
import step2Image from "@assets/generated_images/Applying_patch_to_shoulder_f67ad91d.png";
import step3Image from "@assets/generated_images/Comfortable_wearing_experience_relaxed_095b705f.png";
import step4Image from "@assets/generated_images/Gentle_patch_removal_skincare_fb2bf8ba.png";
import bodyDiagram from "@assets/generated_images/Body_diagram_patch_positions_eb3e1f0c.png";

export default function HowToUse() {
  const pageUrl = `${window.location.origin}/how-to-use`;
  const pageTitle = "MOOSONGROCK 3MIN PATCH 사용법 | 올바른 부착 방법 가이드";
  const pageDescription = "MOOSONGROCK 3MIN PATCH를 효과적으로 사용하는 방법. 부착 부위 준비부터 제거까지 단계별 가이드를 확인하세요. 8-10시간 편안한 착용으로 최대 효과를 경험하세요.";

  return (
    <>
      <Helmet>
        <html lang="ko" />
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="keywords" content="MOOSONGROCK 사용법, 3분패치 붙이는 방법, 패치 부착법, 무송석 패치 사용, 통증 패치 사용법" />
        <link rel="canonical" href={pageUrl} />
        
        <meta property="og:type" content="article" />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:locale" content="ko_KR" />
        <meta property="og:site_name" content="MOOSONGROCK 3MIN PATCH" />
        
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
        
        <meta name="robots" content="index, follow" />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        
        {/* Hero Section */}
        <section className="relative pt-32 pb-16 bg-gradient-to-br from-primary/5 via-background to-background overflow-hidden">
          <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            <div className="text-center max-w-4xl mx-auto">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6">
                <Info className="h-4 w-4" />
                패치 사용 설명서
              </span>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground mb-8 leading-tight">
                올바른 사용법,<br />
                <span className="text-primary">3분 안에 체감하는 차이</span>
              </h1>
              <p className="text-xl sm:text-2xl text-muted-foreground leading-relaxed">
                안전하고<br className="sm:hidden" /> 효과적인<br className="sm:hidden" /> 사용 가이드
              </p>
            </div>
          </div>
        </section>

        {/* 주의사항/경고 섹션 */}
        <section className="py-16 bg-destructive/10 border-y-4 border-destructive/30">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-start gap-4 mb-8">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 rounded-full bg-destructive/20 flex items-center justify-center">
                  <AlertTriangle className="h-8 w-8 text-destructive" />
                </div>
              </div>
              <div>
                <h2 className="text-3xl font-bold text-destructive mb-2" data-testid="heading-warnings">
                  사용 전<br />
                  <span className="text-2xl">반드시 확인하세요</span>
                </h2>
                <p className="text-base text-destructive/80 font-medium">안전한 사용을 위한<br className="sm:hidden" /> 필수 주의사항</p>
              </div>
            </div>

            <Card className="border-2 border-destructive/30 bg-card">
              <CardContent className="p-8">
                <div className="space-y-6">
                  <div className="flex items-start gap-3" data-testid="warning-skin">
                    <AlertCircle className="h-5 w-5 text-destructive flex-shrink-0 mt-1" />
                    <p className="text-foreground leading-relaxed">
                      MOOSONGROCK 패치는 <strong>건조하고, 청결하고, 상처가 없는 피부</strong>에 부착하세요.
                    </p>
                  </div>
                  
                  <div className="flex items-start gap-3" data-testid="warning-discomfort">
                    <AlertCircle className="h-5 w-5 text-destructive flex-shrink-0 mt-1" />
                    <p className="text-foreground leading-relaxed">
                      사용 시 불편함을 느끼거나 피부 이상 증상이 있는 경우 <strong>즉시 제거</strong>하세요.
                    </p>
                  </div>
                  
                  <div className="flex items-start gap-3" data-testid="warning-reuse">
                    <AlertCircle className="h-5 w-5 text-destructive flex-shrink-0 mt-1" />
                    <p className="text-foreground leading-relaxed">
                      피부에서 떼어낸 패치는 <strong>재사용하지 마세요</strong>.
                    </p>
                  </div>
                  
                  <div className="flex items-start gap-3" data-testid="warning-purpose">
                    <AlertCircle className="h-5 w-5 text-destructive flex-shrink-0 mt-1" />
                    <p className="text-foreground leading-relaxed">
                      본 제품은 <strong>피부 부착용으로만</strong> 사용하세요. 의료기기가 아닙니다.
                    </p>
                  </div>
                  
                  <div className="flex items-start gap-3" data-testid="warning-consultation">
                    <AlertCircle className="h-5 w-5 text-destructive flex-shrink-0 mt-1" />
                    <p className="text-foreground leading-relaxed">
                      건강상의 우려나 걱정이 있으신 분들은 <strong>사용 전 의사와 상의</strong>하시기 바랍니다.
                    </p>
                  </div>
                  
                  <div className="flex items-start gap-3" data-testid="warning-pregnancy">
                    <Baby className="h-5 w-5 text-destructive flex-shrink-0 mt-1" />
                    <p className="text-foreground leading-relaxed">
                      <strong>임신 또는 수유 중인 경우 사용하지 마세요.</strong>
                    </p>
                  </div>
                  
                  <div className="flex items-start gap-3" data-testid="warning-age">
                    <Calendar className="h-5 w-5 text-destructive flex-shrink-0 mt-1" />
                    <p className="text-foreground leading-relaxed">
                      <strong>19세 이상의 성인</strong>부터 사용 가능한 제품입니다.
                    </p>
                  </div>
                  
                  <div className="flex items-start gap-3" data-testid="warning-storage">
                    <Shield className="h-5 w-5 text-destructive flex-shrink-0 mt-1" />
                    <p className="text-foreground leading-relaxed">
                      <strong>직사광선을 피해 서늘한 곳</strong>에 상온 보관하세요. 어린이의 손이 닿지 않는 곳에 보관하십시오.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* 기본 사용 방법 */}
        <section className="py-16 bg-muted/30">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-foreground mb-4" data-testid="heading-basic-usage">
                누구나<br className="sm:hidden" /> 쉽게 따라하는<br />
                패치 사용법
              </h2>
              <p className="text-lg text-muted-foreground">
                효과적이고<br className="sm:hidden" /> 안전한<br className="sm:hidden" /> 4가지 기본 지침
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <Card className="hover-elevate" data-testid="basic-apply">
                <CardContent className="p-8">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                      <Hand className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-foreground mb-2">부착 방법</h3>
                      <p className="text-muted-foreground leading-relaxed">
                        패치 뒷면의 보호 필름을 제거한 후, 권장 위치에 부착하세요.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover-elevate" data-testid="basic-duration">
                <CardContent className="p-8">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                      <Clock className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-foreground mb-2">사용 시간</h3>
                      <p className="text-muted-foreground leading-relaxed">
                        패치는 최대 8-10시간 동안 사용할 수 있습니다.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover-elevate" data-testid="basic-removal">
                <CardContent className="p-8">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                      <AlertCircle className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-foreground mb-2">제거 및 폐기</h3>
                      <p className="text-muted-foreground leading-relaxed">
                        패치는 부착 후 8-10시간이 경과하기 전에 제거해야 하며 재사용할 수 없습니다.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover-elevate" data-testid="basic-hydration">
                <CardContent className="p-8">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                      <Droplets className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-foreground mb-2">수분 섭취</h3>
                      <p className="text-muted-foreground leading-relaxed">
                        본 제품을 사용하는 동안 충분한 수분을 섭취하세요.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* 제품별 패치 사이즈 */}
        <section className="py-16 bg-background border-t">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-foreground mb-4" data-testid="heading-patch-sizes">
                내 통증엔<br className="sm:hidden" /> 어떤 크기?<br />
                부위별 최적 사이즈
              </h2>
              <p className="text-lg text-muted-foreground">
                목부터 발끝까지,<br className="sm:hidden" /> 정확한<br className="sm:hidden" /> 선택 가이드
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <Card className="hover-elevate" data-testid="size-ultra-fit">
                <CardContent className="p-8">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h3 className="text-xl font-bold text-foreground mb-1">Ultra Fit</h3>
                      <p className="text-sm text-muted-foreground">목·어깨 전용 (12매입)</p>
                    </div>
                    <div className="flex items-center justify-center w-20 h-14 bg-primary/10 rounded-2xl border-2 border-primary/30">
                      <div className="text-center">
                        <div className="text-xs font-semibold text-primary">59×42</div>
                        <div className="text-xs text-muted-foreground">mm</div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-24 h-16 bg-gradient-to-br from-amber-100 to-amber-50 rounded-2xl border-2 border-amber-200 shadow-sm flex items-center justify-center">
                      <span className="text-xs text-muted-foreground">둥근 사각형</span>
                    </div>
                    <p className="text-sm text-muted-foreground flex-1">넓은 면적 커버, 목·어깨 부위에 최적화</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover-elevate" data-testid="size-ultra-power">
                <CardContent className="p-8">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h3 className="text-xl font-bold text-foreground mb-1">Ultra Power</h3>
                      <p className="text-sm text-muted-foreground">허리·무릎 전용 (10매입)</p>
                    </div>
                    <div className="flex items-center justify-center w-20 h-14 bg-primary/10 rounded-2xl border-2 border-primary/30">
                      <div className="text-center">
                        <div className="text-xs font-semibold text-primary">85×50</div>
                        <div className="text-xs text-muted-foreground">mm</div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-28 h-20 bg-gradient-to-br from-amber-100 to-amber-50 rounded-2xl border-2 border-amber-200 shadow-sm flex items-center justify-center">
                      <span className="text-xs text-muted-foreground">큰 사각형</span>
                    </div>
                    <p className="text-sm text-muted-foreground flex-1">가장 넓은 면적, 허리·무릎 등 큰 관절에 최적</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover-elevate" data-testid="size-ultra-boost">
                <CardContent className="p-8">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h3 className="text-xl font-bold text-foreground mb-1">Ultra Boost</h3>
                      <p className="text-sm text-muted-foreground">근육 피로 전용 (12매입)</p>
                    </div>
                    <div className="flex items-center justify-center w-20 h-14 bg-primary/10 rounded-2xl border-2 border-primary/30">
                      <div className="text-center">
                        <div className="text-xs font-semibold text-primary">72×38</div>
                        <div className="text-xs text-muted-foreground">mm</div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-24 h-14 bg-gradient-to-br from-amber-100 to-amber-50 rounded-2xl border-2 border-amber-200 shadow-sm flex items-center justify-center">
                      <span className="text-xs text-muted-foreground">긴 타원형</span>
                    </div>
                    <p className="text-sm text-muted-foreground flex-1">근육 라인 따라 부착, 활동직 근육통에 적합</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover-elevate" data-testid="size-ultra-freedom">
                <CardContent className="p-8">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h3 className="text-xl font-bold text-foreground mb-1">Ultra Freedom</h3>
                      <p className="text-sm text-muted-foreground">두통·스트레스 전용 (36매입)</p>
                    </div>
                    <div className="flex items-center justify-center w-20 h-14 bg-primary/10 rounded-2xl border-2 border-primary/30">
                      <div className="text-center">
                        <div className="text-xs font-semibold text-primary">Ø 28</div>
                        <div className="text-xs text-muted-foreground">mm</div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-amber-100 to-amber-50 rounded-full border-2 border-amber-200 shadow-sm flex items-center justify-center">
                      <span className="text-xs text-muted-foreground">원형</span>
                    </div>
                    <p className="text-sm text-muted-foreground flex-1">소형 원형, 관자놀이 등 좁은 부위 집중 케어</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* 추천 부착 위치 */}
        <section className="py-16 bg-muted/30">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-foreground mb-4" data-testid="heading-positions">
                통증 부위별<br />
                정확한 부착 위치 8곳
              </h2>
              <p className="text-lg text-muted-foreground">
                혈자리와<br className="sm:hidden" /> 통증 중심점을<br className="sm:hidden" /> 찾는 법
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12">
              <div className="flex justify-center items-center">
                <Card className="overflow-hidden w-full max-w-md">
                  <CardContent className="p-8">
                    <img 
                      src={bodyDiagram} 
                      alt="인체 부착 위치 다이어그램" 
                      className="w-full h-auto"
                      data-testid="img-body-diagram"
                    />
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-3">
                <Card className="hover-elevate" data-testid="position-neck-back">
                  <CardContent className="p-5">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                        <span className="text-sm font-bold text-primary">1</span>
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-foreground mb-1">목 뒤 (경추부)</h3>
                        <p className="text-xs text-muted-foreground">거북목, 목 결림, 뒷목 당김, 긴장성 두통</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="hover-elevate" data-testid="position-shoulder">
                  <CardContent className="p-5">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                        <span className="text-sm font-bold text-primary">2</span>
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-foreground mb-1">어깨 (견갑부)</h3>
                        <p className="text-xs text-muted-foreground">오십견, 회전근개 통증, 승모근 뭉침</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="hover-elevate" data-testid="position-lower-back">
                  <CardContent className="p-5">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                        <span className="text-sm font-bold text-primary">3</span>
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-foreground mb-1">허리 (요추부)</h3>
                        <p className="text-xs text-muted-foreground">요통, 허리 디스크, 만성 요통, 좌골신경통</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="hover-elevate" data-testid="position-knee">
                  <CardContent className="p-5">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                        <span className="text-sm font-bold text-primary">4</span>
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-foreground mb-1">무릎 (슬관절)</h3>
                        <p className="text-xs text-muted-foreground">퇴행성 관절염, 슬개골 통증, 무릎 붓기</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="hover-elevate" data-testid="position-temple">
                  <CardContent className="p-5">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                        <span className="text-sm font-bold text-primary">5</span>
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-foreground mb-1">관자놀이 (측두부)</h3>
                        <p className="text-xs text-muted-foreground">편두통, 긴장성 두통, 스트레스성 통증</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="hover-elevate" data-testid="position-wrist-ankle">
                  <CardContent className="p-5">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                        <span className="text-sm font-bold text-primary">6</span>
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-foreground mb-1">손목 / 발목</h3>
                        <p className="text-xs text-muted-foreground">손목터널증후군, 염좌, 관절 통증, 부종</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="hover-elevate" data-testid="position-elbow">
                  <CardContent className="p-5">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                        <span className="text-sm font-bold text-primary">7</span>
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-foreground mb-1">팔꿈치</h3>
                        <p className="text-xs text-muted-foreground">테니스 엘보, 골프 엘보, 관절 통증</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="hover-elevate" data-testid="position-calf">
                  <CardContent className="p-5">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                        <span className="text-sm font-bold text-primary">8</span>
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-foreground mb-1">종아리 / 발바닥</h3>
                        <p className="text-xs text-muted-foreground">종아리 경련, 근육 피로, 족저근막염</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <div className="mt-4 p-4 bg-primary/10 rounded-lg border-2 border-primary/20">
                  <div className="flex items-start gap-2 mb-2">
                    <Info className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                    <p className="text-xs font-semibold text-foreground">혈자리 & 통증 부위 부착 가이드</p>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed ml-6">
                    패치는 아픈 부위의 중심점에 부착하거나, 주요 혈자리(경혈)에 부착하면 더욱 효과적입니다. 통증이 가장 심한 곳을 찾아 그 중심에 부착하세요. 패치는 표시된 부위 외에도 필요시 모든 신체 부위에 사용 가능합니다.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 상세 사용 단계 */}
        <section className="py-16 bg-muted/30">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-foreground mb-4" data-testid="heading-detailed-steps">
                준비부터<br className="sm:hidden" /> 제거까지<br />
                4단계 완벽 가이드
              </h2>
              <p className="text-lg text-muted-foreground">
                사진과<br className="sm:hidden" /> 함께 보는<br className="sm:hidden" /> 상세 설명서
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Step 1 */}
              <Card className="hover-elevate" data-testid="step-prepare">
                <CardContent className="p-8">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="flex-shrink-0">
                      <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center">
                        <span className="text-2xl font-bold text-white">1</span>
                      </div>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-foreground mb-2">
                        부위<br className="sm:hidden" /> 준비
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        깨끗하고<br className="sm:hidden" /> 건조한<br className="sm:hidden" /> 피부 만들기
                      </p>
                    </div>
                  </div>
                  
                  <div className="mb-6 rounded-lg overflow-hidden">
                    <img 
                      src={step1Image} 
                      alt="부착 부위 준비" 
                      className="w-full h-48 object-cover"
                      data-testid="img-step1"
                    />
                  </div>

                  <ul className="space-y-3">
                    <li className="flex items-start gap-2" data-testid="step1-clean">
                      <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-foreground">깨끗이 세척 후 완전히 건조</span>
                    </li>
                    <li className="flex items-start gap-2" data-testid="step1-check">
                      <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-foreground">로션/크림 잔여물 제거</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              {/* Step 2 */}
              <Card className="hover-elevate" data-testid="step-apply">
                <CardContent className="p-8">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="flex-shrink-0">
                      <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center">
                        <span className="text-2xl font-bold text-white">2</span>
                      </div>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-foreground mb-2">
                        패치<br className="sm:hidden" /> 부착
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        정확한<br className="sm:hidden" /> 위치에<br className="sm:hidden" /> 완벽 밀착
                      </p>
                    </div>
                  </div>
                  
                  <div className="mb-6 rounded-lg overflow-hidden">
                    <img 
                      src={step2Image} 
                      alt="패치 부착" 
                      className="w-full h-48 object-cover"
                      data-testid="img-step2"
                    />
                  </div>

                  <ul className="space-y-3">
                    <li className="flex items-start gap-2" data-testid="step2-remove">
                      <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-foreground">보호 필름 제거</span>
                    </li>
                    <li className="flex items-start gap-2" data-testid="step2-press">
                      <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-foreground">10-15초간 가볍게 눌러 밀착</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              {/* Step 3 */}
              <Card className="hover-elevate" data-testid="step-experience">
                <CardContent className="p-8">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="flex-shrink-0">
                      <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center">
                        <span className="text-2xl font-bold text-white">3</span>
                      </div>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-foreground mb-2">
                        효과<br className="sm:hidden" /> 체험
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        3분 안에<br className="sm:hidden" /> 시작되는<br className="sm:hidden" /> 변화
                      </p>
                    </div>
                  </div>
                  
                  <div className="mb-6 rounded-lg overflow-hidden">
                    <img 
                      src={step3Image} 
                      alt="효과 체험" 
                      className="w-full h-48 object-cover"
                      data-testid="img-step3"
                    />
                  </div>

                  <ul className="space-y-3">
                    <li className="flex items-start gap-2" data-testid="step3-feeling">
                      <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-foreground">3분 내 따뜻한 감각 시작</span>
                    </li>
                    <li className="flex items-start gap-2" data-testid="step3-duration">
                      <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-foreground">8-10시간 편안한 착용</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              {/* Step 4 */}
              <Card className="hover-elevate" data-testid="step-remove">
                <CardContent className="p-8">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="flex-shrink-0">
                      <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center">
                        <span className="text-2xl font-bold text-white">4</span>
                      </div>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-foreground mb-2">
                        제거<br className="sm:hidden" /> 관리
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        부드럽게<br className="sm:hidden" /> 떼고<br className="sm:hidden" /> 피부 케어
                      </p>
                    </div>
                  </div>
                  
                  <div className="mb-6 rounded-lg overflow-hidden">
                    <img 
                      src={step4Image} 
                      alt="제거 및 관리" 
                      className="w-full h-48 object-cover"
                      data-testid="img-step4"
                    />
                  </div>

                  <ul className="space-y-3">
                    <li className="flex items-start gap-2" data-testid="step4-gentle">
                      <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-foreground">천천히 부드럽게 제거</span>
                    </li>
                    <li className="flex items-start gap-2" data-testid="step4-clean">
                      <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-foreground">따뜻한 물로 피부 세척</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* 추가 정보 */}
        <section className="py-16 bg-background border-t">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <Card className="border-2 border-primary/20 bg-muted/50">
              <CardContent className="p-8">
                <div className="flex items-start gap-4 mb-6">
                  <Info className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-4">참고사항</h3>
                    <ul className="space-y-3 text-muted-foreground">
                      <li className="flex items-start gap-2" data-testid="note-time">
                        <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-sm">아침에 부착하여 하루 종일 편안함을 유지하거나, 취침 전 부착하여 숙면을 취하세요.</span>
                      </li>
                      <li className="flex items-start gap-2" data-testid="note-effectiveness">
                        <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-sm">통증이나 불편함이 가장 심한 부위 중심에 부착하면 더욱 효과적입니다.</span>
                      </li>
                      <li className="flex items-start gap-2" data-testid="note-replacement">
                        <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-sm">최대 효과를 위해 8-10시간 후 새로운 패치로 교체해주세요.</span>
                      </li>
                      <li className="flex items-start gap-2" data-testid="note-hydration">
                        <Droplets className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-sm">사용 중 충분한 수분을 섭취하시면 더욱 좋습니다.</span>
                      </li>
                    </ul>
                  </div>
                </div>
                
                <div className="mt-6 pt-6 border-t border-border">
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    * MOOSONGROCK 패치는 피부부착형 제품으로, 의료기기 또는 의료제품이 아니며, 식품 또는 화장품 관련법의 규제 대상에 해당되지 않습니다. 본 제품과 관련된 자료와 정보들은 일반적인 설명의 성격을 가질 뿐입니다. MOOSONGROCK 패치는 질병이나 의학적 상태를 진단, 치료, 완치 또는 예방하기 위한 것이 아니므로, 건강상의 우려나 걱정이 있으신 분들은 사용 전 의사와 먼저 상의하시기 바랍니다.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-br from-primary/10 via-background to-background">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              지금,<br className="sm:hidden" /> 무료 샘플로<br />
              3분의 차이를 경험하세요
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              신청하고<br className="sm:hidden" /> 직접<br className="sm:hidden" /> 확인해보세요
            </p>
            <Link href="/sample">
              <Button size="lg" data-testid="button-sample-request">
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

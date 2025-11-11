import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Link } from "wouter";
import {
  Award,
  Shield,
  Zap,
  Clock,
  CheckCircle2,
  ChevronRight,
  Thermometer,
  Wind,
  Activity
} from "lucide-react";

// Import generated images
import usageStep1 from "@assets/generated_images/Usage_step_1_preparation_7771d20c.png";
import usageStep2 from "@assets/generated_images/Usage_step_2_peel_film_c800460c.png";
import usageStep3 from "@assets/generated_images/Usage_step_3_apply_patch_7df38940.png";
import usageStep4 from "@assets/generated_images/Usage_step_4_instant_relief_c098d56f.png";
import usageStep5 from "@assets/generated_images/Usage_step_5_all-day_wear_84a5300b.png";
import certificationShowcase from "@assets/generated_images/Certification_showcase_display_b7d7fbea.png";
import farInfraredViz from "@assets/generated_images/Far-infrared_wavelength_visualization_3e9a1578.png";
import beforeAfter from "@assets/generated_images/Natural_neck_wellness_comparison_44e19e91.png";
import bodyZones from "@assets/generated_images/Body_application_zones_diagram_13a13634.png";
import clinicalChart from "@assets/generated_images/Clinical_test_results_chart_c6288ba2.png";
import heroImage from "@assets/generated_images/Hero_lifestyle_comfort_scene_67a9e780.png";
import productPackage from "@assets/IMG_0352_1762786098999.png";

export default function LandingTest() {
  const [selectedStep, setSelectedStep] = useState(0);

  const usageSteps = [
    {
      step: 1,
      title: "부착 부위 준비",
      description: "패치를 부착할 부위를 깨끗이 세척하고 물기를 완전히 제거합니다. 피부에 로션이나 크림이 남아있지 않도록 확인하세요.",
      image: usageStep1
    },
    {
      step: 2,
      title: "보호 필름 제거",
      description: "패치 뒷면의 보호 필름을 천천히 벗겨냅니다.",
      image: usageStep2
    },
    {
      step: 3,
      title: "패치 부착",
      description: "원하는 부위에 패치를 부착합니다. 손으로 가볍게 눌러 피부에 잘 밀착되도록 합니다.",
      image: usageStep3
    },
    {
      step: 4,
      title: "3분 체감",
      description: "패치를 부착하면 3분 이내에 따뜻한 감각과 편안함을 경험할 수 있습니다.",
      image: usageStep4
    },
    {
      step: 5,
      title: "8-10시간 착용",
      description: "하루 8~10시간 동안 편리하게 사용할 수 있습니다. 활동 중에도 안정적으로 착용이 가능합니다.",
      image: usageStep5
    }
  ];

  const certifications = [
    { name: "미세플라스틱 시험성적서", result: "불검출" },
    { name: "원적외선 방사율", result: "0.93 (93%)" },
    { name: "음이온 측정", result: "인증" },
    { name: "항균 시험", result: "인증" },
    { name: "피부저자극 시험", result: "통과" },
    { name: "6대 환경유해물질", result: "안전" },
    { name: "벤처기업", result: "인증" }
  ];

  const features = [
    {
      icon: Zap,
      title: "3분 내 즉각 체감",
      description: "부착 후 3분 이내에 따뜻한 감각과 편안함을 경험"
    },
    {
      icon: Thermometer,
      title: "원적외선 93% 방사율",
      description: "8~14μm 파장의 원적외선으로 깊은 온열감 제공"
    },
    {
      icon: Wind,
      title: "음이온 방출",
      description: "자연적으로 음이온을 방출하여 상쾌함과 편안함 제공"
    },
    {
      icon: Clock,
      title: "8-10시간 지속",
      description: "하루 종일 편안하게 착용 가능"
    },
    {
      icon: Shield,
      title: "비침습적 안전성",
      description: "화학 성분 없이 천연 광물 에너지 활용"
    },
    {
      icon: Activity,
      title: "다양한 부위 사용",
      description: "어깨, 허리, 무릎, 손목 등 전신 적용 가능"
    }
  ];

  const faqs = [
    {
      question: "목어석 패치는 어떤 원리로 작동하나요?",
      answer: "목어석 패치는 천연 광물에서 방출되는 원적외선(93% 방사율)과 음이온을 활용하여 편안함과 안정감을 느낄 수 있도록 설계되었습니다. 원적외선은 자연스럽게 방출되는 열 에너지가 피부에 전달되어 온열감을 제공하며, 음이온은 일상생활에서 상쾌함과 편안함을 느끼는 데 도움을 줍니다."
    },
    {
      question: "3분 만에 어떤 변화를 느낄 수 있나요?",
      answer: "목어석 패치는 부착 후 3분 이내에 ① 따뜻한 느낌: 피부에 전달되는 원적외선으로 온열감 경험 ② 편안한 사용감: 긴장된 부위가 부드럽게 느껴지는 편안함 제공 ③ 상쾌한 기분: 몸과 마음이 가벼워지는 상쾌함을 느낄 수 있습니다."
    },
    {
      question: "화학 성분이나 부작용이 있나요?",
      answer: "목어석 패치는 화학 성분이나 약물을 포함하지 않는 비침습적 방식으로 설계되었습니다. 부드러운 소재로 제작되어 다양한 피부 타입에서도 일반적으로 편안하게 사용할 수 있으며, 피부저자극 시험을 통과했습니다."
    },
    {
      question: "하루에 얼마나 오래 사용할 수 있나요?",
      answer: "목어석 패치는 하루 8~10시간 동안 편안하게 착용할 수 있도록 설계되었습니다. 활동 중에도 안정적으로 착용이 가능하며, 필요에 따라 연속적으로 사용할 수 있습니다."
    },
    {
      question: "어떤 부위에 사용할 수 있나요?",
      answer: "목어석 패치는 다양한 신체 부위에 사용하기 적합합니다. 어깨, 허리, 무릎, 팔꿈치, 손목 등 여러 부위에 부착하여 편안한 사용감을 제공합니다. 장시간 앉아 있거나 특정 자세를 유지한 후 느껴지는 불편함을 줄이는 데 도움을 줄 수 있습니다."
    },
    {
      question: "운동 후에도 사용할 수 있나요?",
      answer: "네, 목어석 패치는 운동 후에도 사용하기 적합합니다. 운동 후 느껴지는 긴장감과 불편함을 줄이고, 편안함을 제공하는 데 도움을 줄 수 있습니다."
    },
    {
      question: "임산부도 사용할 수 있나요?",
      answer: "임산부도 목어석 패치를 사용할 수 있지만, 특정 부위(특히 배 부근)에 사용하는 경우에는 반드시 전문의와 상담 후 진행하는 것이 좋습니다."
    },
    {
      question: "물에 젖어도 사용 가능한가요?",
      answer: "목어석 패치는 방수 처리가 되어 있지 않으므로, 물에 젖지 않도록 주의해 주세요."
    },
    {
      question: "제품의 수명은 얼마나 되나요?",
      answer: "목어석 패치는 1회용으로 설계되었으며, 하루 8~10시간 사용한 후 폐기하는 것이 권장됩니다."
    },
    {
      question: "원적외선의 방사율은 얼마인가요?",
      answer: "목어석의 원적외선 방사율은 0.93(93%)로, 높은 수준의 열 에너지를 방출합니다. 방출 파장은 8~14μm로, 자연적인 열 에너지가 피부에 전달되는 데 적합한 범위입니다."
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 pt-20">
        {/* Hero Section with Image */}
        <section className="relative py-20 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              src={heroImage} 
              alt="울트라무송 3분패치 라이프스타일" 
              className="w-full h-full object-cover opacity-20"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background/80 to-primary/10" />
          </div>
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <div className="inline-block mb-4 px-4 py-2 bg-primary/10 rounded-full backdrop-blur-sm">
                <span className="text-sm font-semibold text-primary">A/B 테스트 랜딩 페이지</span>
              </div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-foreground mb-6">
                울트라무송 3분패치
              </h1>
              <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
                세계 유일 목어석 광물로 만든 혁신적인 통증 완화 패치<br />
                <strong className="text-primary">3분 내 체감</strong>, 화학 성분 없이 안전하게
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                <Button asChild size="lg" className="text-lg" data-testid="button-test-sample">
                  <Link href="/sample">무료 샘플 신청</Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="text-lg backdrop-blur-sm" data-testid="button-test-quiz">
                  <Link href="/quiz">통증 진단 시작</Link>
                </Button>
              </div>

              {/* Product Image */}
              <div className="max-w-md mx-auto mb-12">
                <img 
                  src={productPackage} 
                  alt="울트라무송 3분패치 제품" 
                  className="w-full rounded-2xl shadow-2xl"
                  data-testid="img-product-package"
                />
              </div>
            </div>

            {/* Features Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <Card key={index} className="hover-elevate backdrop-blur-sm bg-background/80" data-testid={`card-feature-${index}`}>
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <Icon className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-bold text-foreground mb-2">{feature.title}</h3>
                          <p className="text-sm text-muted-foreground">{feature.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Before/After Section */}
        <section className="py-16 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <span className="text-sm font-semibold text-primary uppercase tracking-wide">체감 효과</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mt-4 mb-6 max-w-2xl lg:max-w-4xl mx-auto leading-relaxed">
                3분 만에<br className="lg:hidden" />
                느껴지는 변화
              </h2>
            </div>
            <div className="max-w-5xl mx-auto">
              <img 
                src={beforeAfter} 
                alt="사용 전후 비교" 
                className="w-full rounded-2xl shadow-xl"
                data-testid="img-before-after"
              />
            </div>
          </div>
        </section>

        {/* Usage Steps Section */}
        <section className="py-24 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="text-sm font-semibold text-primary uppercase tracking-wide">사용 방법</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mt-4 mb-6 max-w-2xl lg:max-w-4xl mx-auto leading-relaxed">
                간편한<br className="lg:hidden" />
                5단계 사용법
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl lg:max-w-5xl mx-auto leading-relaxed">
                누구나 쉽게 따라할 수 있는<br className="lg:hidden" />
                간단한 과정으로 3분 내 체감을 경험하세요
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 items-start">
              {/* Steps List */}
              <div className="space-y-4">
                {usageSteps.map((step, index) => (
                  <Card
                    key={index}
                    className={`cursor-pointer transition-all ${
                      selectedStep === index ? "border-primary bg-primary/5" : "hover-elevate"
                    }`}
                    onClick={() => setSelectedStep(index)}
                    data-testid={`card-step-${index}`}
                  >
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                          selectedStep === index ? "bg-primary text-white" : "bg-muted text-muted-foreground"
                        }`}>
                          <span className="font-bold">{step.step}</span>
                        </div>
                        <div className="flex-1">
                          <h3 className="font-bold text-foreground mb-2">{step.title}</h3>
                          <p className="text-sm text-muted-foreground">{step.description}</p>
                        </div>
                        <ChevronRight className={`h-5 w-5 flex-shrink-0 ${
                          selectedStep === index ? "text-primary" : "text-muted-foreground"
                        }`} />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Visual Display with Real Images */}
              <div className="sticky top-24">
                <Card className="bg-gradient-to-br from-primary/5 to-background overflow-hidden">
                  <CardContent className="p-8">
                    <div className="aspect-square bg-muted/10 rounded-xl overflow-hidden mb-6">
                      <img 
                        src={usageSteps[selectedStep].image} 
                        alt={usageSteps[selectedStep].title}
                        className="w-full h-full object-cover"
                        data-testid={`img-step-${selectedStep}`}
                      />
                    </div>
                    <div className="text-center mb-4">
                      <div className="inline-block w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mb-3">
                        <span className="text-2xl font-bold text-primary">
                          {usageSteps[selectedStep].step}
                        </span>
                      </div>
                      <h3 className="text-2xl font-bold text-foreground mb-3">
                        {usageSteps[selectedStep].title}
                      </h3>
                      <p className="text-muted-foreground">
                        {usageSteps[selectedStep].description}
                      </p>
                    </div>
                    <div className="flex gap-2 justify-center">
                      {usageSteps.map((_, index) => (
                        <button
                          key={index}
                          onClick={() => setSelectedStep(index)}
                          className={`h-2 rounded-full transition-all ${
                            selectedStep === index ? "w-8 bg-primary" : "w-2 bg-muted"
                          }`}
                          data-testid={`dot-step-${index}`}
                        />
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Body Application Zones */}
        <section className="py-16 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <span className="text-sm font-semibold text-primary uppercase tracking-wide">적용 부위</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mt-4 mb-6 leading-relaxed">
                전신 어디든<br />
                편안하게
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed">
                어깨, 허리, 무릎, 손목, 팔꿈치 등<br />
                불편한 부위 어디든 부착 가능합니다
              </p>
            </div>
            <div className="max-w-4xl mx-auto">
              <img 
                src={bodyZones} 
                alt="신체 부위별 적용 가이드" 
                className="w-full rounded-2xl shadow-xl"
                data-testid="img-body-zones"
              />
            </div>
          </div>
        </section>

        {/* Scientific Data Section */}
        <section className="py-24 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="text-sm font-semibold text-primary uppercase tracking-wide">과학적 검증</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mt-4 mb-6 leading-relaxed">
                임상 데이터로<br />
                입증된 효과
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <Card className="overflow-hidden">
                <CardContent className="p-0">
                  <img 
                    src={farInfraredViz} 
                    alt="원적외선 파장 시각화" 
                    className="w-full"
                    data-testid="img-infrared"
                  />
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-foreground mb-2">원적외선 방출 기술</h3>
                    <p className="text-muted-foreground">
                      8~14μm 파장의 원적외선을 93% 방사율로 방출하여 깊은 온열감을 제공합니다
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="overflow-hidden">
                <CardContent className="p-0">
                  <img 
                    src={clinicalChart} 
                    alt="임상 시험 결과" 
                    className="w-full"
                    data-testid="img-clinical-chart"
                  />
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-foreground mb-2">임상 시험 결과</h3>
                    <p className="text-muted-foreground">
                      다양한 임상 시험을 통해 안전성과 효과를 과학적으로 입증했습니다
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Data Table */}
            <Card className="bg-primary/5 border-primary/20">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-foreground mb-6 text-center">주요 성능 지표</h3>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-primary/20">
                        <th className="text-left py-4 px-4 font-semibold text-foreground">항목</th>
                        <th className="text-center py-4 px-4 font-semibold text-foreground">측정값</th>
                        <th className="text-center py-4 px-4 font-semibold text-foreground">인증 기관</th>
                        <th className="text-right py-4 px-4 font-semibold text-foreground">결과</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-muted hover-elevate">
                        <td className="py-4 px-4 text-foreground">원적외선 방사율</td>
                        <td className="text-center py-4 px-4 font-bold text-primary">0.93 (93%)</td>
                        <td className="text-center py-4 px-4 text-muted-foreground">한국건설생활환경시험연구원</td>
                        <td className="text-right py-4 px-4"><span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-semibold">최우수</span></td>
                      </tr>
                      <tr className="border-b border-muted hover-elevate">
                        <td className="py-4 px-4 text-foreground">파장 범위</td>
                        <td className="text-center py-4 px-4 font-bold text-primary">8~14μm</td>
                        <td className="text-center py-4 px-4 text-muted-foreground">한국건설생활환경시험연구원</td>
                        <td className="text-right py-4 px-4"><span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-semibold">적정</span></td>
                      </tr>
                      <tr className="border-b border-muted hover-elevate">
                        <td className="py-4 px-4 text-foreground">음이온 방출</td>
                        <td className="text-center py-4 px-4 font-bold text-primary">검출</td>
                        <td className="text-center py-4 px-4 text-muted-foreground">한국건설생활환경시험연구원</td>
                        <td className="text-right py-4 px-4"><span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-semibold">인증</span></td>
                      </tr>
                      <tr className="border-b border-muted hover-elevate">
                        <td className="py-4 px-4 text-foreground">피부 저자극성</td>
                        <td className="text-center py-4 px-4 font-bold text-primary">0.00</td>
                        <td className="text-center py-4 px-4 text-muted-foreground">피부임상시험센터</td>
                        <td className="text-right py-4 px-4"><span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-semibold">통과</span></td>
                      </tr>
                      <tr className="border-b border-muted hover-elevate">
                        <td className="py-4 px-4 text-foreground">미세플라스틱</td>
                        <td className="text-center py-4 px-4 font-bold text-primary">불검출</td>
                        <td className="text-center py-4 px-4 text-muted-foreground">한국건설생활환경시험연구원</td>
                        <td className="text-right py-4 px-4"><span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-semibold">안전</span></td>
                      </tr>
                      <tr className="hover-elevate">
                        <td className="py-4 px-4 text-foreground">항균 효과</td>
                        <td className="text-center py-4 px-4 font-bold text-primary">99.9%</td>
                        <td className="text-center py-4 px-4 text-muted-foreground">한국건설생활환경시험연구원</td>
                        <td className="text-right py-4 px-4"><span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-semibold">우수</span></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Certifications Section */}
        <section className="py-24 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="text-sm font-semibold text-primary uppercase tracking-wide">신뢰와 안전성</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mt-4 mb-6">
                특허 및 인증 현황
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                12개 특허와 다양한 안전성 인증으로 검증된 프리미엄 제품
              </p>
            </div>

            {/* Certification Showcase Image */}
            <div className="mb-12">
              <img 
                src={certificationShowcase} 
                alt="특허 및 인증서 쇼케이스" 
                className="w-full rounded-2xl shadow-2xl"
                data-testid="img-cert-showcase"
              />
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              {certifications.map((cert, index) => (
                <Card key={index} className="hover-elevate" data-testid={`card-cert-${index}`}>
                  <CardContent className="p-6">
                    <div className="flex items-start gap-3">
                      <Award className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                      <div>
                        <h3 className="font-semibold text-foreground mb-1">{cert.name}</h3>
                        <p className="text-sm text-primary font-bold">{cert.result}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card className="bg-primary/5 border-primary/20">
              <CardContent className="p-8 text-center">
                <Shield className="h-16 w-16 text-primary mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-foreground mb-3">
                  벤처기업 인증 및 12개 특허 보유
                </h3>
                <p className="text-muted-foreground mb-6">
                  지속적인 연구개발과 품질 관리를 통해 검증된 기술력을 자랑합니다
                </p>
                <div className="flex flex-wrap gap-3 justify-center">
                  <div className="px-6 py-4 bg-background rounded-lg border">
                    <p className="text-sm text-muted-foreground">원적외선 방사율</p>
                    <p className="text-2xl font-bold text-primary">93%</p>
                  </div>
                  <div className="px-6 py-4 bg-background rounded-lg border">
                    <p className="text-sm text-muted-foreground">피부저자극</p>
                    <p className="text-2xl font-bold text-primary">통과</p>
                  </div>
                  <div className="px-6 py-4 bg-background rounded-lg border">
                    <p className="text-sm text-muted-foreground">미세플라스틱</p>
                    <p className="text-2xl font-bold text-primary">불검출</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-24 bg-background">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="text-sm font-semibold text-primary uppercase tracking-wide">자주 묻는 질문</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mt-4 mb-6 leading-relaxed">
                궁금하신 점을<br />
                해결해드립니다
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                울트라무송 3분패치에 대해<br />
                자주 묻는 질문과 답변입니다
              </p>
            </div>

            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="border rounded-lg px-6 bg-card">
                  <AccordionTrigger className="text-left hover:no-underline" data-testid={`faq-trigger-${index}`}>
                    <span className="font-semibold text-foreground pr-4">{faq.question}</span>
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-6" data-testid={`faq-content-${index}`}>
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* Final CTA Section */}
        <section className="py-24 bg-gradient-to-br from-primary/10 to-background">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <CheckCircle2 className="h-16 w-16 text-primary mx-auto mb-6" />
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6 leading-relaxed">
              지금 바로<br />
              시작하세요
            </h2>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              무료 샘플로 3분 내 체감을<br />
              직접 경험해보세요
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Button asChild size="lg" className="text-lg" data-testid="button-cta-sample">
                <Link href="/sample">무료 샘플 신청하기</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="text-lg" data-testid="button-cta-quiz">
                <Link href="/quiz">먼저 통증 진단하기</Link>
              </Button>
            </div>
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

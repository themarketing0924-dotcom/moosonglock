import { AlertTriangle, Check, X, TrendingDown } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function CostComparisonSection() {
  const traditionalTreatments = [
    {
      name: "마사지",
      pricePerSession: "5~10만원",
      frequency: "주 1~2회",
      monthlyCost: "20~80만원",
      issues: "일시적 완화, 지속 방문 필요"
    },
    {
      name: "침술",
      pricePerSession: "3~5만원",
      frequency: "주 2~3회",
      monthlyCost: "24~60만원",
      issues: "통증, 감염 위험"
    },
    {
      name: "신경치료/주사",
      pricePerSession: "10~20만원",
      frequency: "월 2~4회",
      monthlyCost: "20~80만원",
      issues: "침습적, 부작용 우려"
    },
    {
      name: "진통제",
      pricePerSession: "3~5만원",
      frequency: "매일 복용",
      monthlyCost: "3~5만원",
      issues: "내성 생김, 간·위장 손상"
    },
    {
      name: "물리치료",
      pricePerSession: "3~7만원",
      frequency: "주 2~3회",
      monthlyCost: "24~84만원",
      issues: "시간 소요, 병원 방문 필수"
    }
  ];

  const ultraMusongBenefits = [
    { text: "하루 커피 한 잔 값(약 6,400원)으로 통증 해결", highlight: true },
    { text: "집에서 간편하게 붙이기만", highlight: false },
    { text: "약물 부작용 없음", highlight: false },
    { text: "3분 내 즉각적 체감", highlight: false },
    { text: "병원 방문 시간 절약", highlight: false }
  ];

  return (
    <section className="py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-primary uppercase tracking-wide">
            비용 비교
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mt-4 mb-6 max-w-2xl lg:max-w-4xl mx-auto leading-relaxed">
            통증 치료,<br className="lg:hidden" />
            얼마나 쓰고 계신가요?
          </h2>
          <p className="text-lg text-muted-foreground max-w-4xl lg:max-w-5xl mx-auto leading-relaxed">
            마사지, 침, 주사, 약...<br className="lg:hidden" />
            매달 쌓이는 비용에 비하면<br className="lg:hidden" />
            <strong className="text-primary">하루 6,400원, 커피 한 잔 값으로<br className="lg:hidden" />
            통증에서 해방</strong>
          </p>
        </div>

        {/* Warning Card */}
        <Card className="mb-12 border-destructive/30 bg-destructive/5">
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <AlertTriangle className="h-6 w-6 text-destructive flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-foreground mb-2">기존 통증 치료의 숨겨진 비용</h3>
                <p className="text-sm text-muted-foreground">
                  반복적인 병원 방문, 누적되는 치료비, 약물 내성으로 인한 용량 증가...
                  <br />
                  통증은 완화되지 않는데 지출만 늘어나는 악순환이 계속됩니다.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Treatment Comparison Table */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-foreground mb-6 text-center">
            기존 통증 치료 월별 비용
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b-2 border-border">
                  <th className="py-4 px-4 text-left text-sm font-semibold text-muted-foreground">치료법</th>
                  <th className="py-4 px-4 text-center text-sm font-semibold text-muted-foreground">회당 비용</th>
                  <th className="py-4 px-4 text-center text-sm font-semibold text-muted-foreground">이용 빈도</th>
                  <th className="py-4 px-4 text-center text-sm font-semibold text-muted-foreground">월 누적 비용</th>
                  <th className="py-4 px-4 text-center text-sm font-semibold text-muted-foreground">문제점</th>
                </tr>
              </thead>
              <tbody>
                {traditionalTreatments.map((treatment, index) => (
                  <tr
                    key={index}
                    className="border-b border-border hover-elevate"
                    data-testid={`row-treatment-${index}`}
                  >
                    <td className="py-4 px-4 font-semibold text-foreground">{treatment.name}</td>
                    <td className="py-4 px-4 text-center text-muted-foreground">{treatment.pricePerSession}</td>
                    <td className="py-4 px-4 text-center text-muted-foreground">{treatment.frequency}</td>
                    <td className="py-4 px-4 text-center">
                      <span className="font-bold text-destructive">{treatment.monthlyCost}</span>
                    </td>
                    <td className="py-4 px-4 text-center text-sm text-muted-foreground">
                      {treatment.issues}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Comparison Cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Traditional Treatment Card */}
          <Card className="border-destructive/30">
            <CardContent className="p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-destructive/10 flex items-center justify-center">
                  <X className="h-6 w-6 text-destructive" />
                </div>
                <h3 className="text-xl font-bold text-foreground">기존 통증 치료</h3>
              </div>
              <ul className="space-y-3">
                <li className="flex items-start gap-2 text-muted-foreground">
                  <X className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
                  <span>월 평균 <strong className="text-destructive">20~80만원</strong> 지출</span>
                </li>
                <li className="flex items-start gap-2 text-muted-foreground">
                  <X className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
                  <span>병원 방문 시간과 비용 추가</span>
                </li>
                <li className="flex items-start gap-2 text-muted-foreground">
                  <X className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
                  <span>약물 내성으로 효과 감소</span>
                </li>
                <li className="flex items-start gap-2 text-muted-foreground">
                  <X className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
                  <span>침습적 치료의 부작용 우려</span>
                </li>
                <li className="flex items-start gap-2 text-muted-foreground">
                  <X className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
                  <span>일시적 완화, 근본 해결 어려움</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* Ultra Musong Card */}
          <Card className="border-primary bg-primary/5">
            <CardContent className="p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                  <Check className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground">울트라무송 3분패치</h3>
              </div>
              <ul className="space-y-3">
                {ultraMusongBenefits.map((benefit, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className={benefit.highlight ? "font-bold text-primary" : "text-muted-foreground"}>
                      {benefit.text}
                    </span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Savings Highlight */}
        <Card className="bg-gradient-to-r from-primary/10 to-primary/5 border-primary/30">
          <CardContent className="p-8 text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <TrendingDown className="h-8 w-8 text-primary" />
              <h3 className="text-2xl font-bold text-foreground">월 비용 비교</h3>
            </div>
            <div className="grid sm:grid-cols-3 gap-6 mb-6">
              <div>
                <p className="text-sm text-muted-foreground mb-1">기존 치료법</p>
                <p className="text-3xl font-bold text-destructive">20~80만원</p>
                <p className="text-xs text-muted-foreground mt-1">월 평균 지출</p>
              </div>
              <div className="flex items-center justify-center">
                <div className="text-4xl font-bold text-primary">→</div>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">울트라무송</p>
                <p className="text-3xl font-bold text-primary">하루 6,400원</p>
                <p className="text-xs text-muted-foreground mt-1">12개 77,000원 (1개당 6,400원)</p>
              </div>
            </div>
            <p className="text-lg font-semibold text-foreground mb-6">
              월 <span className="text-2xl text-primary">최대 73만원 절감</span> 가능
            </p>
            <p className="text-muted-foreground mb-6">
              붙이기만 하면 되는 간편함과 즉각적인 효과까지,<br />
              <strong className="text-foreground">통증이라는 고통</strong>에서 벗어나는 가장 합리적인 선택입니다.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" data-testid="button-cost-sample">
                <Link href="/sample">무료 샘플 신청하기</Link>
              </Button>
              <Button asChild variant="outline" size="lg" data-testid="button-cost-quiz">
                <Link href="/quiz">내 통증 진단하기</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

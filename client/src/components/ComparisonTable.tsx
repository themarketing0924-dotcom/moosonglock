import { Check, X } from "lucide-react";

export default function ComparisonTable() {
  const comparisons = [
    { feature: "원료", competitor: "일반 세라믹·토르말린", ultramusong: "세계 유일 광물 '목어석' 독점" },
    { feature: "체감 속도", competitor: "20~30분", ultramusong: "약 3분 내 따뜻한 체감(개인차)" },
    { feature: "지속감", competitor: "3~4시간", ultramusong: "8~10시간 루틴 사용 가능" },
    { feature: "가격", competitor: "3~4만원", ultramusong: "1개당 6,400원 (12개 77,000원)" },
    { feature: "가치", competitor: "일시적 완화", ultramusong: "루틴화된 회복 에너지 경험" }
  ];

  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-primary uppercase tracking-wide">비교 분석</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mt-4 mb-6 max-w-xl lg:max-w-3xl mx-auto leading-relaxed">
            왜<br className="lg:hidden" />
            울트라무송인가?
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl lg:max-w-5xl mx-auto leading-relaxed">
            비싸서 망설일 제품이 아니라,<br className="lg:hidden" />
            <strong className="text-primary">싸게 사기엔<br className="lg:hidden" />
            아까운 기술</strong>
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b-2 border-border">
                  <th className="py-4 px-6 text-left text-sm font-semibold text-muted-foreground">항목</th>
                  <th className="py-4 px-6 text-center text-sm font-semibold text-muted-foreground">경쟁제품</th>
                  <th className="py-4 px-6 text-center text-sm font-semibold text-primary bg-primary/5 rounded-t-lg">
                    울트라무송 3분패치
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparisons.map((item, index) => (
                  <tr
                    key={index}
                    className="border-b border-border hover-elevate"
                    data-testid={`row-comparison-${index}`}
                  >
                    <td className="py-4 px-6 font-semibold text-foreground">{item.feature}</td>
                    <td className="py-4 px-6 text-center text-muted-foreground">
                      <div className="flex items-center justify-center gap-2">
                        <X className="h-4 w-4 text-destructive flex-shrink-0" />
                        <span className="text-sm">{item.competitor}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-center bg-primary/5">
                      <div className="flex items-center justify-center gap-2">
                        <Check className="h-5 w-5 text-primary flex-shrink-0" />
                        <span className="text-sm font-semibold text-foreground">{item.ultramusong}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-12 p-8 bg-card rounded-2xl border border-card-border text-center">
            <p className="text-xl font-bold text-foreground mb-4">
              커피 한 잔 값으로 극심한 통증을 해결한다면?
            </p>
            <div className="space-y-3">
              <p className="text-lg text-muted-foreground">
                12개 77,000원, 1개당
              </p>
              <div className="flex items-center justify-center gap-2">
                <span className="text-3xl font-bold text-primary">단 6,400원</span>
              </div>
              <p className="text-base text-muted-foreground">
                커피 한 잔 가격으로 <strong className="text-foreground">통증이라는 고통</strong>에서 벗어날 수 있습니다
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

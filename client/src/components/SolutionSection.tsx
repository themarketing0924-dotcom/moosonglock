import { Sparkles, Zap, Shield } from "lucide-react";
import productImage from "@assets/IMG_0352_1762868033376.png";

export default function SolutionSection() {
  const features = [
    {
      icon: Sparkles,
      title: "세계 유일 광물",
      description: "목어석은 지구상 단 하나의 광물 구조로, 다른 어떤 광물도 동일한 에너지 파장을 낼 수 없습니다"
    },
    {
      icon: Zap,
      title: "3분 내 체감",
      description: "8~14μm의 원적외선 + 음이온 방출로 부착 후 약 3분 내 따뜻한 체감(개인차)이 시작됩니다"
    },
    {
      icon: Shield,
      title: "무약물·비침습",
      description: "자연 에너지 기반으로 하루 8~10시간 지속 사용 가능한 안전한 루틴 케어입니다"
    }
  ];

  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-primary uppercase tracking-wide">해결책</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mt-4 mb-6 max-w-2xl lg:max-w-4xl mx-auto leading-relaxed">
            울트라무송 3분패치는<br className="lg:hidden" />
            다릅니다
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl lg:max-w-5xl mx-auto leading-relaxed">
            전 세계 유일의 천연 광물,<br className="lg:hidden" />
            <strong className="text-primary">목어석(MOKEOSEOK)</strong>을<br className="lg:hidden" />
            원료로 사용합니다
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="relative">
            <img
              src={productImage}
              alt="울트라무송 3분패치 제품"
              className="rounded-2xl shadow-xl w-full max-w-md mx-auto"
              data-testid="img-product"
            />
          </div>

          <div className="space-y-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="flex gap-6 p-6 bg-card rounded-lg border border-card-border hover-elevate"
                  data-testid={`card-feature-${index}`}
                >
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="text-center p-12 bg-primary/5 rounded-2xl border border-primary/20">
          <p className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
            "비싸도, 이건 다릅니다."
          </p>
          <p className="text-lg text-muted-foreground">
            3분이면 '고가의 이유'를 몸이 먼저 알아차립니다
          </p>
        </div>
      </div>
    </section>
  );
}

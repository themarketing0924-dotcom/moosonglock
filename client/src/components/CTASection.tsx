import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Shield, Package, Clock } from "lucide-react";
import warmGlow from "@assets/generated_images/Warm_healing_glow_background_bf0cfd69.png";

export default function CTASection() {
  const guarantees = [
    { icon: Shield, text: "14일 체감 보장제" },
    { icon: Package, text: "미사용분 100% 환불" },
    { icon: Clock, text: "2~3일 내 발송" }
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{ backgroundImage: `url(${warmGlow})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground leading-relaxed">
            3분 안에<br className="lg:hidden" />
            달라지는 이유,<br className="lg:hidden" />
            <span className="text-primary">직접 느껴보세요</span>
          </h2>

          <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed">
            무료 샘플로 첫 체험,<br className="lg:hidden" />
            본품은 느낀 후에 결정하세요.<br className="lg:hidden" />
            비싸도, 진짜 효과가 있다면<br className="lg:hidden" />
            합리적이죠.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button
              asChild
              size="lg"
              className="text-lg px-8 py-6 min-w-[220px]"
              data-testid="button-cta-sample"
            >
              <Link href="/sample">지금 바로 체험하기</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="text-lg px-8 py-6 min-w-[220px]"
              data-testid="button-cta-quiz"
            >
              <Link href="/quiz">먼저 통증 진단하기</Link>
            </Button>
          </div>

          <div className="grid sm:grid-cols-3 gap-6 pt-12">
            {guarantees.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  className="flex flex-col items-center gap-3 p-6 bg-card/80 backdrop-blur-sm rounded-xl border border-card-border"
                  data-testid={`card-guarantee-${index}`}
                >
                  <Icon className="h-8 w-8 text-primary" />
                  <p className="text-sm font-semibold text-foreground text-center">{item.text}</p>
                </div>
              );
            })}
          </div>

          <p className="text-sm text-muted-foreground pt-8">
            사용해보시고 만족하지 않으시면, 14일 이내 미사용분 100% 환불
            <br />
            피부 트러블 발생 시 무조건 교환 보장
          </p>
        </div>
      </div>
    </section>
  );
}

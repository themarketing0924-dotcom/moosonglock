import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { CheckCircle2 } from "lucide-react";
import heroImage from "@assets/generated_images/Hero_lifestyle_comfort_scene_67a9e780.png";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/50" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
        <div className="space-y-6">
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white leading-tight">
            전 세계에 단 하나,
            <br />
            <span className="text-primary-foreground">3분이면 이유가 보입니다</span>
          </h1>

          <p className="text-lg sm:text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed">
            세계 유일 '목어석' 원료의 독점 에너지 기술,
            <br className="hidden sm:block" />
            단 한 번의 체감으로 이해됩니다
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
            <Button
              asChild
              size="lg"
              className="text-lg px-8 py-6 min-w-[200px]"
              data-testid="button-hero-sample"
            >
              <Link href="/sample">무료 샘플 체험하기</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="text-lg px-8 py-6 min-w-[200px] bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20"
              data-testid="button-hero-quiz"
            >
              <Link href="/quiz">3분 통증 진단</Link>
            </Button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 pt-12 text-white/80">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-primary-foreground" />
              <span className="text-sm">10,000+ 만족 고객</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-primary-foreground" />
              <span className="text-sm">14일 체감 보장</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-primary-foreground" />
              <span className="text-sm">세계 유일 목어석</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

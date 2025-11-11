import { AlertCircle } from "lucide-react";
import problemImage from "@assets/generated_images/Office_worker_neck_pain_b43fe143.png";

export default function ProblemSection() {
  const problems = [
    "하루 8시간 이상 같은 자세로 업무",
    "스마트폰·컴퓨터 사용으로 굳은 목과 어깨",
    "장시간 운전으로 뻣뻣한 허리",
    "반복되는 통증, 짧은 완화, 끝없는 소모감"
  ];

  return (
    <section className="py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4">
            <AlertCircle className="h-6 w-6 text-primary" />
            <span className="text-sm font-semibold text-primary uppercase tracking-wide">문제 인식</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6 max-w-2xl lg:max-w-4xl mx-auto leading-relaxed">
            이런 고민,<br className="lg:hidden" />
            하고 계신가요?
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl lg:max-w-5xl mx-auto leading-relaxed">
            몸이 굳고 피로가 쌓여도<br className="lg:hidden" />
            잠깐의 회복조차 어려운 일상
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            {problems.map((problem, index) => (
              <div
                key={index}
                className="flex items-start gap-4 p-6 bg-card rounded-lg border border-card-border hover-elevate"
                data-testid={`card-problem-${index}`}
              >
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                  {index + 1}
                </div>
                <p className="text-base text-foreground">{problem}</p>
              </div>
            ))}

            <div className="pt-6">
              <p className="text-xl font-semibold text-foreground leading-relaxed">
                이제는 '싸게 사서 버티는' 시대가 아닙니다.
                <br />
                <span className="text-primary">단시간에 진짜 체감되는 솔루션</span>이 필요합니다.
              </p>
            </div>
          </div>

          <div className="relative">
            <img
              src={problemImage}
              alt="통증으로 고민하는 사람"
              className="rounded-2xl shadow-lg w-full"
              data-testid="img-problem"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

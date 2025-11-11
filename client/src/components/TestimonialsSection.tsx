import TestimonialCard from "./TestimonialCard";

export default function TestimonialsSection() {
  const testimonials = [
    {
      occupation: "사무직",
      painType: "목·어깨 뻐근함",
      review: "하루 9시간 모니터를 보다 보면 목이 단단히 굳어요. 퇴근 후 3분패치를 붙이면 따뜻한 기운이 번져서 긴장이 풀리는 느낌이에요. 특히 잠자기 전 사용하면 훨씬 편안하게 쉴 수 있습니다.",
      name: "김지은",
      age: 34,
      job: "디자이너"
    },
    {
      occupation: "간호사",
      painType: "허리·다리 피로",
      review: "교대근무 끝나면 허리랑 종아리가 뻐근했는데, 퇴근 후 붙이고 나면 서서히 따뜻해져서 하루 피로가 가벼워지는 느낌이에요. 야간근무 때도 챙겨가요.",
      name: "이하연",
      age: 29,
      job: "병동간호사"
    },
    {
      occupation: "운전직",
      painType: "허리 통증",
      review: "장거리 운전 후 허리 뻣뻣함이 늘 있었는데, 대기 중에 3분패치를 붙이면 허리가 금세 편안해져 운전할 때 덜 힘들어요. 휴대도 간편해서 차에 항상 넣어둡니다.",
      name: "박민수",
      age: 46,
      job: "법인택시기사"
    },
    {
      occupation: "미용사",
      painType: "어깨·팔 피로",
      review: "손님 시술 후마다 어깨가 무겁고 팔이 뻐근했는데, 붙이고 나면 따뜻하면서 근육이 풀리는 듯한 느낌이 있어요. 하루에 몇 번씩 사용하는 루틴이 됐습니다.",
      name: "최가영",
      age: 38,
      job: "헤어디자이너"
    },
    {
      occupation: "치과의사",
      painType: "목·허리 결림",
      review: "진료 중엔 늘 같은 자세라 목이 너무 뻐근했는데, 3분패치 붙이면 빠르게 온기가 돌며 긴장이 완화되는 느낌입니다. 환자 보는 합간 시간마다 사용 중이에요.",
      name: "정유성",
      age: 41,
      job: "치과의사"
    },
    {
      occupation: "시니어",
      painType: "무릎·다리 뻐근함",
      review: "걷고 나면 무릎이 당길 때가 많았는데, 패치를 붙이면 부드럽게 따뜻해져서 움직이기 훨씬 편안해요. 딸이 선물해줘서 꾸준히 쓰고 있습니다.",
      name: "김영자",
      age: 67,
      job: "주부"
    }
  ];

  return (
    <section className="py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-primary uppercase tracking-wide">고객 후기</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mt-4 mb-6 max-w-2xl lg:max-w-4xl mx-auto leading-relaxed">
            "3분의 체감"이 그들의<br className="lg:hidden" />
            하루를 바꿉니다
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl lg:max-w-5xl mx-auto leading-relaxed">
            직장인, 간호사, 디자이너, 운전사,<br className="lg:hidden" />
            미용사, 시니어까지 비싸도,<br className="lg:hidden" />
            진짜 효과를 찾는 사람들의 선택
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={index} {...testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
}

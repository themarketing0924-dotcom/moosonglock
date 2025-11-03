import TestimonialCard from '../TestimonialCard'

export default function TestimonialCardExample() {
  return (
    <div className="p-8 max-w-md">
      <TestimonialCard
        emoji="🧑‍💼"
        occupation="사무직"
        painType="목·어깨 뻐근함"
        review="하루 9시간 모니터를 보다 보면 목이 단단히 굳어요. 퇴근 후 3분패치를 붙이면 따뜻한 기운이 번져서 긴장이 풀리는 느낌이에요. 특히 잠자기 전 사용하면 훨씬 편안하게 쉴 수 있습니다."
        name="김지은"
        age={34}
        job="디자이너"
      />
    </div>
  )
}

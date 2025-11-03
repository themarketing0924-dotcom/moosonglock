import { useState } from "react";
import { useLocation } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import QuizQuestion from "@/components/QuizQuestion";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, ArrowRight } from "lucide-react";

const questions = [
  {
    id: "painArea",
    question: "주로 어떤 부위가 뻐근하거나 아프신가요?",
    options: [
      { value: "neck", label: "목·어깨", icon: "🤷‍♂️" },
      { value: "back", label: "허리", icon: "🧍" },
      { value: "knee", label: "무릎", icon: "🦵" },
      { value: "wrist", label: "손목", icon: "✋" },
      { value: "all", label: "전신", icon: "🙆" }
    ]
  },
  {
    id: "postureDuration",
    question: "하루 평균 같은 자세로 있는 시간은?",
    options: [
      { value: "short", label: "3시간 미만" },
      { value: "medium", label: "3~6시간" },
      { value: "long", label: "6시간 이상" }
    ]
  },
  {
    id: "discomfortType",
    question: "통증으로 인한 불편함은?",
    options: [
      { value: "sleep", label: "수면" },
      { value: "focus", label: "집중력" },
      { value: "work", label: "업무" },
      { value: "exercise", label: "운동" },
      { value: "daily", label: "일상생활" }
    ]
  },
  {
    id: "jobType",
    question: "어떤 직업군에 속하시나요?",
    options: [
      { value: "office", label: "사무직", icon: "💼" },
      { value: "driver", label: "운전·배송", icon: "🚗" },
      { value: "care", label: "간호·돌봄", icon: "👩‍⚕️" },
      { value: "beauty", label: "미용·치과", icon: "💇‍♀️" },
      { value: "other", label: "기타", icon: "👤" }
    ]
  },
  {
    id: "currentSolution",
    question: "현재 사용 중인 통증 관리법이 있으신가요?",
    options: [
      { value: "patch", label: "파스" },
      { value: "heat", label: "찜질팩" },
      { value: "massage", label: "마사지" },
      { value: "therapy", label: "물리치료" },
      { value: "none", label: "없음" }
    ]
  }
];

export default function Quiz() {
  const [, setLocation] = useLocation();
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const currentQuestion = questions[currentStep];
  const progress = ((currentStep + 1) / questions.length) * 100;

  const handleSelect = (value: string) => {
    setAnswers({ ...answers, [currentQuestion.id]: value });
  };

  const handleNext = () => {
    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      localStorage.setItem("quizAnswers", JSON.stringify(answers));
      setLocation("/sample");
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const canProceed = answers[currentQuestion.id];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h1 className="text-3xl sm:text-4xl font-bold text-center text-foreground mb-4">
              통증 진단 퀴즈
            </h1>
            <p className="text-center text-muted-foreground mb-8">
              간단한 질문으로 나에게 맞는 솔루션을 찾아보세요
            </p>
            <div className="space-y-2">
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>질문 {currentStep + 1} / {questions.length}</span>
                <span>{Math.round(progress)}%</span>
              </div>
              <Progress value={progress} className="h-2" data-testid="progress-quiz" />
            </div>
          </div>

          <QuizQuestion
            question={currentQuestion.question}
            options={currentQuestion.options}
            onSelect={handleSelect}
            selectedValue={answers[currentQuestion.id]}
          />

          <div className="flex justify-between mt-12">
            <Button
              variant="outline"
              onClick={handleBack}
              disabled={currentStep === 0}
              data-testid="button-back"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              이전
            </Button>
            <Button
              onClick={handleNext}
              disabled={!canProceed}
              data-testid="button-next"
            >
              {currentStep === questions.length - 1 ? "결과 보기" : "다음"}
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

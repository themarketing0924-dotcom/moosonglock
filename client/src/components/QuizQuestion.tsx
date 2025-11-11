import { Card, CardContent } from "@/components/ui/card";

interface QuizQuestionProps {
  question: string;
  options: { value: string; label: string }[];
  onSelect: (value: string) => void;
  selectedValue?: string;
  image?: string;
}

export default function QuizQuestion({ question, options, onSelect, selectedValue, image }: QuizQuestionProps) {
  return (
    <div className="space-y-6">
      {image && (
        <div className="mb-8 rounded-xl overflow-hidden shadow-lg">
          <img 
            src={image} 
            alt={question}
            className="w-full h-auto object-cover"
            data-testid="img-quiz-question"
          />
        </div>
      )}
      
      <h2 className="text-2xl sm:text-3xl font-bold text-foreground text-center mb-8">
        {question}
      </h2>

      <div className="grid sm:grid-cols-2 gap-4">
        {options.map((option, index) => (
          <Card
            key={index}
            className={`cursor-pointer transition-all ${
              selectedValue === option.value
                ? "border-primary bg-primary/5"
                : "hover-elevate"
            }`}
            onClick={() => onSelect(option.value)}
            data-testid={`option-${index}`}
          >
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="flex-1">
                  <p className="font-semibold text-foreground">{option.label}</p>
                </div>
                <div
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                    selectedValue === option.value
                      ? "border-primary bg-primary"
                      : "border-border"
                  }`}
                >
                  {selectedValue === option.value && (
                    <div className="w-2 h-2 bg-white rounded-full" />
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

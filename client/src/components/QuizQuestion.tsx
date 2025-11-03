import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface QuizQuestionProps {
  question: string;
  options: { value: string; label: string; icon?: string }[];
  onSelect: (value: string) => void;
  selectedValue?: string;
}

export default function QuizQuestion({ question, options, onSelect, selectedValue }: QuizQuestionProps) {
  return (
    <div className="space-y-6">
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
                {option.icon && (
                  <span className="text-3xl flex-shrink-0">{option.icon}</span>
                )}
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

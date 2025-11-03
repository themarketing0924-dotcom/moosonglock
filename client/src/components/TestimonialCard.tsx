import { Card, CardContent } from "@/components/ui/card";
import { Quote } from "lucide-react";

import { Briefcase } from "lucide-react";

interface TestimonialCardProps {
  occupation: string;
  painType: string;
  review: string;
  name: string;
  age: number;
  job: string;
}

export default function TestimonialCard({
  occupation,
  painType,
  review,
  name,
  age,
  job
}: TestimonialCardProps) {
  return (
    <Card className="h-full hover-elevate" data-testid={`card-testimonial-${occupation}`}>
      <CardContent className="p-6 space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
            <Briefcase className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h3 className="font-bold text-foreground">{occupation}</h3>
            <p className="text-sm text-muted-foreground">{painType}</p>
          </div>
        </div>

        <div className="relative">
          <Quote className="absolute -top-2 -left-2 h-8 w-8 text-primary/20" />
          <p className="text-foreground leading-relaxed pl-6 italic">
            {review}
          </p>
        </div>

        <div className="pt-4 border-t border-border">
          <p className="text-sm text-muted-foreground">
            – {name} / {age}세 / {job}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

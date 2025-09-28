import { Card, CardContent } from "@/components/ui/card";
import { Quote } from "lucide-react";

interface QuoteCardProps {
  quote: string;
  author: string;
  position?: string;
}

export default function QuoteCard({ quote, author, position }: QuoteCardProps) {
  return (
    <Card className="bg-primary/5 border-primary/20 hover-elevate transition-all duration-300" data-testid="card-quote">
      <CardContent className="p-6">
        <Quote className="h-8 w-8 text-primary mb-4" />
        
        <blockquote className="text-lg font-medium mb-4 text-foreground" data-testid="text-quote">
          "{quote}"
        </blockquote>
        
        <div className="text-right">
          <p className="font-semibold text-primary" data-testid="text-author">
            {author}
          </p>
          {position && (
            <p className="text-sm text-muted-foreground" data-testid="text-position">
              {position}
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
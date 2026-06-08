import type { RecommendContentOutput } from '@/ai/flows/recommend-content';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle2 } from 'lucide-react';

interface RecommendationDisplayProps {
  recommendations: RecommendContentOutput | null;
}

export function RecommendationDisplay({ recommendations }: RecommendationDisplayProps) {
  if (!recommendations) {
    return null;
  }

  return (
    <Card className="mt-8 shadow-lg rounded-xl border-accent/50 bg-accent/5">
      <CardHeader>
        <CardTitle className="text-2xl font-headline text-accent">✨ Your Personalized Recommendations ✨</CardTitle>
        <CardDescription className="text-muted-foreground">{recommendations.reasoning}</CardDescription>
      </CardHeader>
      <CardContent>
        <h4 className="font-semibold text-lg mb-3 text-foreground/90">Suggested Activities:</h4>
        <ul className="space-y-3">
          {recommendations.recommendedActivities.map((activity, index) => (
            <li key={index} className="flex items-start p-3 bg-card rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <CheckCircle2 className="h-5 w-5 text-green-500 mr-3 mt-1 shrink-0" />
              <span className="text-foreground/80">{activity}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

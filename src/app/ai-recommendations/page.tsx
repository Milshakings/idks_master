'use client';

import { useState } from 'react';
import { recommendContent, type RecommendContentInput, type RecommendContentOutput } from '@/ai/flows/recommend-content';
import { RecommendationForm } from '@/components/ai/recommendation-form';
import { RecommendationDisplay } from '@/components/ai/recommendation-display';
import { PageTitle } from '@/components/shared/page-title';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Terminal } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

export default function AiRecommendationsPage() {
  const [recommendations, setRecommendations] = useState<RecommendContentOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGetRecommendations = async (data: RecommendContentInput) => {
    setIsLoading(true);
    setError(null);
    setRecommendations(null); 
    try {
      const result = await recommendContent(data);
      setRecommendations(result);
    } catch (e) {
      console.error(e);
      setError('Failed to get recommendations. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container mx-auto max-w-2xl py-8 space-y-8">
      <PageTitle>AI Learning Guide</PageTitle>
      <p className="text-muted-foreground text-lg">
        Tell us about your child, and our AI will suggest personalized learning activities to help them thrive!
      </p>
      
      <div className="bg-card p-6 sm:p-8 rounded-xl shadow-xl">
        <RecommendationForm onSubmit={handleGetRecommendations} isLoading={isLoading} />
      </div>

      {isLoading && (
        <div className="mt-8 space-y-4">
          <Skeleton className="h-8 w-3/4 rounded-lg" />
          <Skeleton className="h-4 w-full rounded-lg" />
          <Skeleton className="h-20 w-full rounded-lg" />
           <Skeleton className="h-4 w-1/2 rounded-lg" />
          <Skeleton className="h-12 w-full rounded-lg" />
          <Skeleton className="h-12 w-full rounded-lg" />
        </div>
      )}

      {error && (
        <Alert variant="destructive" className="mt-8">
          <Terminal className="h-4 w-4" />
          <AlertTitle>Oops! Something went wrong.</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}
      
      {!isLoading && recommendations && (
        <RecommendationDisplay recommendations={recommendations} />
      )}
    </div>
  );
}

'use client';

import type { RecommendContentInput } from '@/ai/flows/recommend-content';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Sparkles } from 'lucide-react';

const recommendationFormSchema = z.object({
  childProgress: z.string().min(10, { message: 'Please describe progress in at least 10 characters.' }).max(1000),
  preferredLearningStyle: z.enum(['visual', 'auditory', 'kinesthetic', 'reading_writing', 'mixed']),
  currentSkillLevel: z.enum(['beginner', 'intermediate', 'advanced']),
});

type RecommendationFormValues = z.infer<typeof recommendationFormSchema>;

interface RecommendationFormProps {
  onSubmit: (data: RecommendContentInput) => Promise<void>;
  isLoading: boolean;
}

export function RecommendationForm({ onSubmit, isLoading }: RecommendationFormProps) {
  const form = useForm<RecommendationFormValues>({
    resolver: zodResolver(recommendationFormSchema),
    defaultValues: {
      childProgress: '',
      preferredLearningStyle: 'mixed',
      currentSkillLevel: 'beginner',
    },
  });

  const handleSubmit = async (data: RecommendationFormValues) => {
    await onSubmit(data);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="childProgress"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-base">Child's Current Progress</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="E.g., 'Struggling with letter sounds, good at recognizing shapes. Enjoys drawing.'"
                  className="resize-y min-h-[100px] rounded-lg focus:ring-accent"
                  {...field}
                />
              </FormControl>
              <FormDescription>
                Describe topics covered, strengths, and areas for improvement.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="preferredLearningStyle"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-base">Preferred Learning Style</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger className="rounded-lg focus:ring-accent">
                    <SelectValue placeholder="Select a style" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="visual">Visual (Likes pictures, videos)</SelectItem>
                  <SelectItem value="auditory">Auditory (Likes songs, stories)</SelectItem>
                  <SelectItem value="kinesthetic">Kinesthetic (Likes hands-on activities)</SelectItem>
                  <SelectItem value="reading_writing">Reading/Writing (Likes books, writing)</SelectItem>
                  <SelectItem value="mixed">Mixed / Unsure</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="currentSkillLevel"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-base">Current Skill Level (Overall)</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger className="rounded-lg focus:ring-accent">
                    <SelectValue placeholder="Select a level" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="beginner">Beginner (Just starting out)</SelectItem>
                  <SelectItem value="intermediate">Intermediate (Some understanding)</SelectItem>
                  <SelectItem value="advanced">Advanced (Good grasp of concepts)</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" disabled={isLoading} size="lg" className="w-full sm:w-auto rounded-full bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 text-lg">
          {isLoading ? (
            'Getting Recommendations...'
          ) : (
            <>
              <Sparkles className="mr-2 h-5 w-5" />
              Get Recommendations
            </>
          )}
        </Button>
      </form>
    </Form>
  );
}

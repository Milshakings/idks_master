// src/ai/flows/recommend-content.ts
'use server';
/**
 * @fileOverview Content recommendation AI agent.
 *
 * - recommendContent - A function that recommends learning activities.
 * - RecommendContentInput - The input type for the recommendContent function.
 * - RecommendContentOutput - The return type for the recommendContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecommendContentInputSchema = z.object({
  childProgress: z
    .string()
    .describe("The child's learning progress, including topics covered and performance."),
  preferredLearningStyle: z
    .string()
    .describe('The childs preferred learning style, e.g., visual, auditory, kinesthetic.'),
  currentSkillLevel: z
    .string()
    .describe('The childs current skill level in the subject area.'),
});

export type RecommendContentInput = z.infer<typeof RecommendContentInputSchema>;

const RecommendContentOutputSchema = z.object({
  recommendedActivities: z
    .array(z.string())
    .describe('A list of recommended learning activities tailored to the child.'),
  reasoning: z
    .string()
    .describe('The AI agent reasoning for recommending the activities.'),
});

export type RecommendContentOutput = z.infer<typeof RecommendContentOutputSchema>;

export async function recommendContent(input: RecommendContentInput): Promise<RecommendContentOutput> {
  return recommendContentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recommendContentPrompt',
  input: {schema: RecommendContentInputSchema},
  output: {schema: RecommendContentOutputSchema},
  prompt: `You are an AI learning assistant that specializes in recommending personalized learning activities for children.

  Based on the child's progress, preferred learning style, and current skill level, recommend a list of engaging and effective learning activities.

  Child Progress: {{{childProgress}}}
  Preferred Learning Style: {{{preferredLearningStyle}}}
  Current Skill Level: {{{currentSkillLevel}}}

  Reasoning: Explain why you are recommending these activities based on the provided information.

  Recommended Activities: Provide a list of activities as strings.
  `,
});

const recommendContentFlow = ai.defineFlow(
  {
    name: 'recommendContentFlow',
    inputSchema: RecommendContentInputSchema,
    outputSchema: RecommendContentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

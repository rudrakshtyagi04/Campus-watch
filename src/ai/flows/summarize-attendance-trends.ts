// Summarize attendance trends for classes.

'use server';

/**
 * @fileOverview Summarizes attendance trends for a given class.
 *
 * - summarizeAttendanceTrends - A function that summarizes the attendance trends for a class.
 * - SummarizeAttendanceTrendsInput - The input type for the summarizeAttendanceTrends function.
 * - SummarizeAttendanceTrendsOutput - The return type for the summarizeAttendanceTrends function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeAttendanceTrendsInputSchema = z.object({
  classId: z.string().describe('The ID of the class to summarize attendance trends for.'),
  attendanceData: z.string().describe('Attendance data for the class in JSON format.'),
});
export type SummarizeAttendanceTrendsInput = z.infer<
  typeof SummarizeAttendanceTrendsInputSchema
>;

const SummarizeAttendanceTrendsOutputSchema = z.object({
  summary: z.string().describe('A summary of the attendance trends for the class.'),
});
export type SummarizeAttendanceTrendsOutput = z.infer<
  typeof SummarizeAttendanceTrendsOutputSchema
>;

export async function summarizeAttendanceTrends(
  input: SummarizeAttendanceTrendsInput
): Promise<SummarizeAttendanceTrendsOutput> {
  return summarizeAttendanceTrendsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeAttendanceTrendsPrompt',
  input: {schema: SummarizeAttendanceTrendsInputSchema},
  output: {schema: SummarizeAttendanceTrendsOutputSchema},
  prompt: `You are an AI assistant that summarizes attendance trends for a class.

  Analyze the following attendance data for class ID {{{classId}}}:
  {{{attendanceData}}}

  Provide a concise summary of the attendance trends, highlighting any potential issues or patterns.
  Make sure to mention the overall attendance rate, any fluctuations, and possible reasons for these trends.
  Make your response is easy to understand for instructors to identify potential issues.
  `,
});

const summarizeAttendanceTrendsFlow = ai.defineFlow(
  {
    name: 'summarizeAttendanceTrendsFlow',
    inputSchema: SummarizeAttendanceTrendsInputSchema,
    outputSchema: SummarizeAttendanceTrendsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

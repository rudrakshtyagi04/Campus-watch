// src/ai/flows/predict-student-absences.ts
'use server';
/**
 * @fileOverview Predicts student absences based on historical data.
 *
 * - predictStudentAbsences - Predicts student absences.
 * - PredictStudentAbsencesInput - The input type for the predictStudentAbsences function.
 * - PredictStudentAbsencesOutput - The return type for the predictStudentAbsences function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PredictStudentAbsencesInputSchema = z.object({
  studentId: z.string().describe('The ID of the student.'),
  historicalAttendanceData: z
    .string()
    .describe(
      'Historical attendance data for the student, including dates and attendance status.'
    ),
  classSchedule: z.string().describe('The student’s class schedule.'),
  knownStudentCircumstances: z
    .string()
    .describe(
      'Any known circumstances about the student that might affect attendance.'
    ),
});
export type PredictStudentAbsencesInput = z.infer<
  typeof PredictStudentAbsencesInputSchema
>;

const PredictStudentAbsencesOutputSchema = z.object({
  predictedAbsences: z
    .string()
    .describe(
      'A prediction of the student’s future absences, including dates and reasons.'
    ),
  riskLevel: z
    .string()
    .describe(
      'The risk level of the student’s future absences (e.g., low, medium, high).'
    ),
  recommendations: z
    .string()
    .describe(
      'Recommendations for how to support the student and improve their attendance.'
    ),
});
export type PredictStudentAbsencesOutput = z.infer<
  typeof PredictStudentAbsencesOutputSchema
>;

export async function predictStudentAbsences(
  input: PredictStudentAbsencesInput
): Promise<PredictStudentAbsencesOutput> {
  return predictStudentAbsencesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'predictStudentAbsencesPrompt',
  input: {schema: PredictStudentAbsencesInputSchema},
  output: {schema: PredictStudentAbsencesOutputSchema},
  prompt: `You are an AI assistant that predicts student absences based on historical data.

  Given the following information about a student, predict their future absences, assess their risk level, and provide recommendations for how to support them.

  Student ID: {{{studentId}}}
  Historical Attendance Data: {{{historicalAttendanceData}}}
  Class Schedule: {{{classSchedule}}}
  Known Student Circumstances: {{{knownStudentCircumstances}}}

  Respond in the following format:

  Predicted Absences: <list of predicted absences, including dates and reasons>
  Risk Level: <risk level of future absences (e.g., low, medium, high)>
  Recommendations: <recommendations for how to support the student and improve their attendance>`,
});

const predictStudentAbsencesFlow = ai.defineFlow(
  {
    name: 'predictStudentAbsencesFlow',
    inputSchema: PredictStudentAbsencesInputSchema,
    outputSchema: PredictStudentAbsencesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

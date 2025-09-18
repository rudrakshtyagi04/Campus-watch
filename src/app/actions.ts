'use server';

import { predictStudentAbsences } from '@/ai/flows/predict-student-absences';
import { z } from 'zod';

const PredictionStateSchema = z.object({
  predictedAbsences: z.string().optional(),
  riskLevel: z.string().optional(),
  recommendations: z.string().optional(),
  error: z.string().optional(),
});
export type PredictionState = z.infer<typeof PredictionStateSchema>;

const formSchema = z.object({
  studentId: z.string().min(1, 'Please select a student.'),
});

export async function getAbsencePrediction(
  prevState: PredictionState,
  formData: FormData
): Promise<PredictionState> {
  const validatedFields = formSchema.safeParse({
    studentId: formData.get('studentId'),
  });

  if (!validatedFields.success) {
    return {
      error: 'Invalid student ID.',
    };
  }

  try {
    const result = await predictStudentAbsences({
      studentId: validatedFields.data.studentId,
      historicalAttendanceData:
        'Sample data: 85% attendance over the last 30 days, with absences on Mondays.',
      classSchedule: 'Mon/Wed/Fri 10am-11:30am',
      knownStudentCircumstances: 'Student works part-time in the evenings.',
    });
    return result;
  } catch (e) {
    console.error(e);
    return {
      error: 'Failed to generate prediction. Please try again.',
    };
  }
}

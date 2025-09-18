'use server';
/**
 * @fileOverview A flow for recognizing students in a classroom photo.
 *
 * - recognizeStudents - A function that handles the student recognition process.
 * - RecognizeStudentsInput - The input type for the recognizeStudents function.
 * - RecognizeStudentsOutput - The return type for the recognizeStudents function.
 */

import { ai } from '@/ai/genkit';
import { classes, allStudents } from '@/lib/data';
import { z } from 'genkit';

const RecognizeStudentsInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a classroom, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  classId: z.string().describe('The ID of the class.'),
});
export type RecognizeStudentsInput = z.infer<typeof RecognizeStudentsInputSchema>;

const RecognizeStudentsOutputSchema = z.object({
  present: z.array(z.string()).describe('The names of the students present in the photo.'),
  absent: z.array(z.string()).describe('The names of the students absent from the photo.'),
});
export type RecognizeStudentsOutput = z.infer<typeof RecognizeStudentsOutputSchema>;

export async function recognizeStudents(
  input: RecognizeStudentsInput
): Promise<RecognizeStudentsOutput> {
  return recognizeStudentsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recognizeStudentsPrompt',
  input: {
    schema: z.object({
      photoDataUri: z.string(),
      studentList: z.array(z.string()),
    }),
  },
  output: {
    schema: z.object({
      present: z.array(z.string()),
    }),
  },
  prompt: `You are an AI assistant for a smart classroom. Your task is to identify which students from the provided list are present in the classroom photo.

Analyze the image and compare the faces with the names in the student list. Only include students who are clearly visible in the photo.

Student List:
{{#each studentList}}
- {{{this}}}
{{/each}}

Photo:
{{media url=photoDataUri}}

Respond with a list of present students.`,
});


const recognizeStudentsFlow = ai.defineFlow(
  {
    name: 'recognizeStudentsFlow',
    inputSchema: RecognizeStudentsInputSchema,
    outputSchema: RecognizeStudentsOutputSchema,
  },
  async ({ classId, photoDataUri }) => {
    const classInfo = classes.find(c => c.id === classId);
    const studentList = classInfo ? classInfo.students.map(s => s.name) : allStudents.map(s => s.name);
    
    const { output } = await prompt({
      photoDataUri,
      studentList,
    });
    
    if (!output) {
      throw new Error('Failed to get a response from the AI model.');
    }

    const presentStudents = output.present;
    const absentStudents = studentList.filter(name => !presentStudents.includes(name));

    return {
      present: presentStudents,
      absent: absentStudents,
    };
  }
);
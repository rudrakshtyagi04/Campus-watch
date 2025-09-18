import { config } from 'dotenv';
config();

import '@/ai/flows/summarize-attendance-trends.ts';
import '@/ai/flows/predict-student-absences.ts';
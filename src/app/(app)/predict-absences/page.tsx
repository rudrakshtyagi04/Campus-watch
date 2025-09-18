'use client';

import { useActionState, useFormStatus } from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Wand2, AlertCircle } from 'lucide-react';
import { allStudents } from '@/lib/data';
import { getAbsencePrediction, PredictionState } from '@/app/actions';
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from '@/components/ui/alert';
import { Skeleton } from '@/components/ui/skeleton';
import DashboardHeader from '@/components/dashboard/header';

const initialState: PredictionState = {};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full sm:w-auto">
      {pending ? 'Predicting...' : 'Predict Absences'}
    </Button>
  );
}

function PredictionResult({ state }: { state: PredictionState }) {
  const { pending } = useFormStatus();

  if (pending) {
    return (
      <CardContent className="space-y-4 pt-4">
        <Skeleton className="h-4 w-1/4" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-1/4" />
        <Skeleton className="h-4 w-1/2" />
        <Skeleton className="h-4 w-1/4" />
        <Skeleton className="h-4 w-3/4" />
      </CardContent>
    );
  }

  const hasPrediction =
    state.predictedAbsences || state.riskLevel || state.recommendations;

  if (state.error) {
    return (
      <CardContent className="pt-4">
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{state.error}</AlertDescription>
        </Alert>
      </CardContent>
    );
  }

  if (hasPrediction) {
    return (
      <CardContent className="space-y-4 pt-4 text-sm">
        {state.riskLevel && (
          <div>
            <h4 className="font-semibold">Risk Level</h4>
            <p className="text-muted-foreground">{state.riskLevel}</p>
          </div>
        )}
        {state.predictedAbsences && (
          <div>
            <h4 className="font-semibold">Predicted Absences</h4>
            <p className="text-muted-foreground">{state.predictedAbsences}</p>
          </div>
        )}
        {state.recommendations && (
          <div>
            <h4 className="font-semibold">Recommendations</h4>
            <p className="text-muted-foreground">{state.recommendations}</p>
          </div>
        )}
      </CardContent>
    );
  }

  return null;
}

export default function AbsencePredictionPage() {
  const [state, formAction] = useActionState(
    getAbsencePrediction,
    initialState
  );

  return (
    <div className="flex h-svh flex-col">
      <DashboardHeader />
      <main className="flex-1 overflow-y-auto p-4 md:p-8">
        <Card>
          <form action={formAction}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Wand2 className="h-5 w-5" />
                Absence Prediction
              </CardTitle>
              <CardDescription>
                Use AI to predict potential student absences. Select a student
                to get started.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Select name="studentId" required>
                <SelectTrigger className="max-w-md">
                  <SelectValue placeholder="Select a student" />
                </SelectTrigger>
                <SelectContent>
                  {allStudents.map((student) => (
                    <SelectItem key={student.id} value={student.id}>
                      {student.name} - {student.id}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </CardContent>
            <CardFooter className="flex justify-end">
              <SubmitButton />
            </CardFooter>
            <PredictionResult state={state} />
          </form>
        </Card>
      </main>
    </div>
  );
}

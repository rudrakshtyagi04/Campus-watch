'use client';

import { takeAttendance } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { allStudents } from '@/lib/data';
import type { Student } from '@/lib/types';
import { AlertCircle, Camera, Check, CircleX } from 'lucide-react';
import { useParams } from 'next/navigation';
import { useEffect, useRef, useState, useActionState } from 'react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

type AttendanceResult = {
  present: string[];
  absent: string[];
  error?: string;
};

const initialState: AttendanceResult = { present: [], absent: [], error: undefined };

export default function AttendancePage() {
  const { id: classId } = useParams();
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const { toast } = useToast();
  const [state, formAction, isPending] = useActionState(takeAttendance, initialState);
  const [presentStudents, setPresentStudents] = useState<Student[]>([]);
  const [absentStudents, setAbsentStudents] = useState<Student[]>([]);

  useEffect(() => {
    const getCameraPermission = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        setHasCameraPermission(true);

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (error) {
        console.error('Error accessing camera:', error);
        setHasCameraPermission(false);
        toast({
          variant: 'destructive',
          title: 'Camera Access Denied',
          description: 'Please enable camera permissions in your browser settings to use this feature.',
        });
      }
    };

    getCameraPermission();

    return () => {
      if (videoRef.current && videoRef.current.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [toast]);
  
  useEffect(() => {
    if (state.error) {
      toast({
        variant: 'destructive',
        title: 'Error taking attendance',
        description: state.error,
      });
    }
    if (state.present.length > 0 || state.absent.length > 0) {
      setPresentStudents(allStudents.filter(s => state.present.includes(s.name)));
      setAbsentStudents(allStudents.filter(s => state.absent.includes(s.name)));
    }
  }, [state, toast]);

  const handleTakeAttendance = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const context = canvas.getContext('2d');
      if (context) {
        context.drawImage(video, 0, 0, canvas.width, canvas.height);
        const dataUri = canvas.toDataURL('image/jpeg');
        const formData = new FormData();
        formData.append('photoDataUri', dataUri);
        if (typeof classId === 'string') {
          formData.append('classId', classId);
        }
        formAction(formData);
      }
    }
  };

  return (
    <div className="container mx-auto p-4 md:p-8">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Camera className="h-6 w-6" />
            Take Attendance
          </CardTitle>
          <CardDescription>
            Use facial recognition to take attendance for your class.
            Point the camera at your students and click the button below.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="relative">
            <video ref={videoRef} className="w-full aspect-video rounded-md bg-muted" autoPlay muted />
            <canvas ref={canvasRef} className="hidden" />
            {hasCameraPermission === false && (
              <Alert variant="destructive" className="mt-4">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Camera Access Required</AlertTitle>
                <AlertDescription>
                  Please allow camera access in your browser settings to use this feature.
                </AlertDescription>
              </Alert>
            )}
          </div>
          <Button onClick={handleTakeAttendance} disabled={isPending || hasCameraPermission !== true} className="w-full">
            {isPending ? 'Processing...' : 'Take Attendance'}
          </Button>

          { (state.present.length > 0 || state.absent.length > 0) && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
              <div>
                <h3 className="font-bold text-lg flex items-center gap-2 mb-2"><Check className="text-green-500"/> Present Students</h3>
                <ul className='list-disc pl-5'>
                  {presentStudents.map(student => (
                    <li key={student.id}>{student.name}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-bold text-lg flex items-center gap-2 mb-2"><CircleX className="text-red-500" /> Absent Students</h3>
                <ul className='list-disc pl-5'>
                  {absentStudents.map(student => (
                    <li key={student.id}>{student.name}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
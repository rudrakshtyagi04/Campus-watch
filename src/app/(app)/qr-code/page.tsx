'use client';

import { useState, useEffect } from 'react';
import { QRCodeCanvas } from 'qrcode.react';
import {
  Card,
  CardContent,
  CardDescription,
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
import { Button } from '@/components/ui/button';
import { QrCode, Download } from 'lucide-react';
import { classes } from '@/lib/data';
import DashboardHeader from '@/components/dashboard/header';

export default function QrCodePage() {
  const [selectedClass, setSelectedClass] = useState(classes[0].id);
  const [qrValue, setQrValue] = useState('');
  const [countdown, setCountdown] = useState(30);

  const generateQrValue = (classId: string) => {
    return JSON.stringify({
      classId,
      timestamp: Date.now(),
      validUntil: Date.now() + 30000,
    });
  };

  useEffect(() => {
    setQrValue(generateQrValue(selectedClass));
    setCountdown(30);

    const interval = setInterval(() => {
      setCountdown(prevCountdown => {
        if (prevCountdown <= 1) {
          setQrValue(generateQrValue(selectedClass));
          return 30;
        }
        return prevCountdown - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [selectedClass]);

  const downloadQrCode = () => {
    const canvas = document.querySelector('#qr-code-canvas') as HTMLCanvasElement;
    if (canvas) {
      const pngUrl = canvas
        .toDataURL('image/png')
        .replace('image/png', 'image/octet-stream');
      let downloadLink = document.createElement('a');
      downloadLink.href = pngUrl;
      downloadLink.download = `${selectedClass}-attendance-qr.png`;
      document.body.appendChild(downloadLink);
      downloadLink.click();
      document.body.removeChild(downloadLink);
    }
  };

  return (
    <div className="flex h-svh flex-col">
      <DashboardHeader />
      <main className="flex-1 overflow-y-auto p-4 md:p-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <QrCode className="h-6 w-6" />
              QR Code Attendance
            </CardTitle>
            <CardDescription>
              Generate a unique QR code for students to scan and mark their
              attendance. The code refreshes periodically.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center gap-6">
            <div className="flex flex-col sm:flex-row items-center gap-4 w-full max-w-md">
                <Select value={selectedClass} onValueChange={setSelectedClass}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a class" />
                  </SelectTrigger>
                  <SelectContent>
                    {classes.map(c => (
                      <SelectItem key={c.id} value={c.id}>
                        {c.name} ({c.id})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Button onClick={downloadQrCode} variant="outline" className='w-full sm:w-auto'>
                  <Download className="mr-2 h-4 w-4" />
                  Download
                </Button>
            </div>
            
            {qrValue && (
              <div className="p-6 bg-muted rounded-lg inline-block">
                <QRCodeCanvas
                  id="qr-code-canvas"
                  value={qrValue}
                  size={256}
                  bgColor={'#F0F2FF'}
                  fgColor={'#3F51B5'}
                  level={'H'}
                  includeMargin={true}
                />
              </div>
            )}
            <p className="text-muted-foreground">
              QR code refreshes in <span className="font-bold text-primary">{countdown}</span> seconds.
            </p>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}

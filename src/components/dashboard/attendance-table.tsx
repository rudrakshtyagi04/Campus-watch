'use client';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import { FileDown, CheckCircle, XCircle, Clock } from 'lucide-react';
import { classes } from '@/lib/data';
import type { AttendanceStatus } from '@/lib/types';
import React, { useEffect, useState } from 'react';
import { DatePicker } from '../ui/date-picker';
import { format } from 'date-fns';

const statusConfig: {
  [key in AttendanceStatus]: {
    variant: 'default' | 'secondary' | 'destructive';
    icon: React.ElementType;
    label: string;
  };
} = {
  present: {
    variant: 'default',
    icon: CheckCircle,
    label: 'Present',
  },
  late: { variant: 'secondary', icon: Clock, label: 'Late' },
  absent: { variant: 'destructive', icon: XCircle, label: 'Absent' },
};

export default function AttendanceTable() {
  const [mounted, setMounted] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  useEffect(() => setMounted(true), []);

  const selectedDateString = selectedDate ? format(selectedDate, 'yyyy-MM-dd') : format(new Date(), 'yyyy-MM-dd');


  if (!mounted) {
    return (
    <Card>
      <CardHeader className="flex flex-row items-center gap-4">
        <div className="flex-1">
          <CardTitle>Attendance</CardTitle>
          <CardDescription>
            Live attendance status for classes in session.
          </CardDescription>
        </div>
        <DatePicker date={selectedDate} setDate={setSelectedDate} />
        <Button size="sm" variant="outline">
          <FileDown className="mr-2 h-4 w-4" />
          Export CSV
        </Button>
      </CardHeader>
      <CardContent>
        <div className="animate-pulse">
            <div className="h-10 bg-muted rounded-md w-full mb-4"></div>
            <div className="space-y-2">
                <div className="h-12 bg-muted rounded-md w-full"></div>
                <div className="h-12 bg-muted rounded-md w-full"></div>
                <div className="h-12 bg-muted rounded-md w-full"></div>
                <div className="h-12 bg-muted rounded-md w-full"></div>
            </div>
        </div>
      </CardContent>
    </Card>
    )
  }

  return (
    <Card>
      <CardHeader className="flex flex-col md:flex-row items-start md:items-center gap-4">
        <div className="flex-1">
          <CardTitle>Attendance</CardTitle>
          <CardDescription>
            Attendance status for your classes.
          </CardDescription>
        </div>
        <div className='flex items-center gap-2'>
            <DatePicker date={selectedDate} setDate={setSelectedDate} />
            <Button size="sm" variant="outline">
            <FileDown className="mr-2 h-4 w-4" />
            Export CSV
            </Button>
        </div>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue={classes[0].id}>
          <TabsList className="grid w-full grid-cols-3">
            {classes.map((c) => (
              <TabsTrigger key={c.id} value={c.id}>
                {c.id}
              </TabsTrigger>
            ))}
          </TabsList>
          {classes.map((c) => (
            <TabsContent key={c.id} value={c.id} className="mt-4">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Student</TableHead>
                    <TableHead className='hidden sm:table-cell'>ID</TableHead>
                    <TableHead className="text-right">Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {c.students.map((student) => {
                    const status = student.attendance[selectedDateString] || 'absent';
                    const config = statusConfig[status];
                    return (
                      <TableRow key={student.id}>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <Avatar>
                              <AvatarImage
                                src={student.avatarUrl}
                                alt={student.name}
                                data-ai-hint="person"
                              />
                              <AvatarFallback>
                                {student.name.charAt(0)}
                              </AvatarFallback>
                            </Avatar>
                            <span className="font-medium">{student.name}</span>
                          </div>
                        </TableCell>
                        <TableCell className="hidden sm:table-cell text-muted-foreground">
                          {student.id}
                        </TableCell>
                        <TableCell className="text-right">
                          <Badge variant={config.variant} className="capitalize">
                            <config.icon className="mr-1 h-3 w-3" />
                            {config.label}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </TabsContent>
          ))}
        </Tabs>
      </CardContent>
    </Card>
  );
}

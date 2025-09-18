import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { notifications } from '@/lib/data';
import { Bell, Send } from 'lucide-react';

export default function NotificationsPanel() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Bell className="h-5 w-5" />
          Attendance Alerts
        </CardTitle>
        <CardDescription>
          Students with notable attendance patterns.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {notifications.map((notification) => (
            <div key={notification.id} className="flex items-start gap-4">
              <Avatar className="h-10 w-10 border">
                <AvatarImage
                  src={`https://picsum.photos/seed/${notification.studentId}/40/40`}
                  alt={notification.studentName}
                  data-ai-hint="person"
                />
                <AvatarFallback>
                  {notification.studentName.charAt(0)}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <p className="font-semibold">{notification.studentName}</p>
                <p className="text-sm text-muted-foreground">
                  {notification.message} Rate: {notification.attendanceRate}%
                </p>
              </div>
              <Button variant="ghost" size="icon" className="shrink-0">
                <Send className="h-4 w-4" />
                <span className="sr-only">Notify Advisor</span>
              </Button>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

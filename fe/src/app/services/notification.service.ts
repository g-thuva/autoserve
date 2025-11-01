import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class NotificationService {
  notifications = signal<Array<{ id: number; text: string; data?: any }>>([]);
  unreadCount = signal(0);

  add(text: string, data?: any){
    const id = Date.now();
    const next = [...this.notifications(), { id, text, data }];
    this.notifications.set(next);
    const newCount = this.unreadCount() + 1;
    this.unreadCount.set(newCount);
    console.log('NotificationService: Added notification', { text, id, count: newCount, total: next.length });
    return id;
  }

  clear(){
    this.notifications.set([]);
    this.unreadCount.set(0);
  }

  markAllRead(){ this.unreadCount.set(0); }
}



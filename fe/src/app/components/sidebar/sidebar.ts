import { Component, computed, inject, AfterViewInit, ViewChild, ElementRef } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatBadgeModule } from '@angular/material/badge';
import { NotificationService } from '../../services/notification.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule, MatListModule, MatIconModule, MatBadgeModule],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css',
})
export class Sidebar implements AfterViewInit {
  private notificationsSvc = inject(NotificationService);
  unreadCount = computed(() => this.notificationsSvc.unreadCount());
  @ViewChild('notifIcon', { static: false }) notifIcon?: ElementRef<HTMLElement>;

  ngAfterViewInit() {
    // Ensure aria-hidden is false for the notification icon with badge
    setTimeout(() => {
      const icon = this.notifIcon?.nativeElement;
      if (icon) {
        icon.setAttribute('aria-hidden', 'false');
        // Watch for changes and keep it false
        const observer = new MutationObserver(() => {
          if (icon.getAttribute('aria-hidden') === 'true') {
            icon.setAttribute('aria-hidden', 'false');
          }
        });
        observer.observe(icon, { attributes: true, attributeFilter: ['aria-hidden'] });
      }
    }, 0);
  }
}

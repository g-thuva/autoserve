import { Component, computed, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatButtonModule } from '@angular/material/button';
import { MatBadgeModule } from '@angular/material/badge';
import { NotificationService } from '../../services/notification.service';
import { MockData } from '../../services/mock-data';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { NotificationDialog } from '../notification-dialog/notification-dialog';

@Component({
	selector: 'app-navbar',
	standalone: true,
	imports: [
		CommonModule,
		RouterModule,
		MatToolbarModule,
		MatIconModule,
		MatMenuModule,
		MatButtonModule,
		MatBadgeModule,
		MatDialogModule
	],
	template: `<mat-toolbar color="primary" class="navbar">
  <div class="brand" routerLink="/dashboard">AutoServeX</div>
  <span class="spacer"></span>

  <button mat-icon-button [matBadge]="unreadCount()" matBadgeColor="warn" [matMenuTriggerFor]="notifMenu" aria-label="Notifications">
    <mat-icon [attr.aria-hidden]="false">notifications</mat-icon>
  </button>
  <mat-menu #notifMenu="matMenu" class="notif-menu">
    <div class="notif-header">Notifications</div>
    <button mat-menu-item *ngFor="let n of notifications" (click)="onNotificationClick(n)">{{ n.text }}</button>
    <button mat-menu-item *ngIf="!notifications.length" disabled>No notifications</button>
  </mat-menu>

  <button mat-icon-button routerLink="/dashboard" aria-label="Chatbot">
    <mat-icon>chat</mat-icon>
  </button>

  <button mat-button [matMenuTriggerFor]="profileMenu" class="avatar-btn">
    <img class="avatar" src="https://i.pravatar.cc/32" alt="profile">
  </button>
  <mat-menu #profileMenu="matMenu">
    <button mat-menu-item>Logout</button>
  </mat-menu>
</mat-toolbar>`,
	styleUrl: './navbar.css',
})
export class Navbar {
	private notificationsSvc = inject(NotificationService);
	private mock = inject(MockData);
    private dialog = inject(MatDialog);

	get notifications(){ return this.notificationsSvc.notifications(); }
	unreadCount = computed(() => this.notificationsSvc.unreadCount());

	onNotificationClick(n: { id: number; text: string; data?: any }){
		this.notificationsSvc.markAllRead();
		const apptId = n.data?.appointmentId as number | undefined;
		if (!apptId){ return; }
		// Check appointment status before opening dialog
		this.mock.getAppointment(apptId).subscribe({
			next: (a) => {
				const status = (a?.status || '').toLowerCase();
				const isProcessed = status === 'accepted' || status === 'rejected';
				// Always open dialog, but it will show status if already processed
				const ref = this.dialog.open(NotificationDialog, { data: n.data });
				ref.afterClosed().subscribe((res) => {
					if (!res?.action || isProcessed) return;
					const accept = res.action === 'accept';
					this.mock.updateAppointmentStatus(apptId, accept ? 'Accepted' : 'Rejected').subscribe({
						next: () => {
							if (accept){
								const vehicle = n.data?.vehicleLabel || 'Vehicle';
								const type = n.data?.vehicleType || 'Sedan';
								const eta = n.data?.returnDate || '';
								this.mock.addOngoingService({ vehicle, type, progress: 0, status: 'In Progress', eta });
							}
						},
						error: () => {}
					});
				});
			},
			error: () => {
				// If fetch fails, still open dialog but might not show status correctly
				const ref = this.dialog.open(NotificationDialog, { data: n.data });
				ref.afterClosed().subscribe((res) => {
					if (!res?.action) return;
					const accept = res.action === 'accept';
					this.mock.updateAppointmentStatus(apptId, accept ? 'Accepted' : 'Rejected').subscribe({
						next: () => {
							if (accept){
								const vehicle = n.data?.vehicleLabel || 'Vehicle';
								const type = n.data?.vehicleType || 'Sedan';
								const eta = n.data?.returnDate || '';
								this.mock.addOngoingService({ vehicle, type, progress: 0, status: 'In Progress', eta });
							}
						},
						error: () => {}
					});
				});
			}
		});
	}
}

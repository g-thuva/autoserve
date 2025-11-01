import { Routes } from '@angular/router';
import { Dashboard } from './pages/dashboard/dashboard';
import { BookService } from './pages/book-service/book-service';
import { Services } from './pages/services/services';
import { PastOrders } from './pages/past-orders/past-orders';
import { MyVehicles } from './pages/my-vehicles/my-vehicles';
import { RequestModification } from './pages/request-modification/request-modification';
import { PaymentDetails } from './pages/payment-details/payment-details';
import { NotificationsPage } from './pages/notifications/notifications';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: Dashboard, title: 'AutoServeX | Dashboard' },
  { path: 'book-service', component: BookService, title: 'AutoServeX | Book Service' },
  { path: 'services', component: Services, title: 'AutoServeX | My Bookings' },
  { path: 'my-vehicles', component: MyVehicles, title: 'AutoServeX | My Vehicles' },
  { path: 'past-orders', component: PastOrders, title: 'AutoServeX | Past Orders' },
  { path: 'request-modification', component: RequestModification, title: 'AutoServeX | Request Modification' },
  { path: 'payment-details', component: PaymentDetails, title: 'AutoServeX | Payment Details' },
  { path: 'notifications', component: NotificationsPage, title: 'AutoServeX | Notifications' },
  { path: '**', redirectTo: 'dashboard' }
];

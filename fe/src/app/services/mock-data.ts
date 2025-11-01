import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MockData {
  private vehiclesKey = 'autoservex:vehicles';
  private readonly API_BASE = 'http://localhost:5015/api';

  private readVehicles(): Array<{ id: string; name: string; model: string; year: number; regNumber: string; type: string; color?: string }>{
    try {
      const raw = localStorage.getItem(this.vehiclesKey);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      // Normalize old entries missing new fields
      const list: any[] = Array.isArray(parsed) ? parsed : [];
      return list.map(v => ({
        id: v.id,
        name: v.name,
        model: v.model,
        year: Number(v.year) || new Date().getFullYear(),
        regNumber: v.regNumber || 'UNKNOWN',
        type: v.type || 'Sedan',
        color: v.color || ''
      }));
    } catch {
      return [];
    }
  }

  private writeVehicles(list: Array<{ id: string; name: string; model: string; year: number; regNumber: string; type: string; color?: string }>): void {
    localStorage.setItem(this.vehiclesKey, JSON.stringify(list));
  }
  getSummary(): Observable<{ total: number; completed: number; pending: number }>{
    return of({ total: 0, completed: 0, pending: 0 });
  }

  private ongoingServicesSubject = new BehaviorSubject<Array<{ vehicle: string; type: string; progress: number; status: string; eta: string }>>([]);
  getOngoingServices(): Observable<Array<{ vehicle: string; type: string; progress: number; status: string; eta: string }>>{
    return this.ongoingServicesSubject.asObservable();
  }
  addOngoingService(item: { vehicle: string; type: string; progress: number; status: string; eta: string }){
    const curr = this.ongoingServicesSubject.getValue();
    this.ongoingServicesSubject.next([...curr, item]);
  }

  getServices(): Observable<Array<{ id: string; vehicle: string; type: string; status: 'Scheduled' | 'In Progress' | 'Completed'; date: string }>>{
    return of([]);
  }

  getPastOrders(): Observable<Array<{ id: string; vehicle: string; type: string; completedOn: string }>>{
    return of([]);
  }

  getPayments(): Observable<Array<{ date: string; amount: number; method: string; status: 'Paid' | 'Pending' }>>{
    return of([]);
  }

  getAvailableServices(): Observable<Array<{ id: string; name: string; description: string; price: number; duration: string; icon: string }>>{
    // Prices in LKR
    return of([
      { id: 'oil-change', name: 'Oil Change', description: 'Full engine oil replacement with quality oil and filter', price: 6500, duration: '30 min', icon: 'oil_barrel' },
      { id: 'full-service', name: 'Full Service', description: 'Complete vehicle inspection and servicing', price: 22000, duration: '2 hours', icon: 'build' },
      { id: 'battery', name: 'Battery Replacement', description: 'Car battery replacement with testing', price: 28000, duration: '45 min', icon: 'battery_charging_full' },
      { id: 'wheel-alignment', name: 'Wheel Alignment', description: 'Wheel alignment and balancing', price: 8500, duration: '1 hour', icon: 'settings_backup_restore' },
      { id: 'brake', name: 'Brake Service', description: 'Brake pad replacement and fluid check', price: 18000, duration: '1.5 hours', icon: 'security' },
      { id: 'ac-service', name: 'AC Service', description: 'AC cleaning, gas refill and service', price: 12000, duration: '1 hour', icon: 'ac_unit' },
      { id: 'detailing', name: 'Car Detailing', description: 'Complete interior and exterior detailing', price: 15000, duration: '3 hours', icon: 'car_repair' },
      { id: 'inspection', name: 'Vehicle Inspection', description: 'Comprehensive vehicle health check', price: 4500, duration: '45 min', icon: 'assignment' }
    ]);
  }

  constructor(private http: HttpClient) {}

  getMyVehicles(): Observable<Array<{ id: number; name: string; model: string; year: number; regNumber: string; type: string; color?: string }>>{
    return this.http.get<Array<{ id: number; name: string; model: string; year: number; regNumber: string; type: string; color?: string }>>(`${this.API_BASE}/vehicles`);
  }

  addVehicle(v: { name: string; model: string; year: number; regNumber: string; type: string; color?: string }): Observable<any>{
    return this.http.post(`${this.API_BASE}/vehicles`, v);
  }

  updateVehicle(v: { id: number; name: string; model: string; year: number; regNumber: string; type: string; color?: string }): Observable<any>{
    return this.http.put(`${this.API_BASE}/vehicles/${v.id}`, v);
  }

  deleteVehicle(id: number): Observable<any>{
    return this.http.delete(`${this.API_BASE}/vehicles/${id}`);
  }

  createAppointment(payload: any): Observable<any>{
    return this.http.post(`${this.API_BASE}/appointments`, payload);
  }

  getAppointments(): Observable<Array<any>>{
    return this.http.get<Array<any>>(`${this.API_BASE}/appointments`);
  }
  getAppointment(id: number): Observable<any>{
    return this.http.get<any>(`${this.API_BASE}/appointments/${id}`);
  }

  updateAppointmentStatus(id: number, status: 'Requested' | 'Accepted' | 'Rejected'){
    return this.http.put(`${this.API_BASE}/appointments/${id}/status`, { status });
  }
}

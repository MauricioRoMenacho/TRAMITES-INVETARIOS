import { Routes } from '@angular/router';
import { HealthComponent } from './pages/health/health';

export const routes: Routes = [
    { path: 'health', component: HealthComponent },
    { path: 'home', component: HealthComponent },
    { path: 'create-storage', component: HealthComponent },
    { path: 'create-items', component: HealthComponent },
    { path: 'list-items', component: HealthComponent },
    { path: 'request-item', component: HealthComponent },
    { path: '', redirectTo: 'home', pathMatch: 'full' }
];

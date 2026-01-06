import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PanelMenuModule } from 'primeng/panelmenu'; // Asegúrate de tener esto

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, PanelMenuModule], // Y esto
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  items = [
    { label: 'Home', icon: 'pi pi-home', routerLink: '/home' },
    {
      label: 'Inventory',
      icon: 'pi pi-box',
      items: [
        { label: 'Create Storage', icon: 'pi pi-plus', routerLink: '/create-storage' },
        { label: 'Create Items', icon: 'pi pi-plus', routerLink: '/create-items' },
        { label: 'List Items', icon: 'pi pi-list', routerLink: '/list-items' }
      ]
    },
    { label: 'Request Item', icon: 'pi pi-shopping-cart', routerLink: '/request-item' }
  ];
}
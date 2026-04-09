import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {
  PoMenuItem,
  PoMenuModule,
  PoPageModule,
  PoToolbarModule
} from '@po-ui/ng-components';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    PoToolbarModule,
    RouterOutlet,
    PoMenuModule,
    PoPageModule
  ],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {

  menuItemSelected: string = 'Menu';

  menus: Array<PoMenuItem> = [
    { label: 'Controle de Estoque', link: '/estoque', icon: 'po-icon-stock' },
    { label: 'Cadastro de Produtos', link: '/produtos', icon: 'po-icon-plus' }
  ];

  printMenuAction(menu: PoMenuItem) {
    this.menuItemSelected = menu.label;
  }

  private onClick() {
    alert('Clicked in menu item');
  }
}

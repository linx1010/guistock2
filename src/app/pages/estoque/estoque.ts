import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PoTableModule, PoTableColumn } from '@po-ui/ng-components';
import { EstoqueService, ItemEstoque } from './estoque.service';

@Component({
  selector: 'app-estoque',
  standalone: true,
  imports: [CommonModule, PoTableModule],
  templateUrl: './estoque.html',
  styleUrls: ['./estoque.scss']
})
export class Estoque implements OnInit {

  columns: Array<PoTableColumn> = [
    { property: 'codigo', label: 'Código', width: '10%' },
    { property: 'descricao', label: 'Descrição' },
    { property: 'quantidade', label: 'Qtd', type: 'number', width: '10%' },
    { property: 'minimo', label: 'Mínimo', type: 'number', width: '10%' },
    { property: 'local', label: 'Local', width: '10%' }
  ];

  itens: ItemEstoque[] = [];

  constructor(private service: EstoqueService) {}

  ngOnInit() {
    this.itens = this.service.getItens();
  }
}

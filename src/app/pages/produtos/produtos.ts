import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PoTableModule, PoTableColumn, PoButtonModule } from '@po-ui/ng-components';
import { ProdutosService, Produto } from './produtos.service';

@Component({
  selector: 'app-produtos',
  standalone: true,
  imports: [CommonModule, PoTableModule, PoButtonModule],
  templateUrl: './produtos.html',
  styleUrls: ['./produtos.scss']
})
export class Produtos implements OnInit {

  produtos: Produto[] = [];

  constructor(private service: ProdutosService) {}

  columns: Array<PoTableColumn> = [
    { property: 'id', label: 'ID', width: '10%' },
    { property: 'nome', label: 'Nome' },
    { property: 'categoria', label: 'Categoria' },
    { property: 'preco', label: 'Preço', type: 'currency' },

    {
      property: 'ativo',
      label: 'Status',
      type: 'label',
      labels: [
        { value: 'true', label: 'Ativo', color: 'green' },
        { value: 'false', label: 'Inativo', color: 'red' }
      ]
    },

    {
      property: 'acoes',
      label: 'Ações',
      type: 'icon',
      sortable: false,
      icons: [
        {
          icon: 'an an-pencil',
          tooltip: 'Editar',
          action: (item: Produto) => this.editarProduto(item),
          value: 'editar'
        },
        {
          icon: 'an an-eye-slash',
          tooltip: 'Desativar',
          action: (item: Produto) => this.desativarProduto(item),
          value: 'desativar'
        }
      ]
    }
  ];

  ngOnInit() {
    this.produtos = this.service.getProdutos();
  }

  adicionarProduto() {
    console.log('Adicionar produto');
    // this.router.navigate(['/produtos/novo']);
  }

  editarProduto(item: Produto) {
    console.log('Editar produto:', item);
    // this.router.navigate(['/produtos/editar', item.id]);
  }

  desativarProduto(item: Produto) {
    console.log('Desativar produto:', item);
    // this.service.desativar(item.id);
  }
}

import { Injectable } from '@angular/core';

export interface Produto {
  id: number;
  nome: string;
  categoria: string;
  preco: number;
  ativo: string;   // PO-UI usa string para labels
  acoes: string[];   // TEM QUE SER STRING para PO-UI renderizar ícones
}

@Injectable({
  providedIn: 'root'
})
export class ProdutosService {

  getProdutos(): Produto[] {
    return [
      { id: 1, nome: 'Furadeira Bosch', categoria: 'Ferramentas', preco: 399.90, ativo: 'true',  acoes: ['editar', 'desativar']},
      { id: 2, nome: 'Chave de Fenda Tramontina', categoria: 'Ferramentas', preco: 19.90,  ativo: 'true',  acoes: ['editar', 'desativar']},
      { id: 3, nome: 'Martelo Aço', categoria: 'Ferramentas', preco: 29.90,  ativo: 'false', acoes: ['editar', 'desativar']},
      { id: 4, nome: 'Serra Circular', categoria: 'Máquinas',    preco: 899.00, ativo: 'true',  acoes: ['editar', 'desativar']}
    ];
  }
}

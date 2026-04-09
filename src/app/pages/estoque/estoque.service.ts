import { Injectable } from '@angular/core';

export interface ItemEstoque {
  codigo: string;
  descricao: string;
  quantidade: number;
  minimo: number;
  local: string;
}

@Injectable({
  providedIn: 'root'
})
export class EstoqueService {

  getItens(): ItemEstoque[] {
    return [
      { codigo: 'P001', descricao: 'Parafuso 10mm', quantidade: 120, minimo: 50, local: 'A1' },
      { codigo: 'P002', descricao: 'Arruela 8mm', quantidade: 40, minimo: 100, local: 'A2' },
      { codigo: 'P003', descricao: 'Porca 12mm', quantidade: 300, minimo: 80, local: 'B1' },
      { codigo: 'P004', descricao: 'Chapa Aço 2mm', quantidade: 15, minimo: 20, local: 'C3' }
    ];
  }
}

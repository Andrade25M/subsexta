import { Injectable } from '@angular/core';
import { Fruta } from './fruta';

@Injectable({
  providedIn: 'root'
})
export class FrutaService {
  private frutas: Fruta[] = [];
  private nextId = 1;

  listar(): Fruta[] {
    return this.frutas;
  }

  adicionar(nome: string) {
    const fruta: Fruta = { id: this.nextId++, nome: nome.trim(), consumida: false };
    this.frutas.push(fruta);
  }

  remover(id: number) {
    this.frutas = this.frutas.filter(f => f.id !== id);
  }

  marcarConsumida(id: number) {
    const f = this.frutas.find(x => x.id === id);
    if (f) {
      f.consumida = !f.consumida;
    }
  }
}

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FrutaService } from './fruta.service';
import { Fruta } from './fruta';

@Component({
  selector: 'app-lista-frutas',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="container">
      <h2>Lista de Frutas ({{ frutas.length }})</h2>

      @if (frutas.length === 0) {
        <p>Nenhuma fruta cadastrada</p>
      }

      <ul>
        @for (f of frutas; track f.id) {
          <li>
            <span [style.textDecoration]="f.consumida ? 'line-through' : 'none'">
              {{ f.nome }}
            </span>
            <button (click)="remover(f.id)">Remover</button>
            <button (click)="concluir(f.id)">
              {{ f.consumida ? 'Desmarcar' : 'Consumir' }}
            </button>
          </li>
        }
      </ul>

      <p>
        <a [routerLink]="['/']">Voltar ao cadastro</a>
      </p>
    </div>
  `
})
export class ListaFrutasComponent {
  frutas: Fruta[] = [];

  constructor(private service: FrutaService) {
    this.frutas = this.service.listar();
  }

  remover(id: number) {
    this.service.remover(id);
    this.frutas = this.service.listar();
  }

  concluir(id: number) {
    this.service.marcarConsumida(id);
    this.frutas = this.service.listar();
  }
}

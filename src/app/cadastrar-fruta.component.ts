import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { FrutaService } from './fruta.service';

@Component({
  selector: 'app-cadastrar-fruta',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="container">
      <h2>Cadastrar Fruta</h2>
      <form (ngSubmit)="cadastrar()">
        <label for="nome">Nome:</label>
        <input id="nome" name="nome" [(ngModel)]="nome" required />
        <button type="submit">Cadastrar</button>
      </form>

      <p>
        <a [routerLink]="['/lista']">Ir para a lista de frutas</a>
      </p>
    </div>
  `
})
export class CadastrarFrutaComponent {
  nome = '';

  constructor(private service: FrutaService) {}

  cadastrar() {
    if (!this.nome.trim()) return;
    this.service.adicionar(this.nome);
    this.nome = '';
  }
}

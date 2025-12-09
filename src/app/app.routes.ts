import { Routes } from '@angular/router';
import { CadastrarFrutaComponent } from './cadastrar-fruta.component';
import { ListaFrutasComponent } from './lista-frutas.component';

export const routes: Routes = [
	{ path: '', component: CadastrarFrutaComponent },
	{ path: 'lista', component: ListaFrutasComponent }
];

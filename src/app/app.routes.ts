import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home';
import { CategoriasComponent } from './pages/categorias/categorias';
import { ReceitasComponent } from './pages/receitas/receitas';
import { ReceitaDetalheComponent } from './pages/receita-detalhe/receita-detalhe';
import { CadastrarReceitaComponent } from './pages/cadastrar-receitas/cadastrar-receita';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'categorias', component: CategoriasComponent },
  { path: 'categoria/:id', component: ReceitasComponent },
  { path: 'receita/:id', component: ReceitaDetalheComponent },
  {path: 'cadastrar-receita',component: CadastrarReceitaComponent}

];

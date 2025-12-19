import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Receita } from '../../models/receita.model';
import { ReceitasService } from '../../services/receitas';

@Component({
  selector: 'app-cadastrar-receita',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './cadastrar-receita.html',
  styleUrls: ['./cadastrar-receita.css']
})
export class CadastrarReceitaComponent {

  receita: Receita = {
    id: '',
    nome: '',
    categoria: 0,
    imagem: '',
    descricao: ''
  };

  constructor(private receitasService: ReceitasService) {}

  salvar() {
    // validação correta
    if (
      this.receita.nome.trim() !== '' &&
      this.receita.categoria > 0 &&
      this.receita.imagem.trim() !== '' &&
      this.receita.descricao.trim() !== ''
    ) {
      this.receitasService.adicionarReceita(this.receita);

      alert('Receita cadastrada com sucesso!');

      // limpa o formulário
      this.receita = {
        id: '',
        nome: '',
        categoria: 0,
        imagem: '',
        descricao: ''
      };
    } else {
      alert('Preencha todos os campos!');
    }
  }
}

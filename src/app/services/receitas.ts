import { Injectable } from '@angular/core';
import { Receita } from '../models/receita.model';

@Injectable({
  providedIn: 'root'
})
export class ReceitasService {

  private storageKey = 'receitas';

  private receitas: Receita[] = [
    {
      id: '1',
      nome: 'Peru de Natal',
      categoria: 1,
      imagem: 'assets/images/peru.jpg',
      descricao: 'Peru assado tradicional de Natal.'
    },
    {
      id: '2',
      nome: 'Chester Assado',
      categoria: 1,
      imagem: 'assets/images/chester.jpg',
      descricao: 'Chester suculento ao forno.'
    }
  ];

  constructor() {
    const dadosSalvos = localStorage.getItem(this.storageKey);
    if (dadosSalvos) {
      this.receitas = JSON.parse(dadosSalvos);
    } else {
      this.salvarNoStorage();
    }
  }

  private salvarNoStorage() {
    localStorage.setItem(this.storageKey, JSON.stringify(this.receitas));
  }

  getReceitas(): Receita[] {
    return this.receitas;
  }

  getReceitaPorId(id: string): Receita | undefined {
    return this.receitas.find(r => r.id === id);
  }

  adicionarReceita(receita: Receita) {
    const novaReceita: Receita = {
      ...receita,
      id: Date.now().toString()
    };

    this.receitas.push(novaReceita);
    this.salvarNoStorage();
  }

  removerReceita(id: string) {
    this.receitas = this.receitas.filter(r => r.id !== id);
    this.salvarNoStorage();
  }
}

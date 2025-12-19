import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-receita-detalhe',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './receita-detalhe.html',
  styleUrls: ['./receita-detalhe.css']
})
export class ReceitaDetalheComponent {

  receitaId!: number;

receitas = [
  {
    id: 1,
    nome: 'Peru de Natal',
    imagem: 'https://i.pinimg.com/736x/c6/1f/d5/c61fd57888a71f34c8780d81bc560c53.jpg',
    ingredientes: ['1 peru', 'Alho', 'Sal', 'Manteiga', 'Ervas'],
    preparo: 'Tempere o peru, leve ao forno e asse por aproximadamente 2 horas.',
    tempo: '2 horas',
    rendimento: '8 porções'
  },
  {
    id: 2,
    nome: 'Chester Assado',
    imagem: 'https://i.pinimg.com/736x/70/01/94/700194d97e4a832b5cb6ea8210c4b9f4.jpg',
    ingredientes: ['1 chester', 'Ervas', 'Sal', 'Manteiga'],
    preparo: 'Tempere o chester e asse até dourar.',
    tempo: '1h30',
    rendimento: '6 porções'
  },
  {
    id: 3,
    nome: 'Vinho Quente',
    imagem: 'https://i.pinimg.com/736x/eb/d4/46/ebd4460c7f49b2c50b063da84aa0286a.jpg',
    ingredientes: ['Vinho tinto', 'Açúcar', 'Limão', 'Canela', 'Cravo'],
    preparo: 'Aqueça todos os ingredientes sem ferver.',
    tempo: '15 minutos',
    rendimento: '6 copos'
  },
  {
    id: 4,
    nome: 'Rabanada',
    imagem: 'https://i.pinimg.com/736x/50/31/84/503184e43a828ba786d5efb4b868297f.jpg',
    ingredientes: ['Pão francês', 'Leite', 'Leite condensado', 'Ovo', 'Canela'],
    preparo: 'Passe o pão no leite e no ovo, frite e polvilhe canela.',
    tempo: '20 minutos',
    rendimento: '10 unidades'
  },
  {
    id: 5,
    nome: 'Bolinha de Queijo',
    imagem: 'https://i.pinimg.com/736x/34/58/69/34586933277cb218674c0fa8dcaed517.jpg',
    ingredientes: ['Queijo', 'Farinha', 'Ovo', 'Sal'],
    preparo: 'Misture, modele e frite.',
    tempo: '20 minutos',
    rendimento: '15 unidades'
  },
  {
    id: 6,
    nome: 'Canapés',
    imagem: 'https://i.pinimg.com/736x/2e/3e/db/2e3edb9ed612ef34d0008d15751a16b3.jpg',
    ingredientes: ['Pão', 'Patês', 'Queijo'],
    preparo: 'Monte os canapés e sirva.',
    tempo: '15 minutos',
    rendimento: '10 unidades'
  },
  {
    id: 7,
    nome: 'Tender Natalino',
    imagem: 'https://i.pinimg.com/736x/98/35/74/983574e7e5a20afb7d5917b33b5f67b1.jpg',
    ingredientes: ['Tender', 'Mel', 'Mostarda', 'Cravo'],
    preparo: 'Asse o tender pincelando o molho agridoce.',
    tempo: '1h30',
    rendimento: '8 porções'
  },
  {
    id: 8,
    nome: 'Salpicão',
    imagem: 'https://i.pinimg.com/736x/7c/07/de/7c07de0151ef34f56ab1c547394a139c.jpg',
    ingredientes: ['Frango', 'Maionese', 'Cenoura', 'Milho', 'Batata palha'],
    preparo: 'Misture tudo e finalize com batata palha.',
    tempo: '30 minutos',
    rendimento: '6 porções'
  },
  {
    id: 9,
    nome: 'Pavê de Chocolate',
    imagem: 'https://i.pinimg.com/736x/3c/47/07/3c47078c49d111005525d422266b778d.jpg',
    ingredientes: ['Chocolate', 'Biscoito', 'Leite', 'Creme'],
    preparo: 'Monte em camadas e leve à geladeira.',
    tempo: '1 hora',
    rendimento: '8 porções'
  },
  {
    id: 10,
    nome: 'Ponche Natalino',
    imagem: 'https://i.pinimg.com/736x/e3/b4/a1/e3b4a1843a28b91bad571ac1b9396e14.jpg',
    ingredientes: ['Suco de frutas', 'Especiarias', 'Gelo'],
    preparo: 'Misture tudo e sirva gelado.',
    tempo: '10 minutos',
    rendimento: '6 copos'
  },
  {
    id: 11,
    nome: 'Empadinhas',
    imagem: 'https://i.pinimg.com/736x/b7/f7/23/b7f723e637cb0b652fec4134a72ada0e.jpg',
    ingredientes: ['Massa', 'Frango', 'Requeijão'],
    preparo: 'Recheie e asse até dourar.',
    tempo: '40 minutos',
    rendimento: '12 unidades'
  },
  {
    id: 12,
    nome: 'Batida de Vinho',
    imagem: 'https://i.pinimg.com/736x/9f/6b/f0/9f6bf08907442c90f18b1b67a67f4f02.jpg',
    ingredientes: ['Vinho', 'Leite condensado', 'Gelo'],
    preparo: 'Bata tudo no liquidificador.',
    tempo: '5 minutos',
    rendimento: '4 copos'
  },
  {
    id: 13,
    nome: 'Arroz de Forno',
    imagem: 'https://i.pinimg.com/736x/23/8b/33/238b33706a0ac58efd4ebd39d196ad58.jpg',
    ingredientes: ['Arroz', 'Presunto', 'Queijo', 'Molho'],
    preparo: 'Misture tudo e leve ao forno.',
    tempo: '40 minutos',
    rendimento: '6 porções'
  },
  {
    id: 14,
    nome: 'Bacalhau à Gomes de Sá',
    imagem: 'https://i.pinimg.com/736x/02/37/8a/02378a17cb5dd5c992278c0e72fcda5b.jpg',
    ingredientes: ['Bacalhau', 'Batata', 'Cebola', 'Ovos', 'Azeitona'],
    preparo: 'Monte em camadas e leve ao forno.',
    tempo: '1 hora',
    rendimento: '6 porções'
  },
  {
    id: 15,
    nome: 'Sangria de Frutas',
    imagem: 'https://i.pinimg.com/736x/e4/75/69/e47569df4e326500d3e0e4fe74daa82c.jpg',
    ingredientes: ['Vinho tinto', 'Frutas', 'Soda'],
    preparo: 'Misture tudo e sirva gelado.',
    tempo: '10 minutos',
    rendimento: '6 copos'
  },
  {
    id: 16,
    nome: 'Clericot',
    imagem: 'https://i.pinimg.com/736x/5b/fa/1b/5bfa1bc93ed9ba63715e95217364aa39.jpg',
    ingredientes: ['Vinho branco', 'Frutas', 'Gelo'],
    preparo: 'Misture e sirva.',
    tempo: '10 minutos',
    rendimento: '6 copos'
  },
  {
    id: 17,
    nome: 'Gin Tônica com Especiarias',
    imagem: 'https://i.pinimg.com/736x/f8/6d/c8/f86dc8c71fca243b74340d2bcc75af49.jpg',
    ingredientes: ['Gin', 'Água tônica', 'Especiarias'],
    preparo: 'Monte o drink e sirva.',
    tempo: '5 minutos',
    rendimento: '1 copo'
  },
  {
    id: 18,
    nome: 'Panetone Recheado',
    imagem: 'https://i.pinimg.com/736x/0a/22/81/0a228189cd7b5c5da0090cbb1f15be2b.jpg',
    ingredientes: ['Panetone', 'Recheio doce'],
    preparo: 'Recheie e sirva.',
    tempo: '15 minutos',
    rendimento: '8 fatias'
  },
  {
    id: 19,
    nome: 'Manjar de Coco com Ameixa',
    imagem: 'https://i.pinimg.com/736x/eb/28/98/eb28980c5f870630990e7c7371d9e462.jpg',
    ingredientes: ['Leite de coco', 'Açúcar', 'Ameixa'],
    preparo: 'Prepare o creme e sirva com calda.',
    tempo: '1 hora',
    rendimento: '6 porções'
  },
  {
    id: 20,
    nome: 'Torta de Nozes',
    imagem: 'https://i.pinimg.com/736x/02/51/fa/0251fa93e3cf285ebb26a4a0cee3d780.jpg',
    ingredientes: ['Nozes', 'Massa', 'Creme'],
    preparo: 'Asse a torta até dourar.',
    tempo: '50 minutos',
    rendimento: '8 fatias'
  },
  {
    id: 21,
    nome: 'Mousse de Maracujá ou Limão',
    imagem: 'https://i.pinimg.com/736x/2f/8f/9f/2f8f9ff21ed25b6513b133797433d8e0.jpg',
    ingredientes: ['Leite condensado', 'Suco', 'Creme de leite'],
    preparo: 'Bata tudo e leve à geladeira.',
    tempo: '30 minutos',
    rendimento: '6 porções'
  },
  {
    id: 22,
    nome: 'Tábua de Frios Natalina',
    imagem: 'https://i.pinimg.com/736x/70/c5/4c/70c54cfa448831054fdb82bee4de3eac.jpg',
    ingredientes: ['Queijos', 'Salames', 'Uvas', 'Nozes'],
    preparo: 'Monte a tábua e sirva.',
    tempo: '15 minutos',
    rendimento: '4 pessoas'
  },
  {
    id: 23,
    nome: 'Damascos Recheados',
    imagem: 'https://i.pinimg.com/736x/14/9b/b8/149bb8e2281d2889d126bfd4ee911217.jpg',
    ingredientes: ['Damascos', 'Cream cheese', 'Nozes'],
    preparo: 'Recheie e sirva.',
    tempo: '10 minutos',
    rendimento: '12 unidades'
  },
  {
    id: 24,
    nome: 'Bolinho de Bacalhau',
    imagem: 'https://i.pinimg.com/736x/30/a4/52/30a45269d16046d161326a4f55f33fc1.jpg',
    ingredientes: ['Bacalhau', 'Batata', 'Ovo', 'Farinha'],
    preparo: 'Modele e frite.',
    tempo: '30 minutos',
    rendimento: '20 unidades'
  }
];


  receita: any;

  comentarios: string[] = [];
  novoComentario: string = '';

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    this.receitaId = Number(this.route.snapshot.paramMap.get('id'));
    this.receita = this.receitas.find(r => r.id === this.receitaId);

    const comentariosSalvos = localStorage.getItem(
      `comentarios-receita-${this.receitaId}`
    );

    if (comentariosSalvos) {
      this.comentarios = JSON.parse(comentariosSalvos);
    }
  }

  adicionarComentario() {
    if (this.novoComentario.trim() !== '') {
      this.comentarios.push(this.novoComentario);
      this.salvarComentarios();
      this.novoComentario = '';
    }
  }

  apagarComentario(index: number) {
    this.comentarios.splice(index, 1);
    this.salvarComentarios();
  }

  salvarComentarios() {
    localStorage.setItem(
      `comentarios-receita-${this.receitaId}`,
      JSON.stringify(this.comentarios)
    );
  }
}

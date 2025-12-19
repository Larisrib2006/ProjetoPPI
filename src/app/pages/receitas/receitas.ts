import { Component } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-receitas',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './receitas.html',
  styleUrls: ['./receitas.css']
})
export class ReceitasComponent {

  categoriaId!: number;

  receitas = [
    {
      id: 1,
      nome: 'Peru de Natal',
      categoria: 1,
      imagem: 'https://i.pinimg.com/736x/c6/1f/d5/c61fd57888a71f34c8780d81bc560c53.jpg',
    },
    {
      id: 2,
      nome: 'Chester Assado',
      categoria: 1,
      imagem: 'https://i.pinimg.com/736x/70/01/94/700194d97e4a832b5cb6ea8210c4b9f4.jpg',
    },
    {
      id: 3,
      nome: 'Vinho Quente',
      categoria: 2,
      imagem: 'https://i.pinimg.com/736x/eb/d4/46/ebd4460c7f49b2c50b063da84aa0286a.jpg',
    },
    {
      id: 4,
      nome: 'Rabanada',
      categoria: 3,
      imagem: 'https://i.pinimg.com/736x/50/31/84/503184e43a828ba786d5efb4b868297f.jpg',
    },
    {
  id: 5,
  nome: 'Bolinha de Queijo',
  categoria: 4,
  imagem: 'https://i.pinimg.com/736x/34/58/69/34586933277cb218674c0fa8dcaed517.jpg'
},
{
  id: 6,
  nome: 'Canapés',
  categoria: 4,
  imagem: 'https://i.pinimg.com/736x/2e/3e/db/2e3edb9ed612ef34d0008d15751a16b3.jpg'
},
{
  id: 7,
  nome: 'Tender Natalino',
  categoria: 1,
  imagem: 'https://i.pinimg.com/736x/98/35/74/983574e7e5a20afb7d5917b33b5f67b1.jpg',
  descricao: 'Tender assado com molho agridoce, tradicional nas ceias.'
},
{
  id: 8,
  nome: 'Salpicão',
  categoria: 1,
  imagem: 'https://i.pinimg.com/736x/7c/07/de/7c07de0151ef34f56ab1c547394a139c.jpg',
  descricao: 'Salpicão de frango cremoso com legumes.'
},
{
  id: 9,
  nome: 'Pavê de Chocolate',
  categoria: 3,
  imagem: 'https://i.pinimg.com/736x/3c/47/07/3c47078c49d111005525d422266b778d.jpg',
  descricao: 'Pavê clássico de chocolate para sobremesa.'
},
{
  id: 10,
  nome: 'Ponche Natalino',
  categoria: 2,
  imagem: 'https://i.pinimg.com/736x/e3/b4/a1/e3b4a1843a28b91bad571ac1b9396e14.jpg',
  descricao: 'Bebida refrescante de frutas com especiarias.'
},
{
  id: 11,
  nome: 'Empadinhas',
  categoria: 4,
  imagem: 'https://i.pinimg.com/736x/b7/f7/23/b7f723e637cb0b652fec4134a72ada0e.jpg',
  descricao: 'Empadinhas assadas de frango.'
},
{
  id: 12,
  nome: 'batida de vinho',
  categoria: 2,
  imagem: 'https://i.pinimg.com/736x/9f/6b/f0/9f6bf08907442c90f18b1b67a67f4f02.jpg',
  descricao: 'Bebida refrescante com especiarias.'
},
{
  id: 13,
  nome: 'arroz de forno',
  categoria: 1,
  imagem: 'https://i.pinimg.com/736x/23/8b/33/238b33706a0ac58efd4ebd39d196ad58.jpg',
  descricao: 'arroz bem recheado.'
},
{
  id: '14',
  nome: 'Bacalhau à Gomes de Sá',
  categoria: 1,
  imagem: 'https://i.pinimg.com/736x/02/37/8a/02378a17cb5dd5c992278c0e72fcda5b.jpg',
  descricao: 'Lascas de bacalhau cozidas com batatas, cebolas, ovos e azeitonas.'
},
{
  id: '15',
  nome: 'Sangria de Frutas:',
  categoria: 2,
  imagem: 'https://i.pinimg.com/736x/e4/75/69/e47569df4e326500d3e0e4fe74daa82c.jpg',
  descricao: 'Mistura de vinho tinto, frutas picadas, soda e um toque de conhaque.'
},
{
  id: '16',
  nome: 'Clericot',
  categoria: 2,
  imagem: 'https://i.pinimg.com/736x/5b/fa/1b/5bfa1bc93ed9ba63715e95217364aa39.jpg',
  descricao: 'Versão refrescante com vinho branco ou espumante e frutas tropicais.'
},
{
  id: '17',
  nome: 'Gin Tônica com Especiarias',
  categoria: 2,
  imagem: 'https://i.pinimg.com/736x/f8/6d/c8/f86dc8c71fca243b74340d2bcc75af49.jpg',
  descricao: 'Gin decorado com zimbro, alecrim e fatias de maçã ou canela.'
},
{
  id: '18',
  nome: 'Panetone Recheado',
  categoria: 3,
  imagem: 'https://i.pinimg.com/736x/0a/22/81/0a228189cd7b5c5da0090cbb1f15be2b.jpg',
  descricao: 'O pão clássico servido com sorvete ou recheios de brigadeiro e trufa.'
},
{
  id: '19',
  nome: 'Manjar de Coco com Ameixa',
  categoria: 3,
  imagem: 'https://i.pinimg.com/736x/eb/28/98/eb28980c5f870630990e7c7371d9e462.jpg',
  descricao: 'Sobremesa branca e leve com calda de ameixas pretas.'
},
{
  id: '20',
  nome: 'Torta de Nozes',
  categoria: 3,
  imagem: 'https://i.pinimg.com/736x/02/51/fa/0251fa93e3cf285ebb26a4a0cee3d780.jpg',
  descricao: 'Massa crocante ou bolo com creme de nozes e cobertura de chantilly.'
},
{
  id: '21',
  nome: 'Mousse de Maracujá ou Limão',
  categoria: 3,
  imagem: 'https://i.pinimg.com/736x/2f/8f/9f/2f8f9ff21ed25b6513b133797433d8e0.jpg',
  descricao: 'Opções cítricas para equilibrar o paladar após uma refeição farta.'
},
{
  id: '22',
  nome: 'Tábua de Frios Natalina',
  categoria: 4,
  imagem: 'https://i.pinimg.com/736x/70/c5/4c/70c54cfa448831054fdb82bee4de3eac.jpg',
  descricao: 'Mix de queijos (brie, gouda), salames, uvas e nozes',
},
{
  id: '23',
  nome: 'Damascos recheados',
  categoria: 4,
  imagem: 'https://i.pinimg.com/736x/14/9b/b8/149bb8e2281d2889d126bfd4ee911217.jpg',
  descricao: 'Frutos secos recheados com cream cheese e um pedaço de noz por cima',
},
{
  id: '24',
  nome: 'Bolinho de Bacalhau',
  categoria: 4,
  imagem: 'https://i.pinimg.com/736x/30/a4/52/30a45269d16046d161326a4f55f33fc1.jpg',
  descricao: 'O clássico petisco frito, crocante por fora e macio por dentro.',
},



  ];

  receitasFiltradas: any[] = [];

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    this.categoriaId = Number(this.route.snapshot.paramMap.get('id'));

    this.receitasFiltradas = this.receitas.filter(
      r => r.categoria === this.categoriaId
    );
  }
}

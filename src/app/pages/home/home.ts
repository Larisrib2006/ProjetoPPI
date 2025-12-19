import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class HomeComponent implements OnInit {

  dias!: number;
  horas!: number;

  ngOnInit() {
    this.atualizarContador();
    setInterval(() => {
      this.atualizarContador();
    }, 1000);
  }

  atualizarContador() {
    const agora = new Date();
    const natal = new Date(agora.getFullYear(), 11, 25, 0, 0, 0);

    const diferenca = natal.getTime() - agora.getTime();

    if (diferenca > 0) {
      this.dias = Math.floor(diferenca / (1000 * 60 * 60 * 24));
      this.horas = Math.floor(
        (diferenca % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
      );
    } else {
      this.dias = 0;
      this.horas = 0;
    }
  }
}

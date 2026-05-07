import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-calculadora',
  imports: [FormsModule],
  templateUrl: './calculadora.html',
  styleUrl: './calculadora.css',
})
export class Calculadora {
 // Atributos
  resultado = 0;
  numero1 = 0;
  numero2 = 0;
// Metodos
  sumar(){
    this.resultado = this.numero1 + this.numero2;
  }

  restar(){
    this.resultado = this.numero1 - this.numero2;
  }

  multiplicar(){
    this.resultado = this.numero1 * this.numero2;
  }

  dividir(){
    if (this.numero2 != 0){
      this.resultado = this.numero1 / this.numero2;
    } else {
      alert("No se puede dividir entre cero"); // No se puede dividir entre cero
    }
  }
}

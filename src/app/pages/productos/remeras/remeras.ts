import { Component } from '@angular/core';
import { Product } from '../../../models/product';
import { CommonModule } from '@angular/common'

@Component({
  selector: 'app-remeras',
  imports: [CommonModule],
  templateUrl: './remeras.html',
  styleUrl: './remeras.css',
})
export class Remeras {
  public infoRemeras: Product[];

  constructor() {
    this.infoRemeras = [
      /* remeras */
      {
        id: "10",
        titulo: "Remera Star",
        precio: "$25.000",
        img: "https://i.etsystatic.com/32680154/r/il/ecaa7e/7289208539/il_794xN.7289208539_gfoe.jpg",
        descripcion: "«Ratas al revés es estrella» - Camiseta unisex de ratas."
      },
      {
        id: "11",
        titulo: "Remera Paloma",
        precio: "$25.000",
        img: "https://i.etsystatic.com/32680154/r/il/a75a16/7241250200/il_794xN.7241250200_k525.jpg",
        descripcion: "Si hago travesuras una vez, las haré todas - Camiseta unisex de paloma"
      },
      {
        id: "12",
        titulo: "Remera Paloma con Ansiedad",
        precio: "$25.000",
        img: "https://i.etsystatic.com/32192509/r/il/ad0e4d/6990035914/il_794xN.6990035914_815f.jpg",
        descripcion: "No lucho contra la ansiedad, soy bueno en eso - camiseta unisex de paloma"
      },
    ]
  }
  ProductosSeleccionado: any = null;
  /**
   * 
   * @description metodo para ver más información de un producto. 
   * recibe como parametro un producto de tipo "any" y  lo asignna a la variable "productoSelecionado"
   */
  verMas(producto: any) {
    this.ProductosSeleccionado = producto;
  }

  //mensaje de error para deshabilitar el botón comprar
  mensajeError() {
    alert("falla al redireccionar");
  }
}
//variable para obtener los datos de un producto o una tarjeta selecionada
//any--> NO va tener restriccion y admite cualquier tipo






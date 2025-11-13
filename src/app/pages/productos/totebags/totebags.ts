import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Product } from '../../../models/product';

@Component({
  selector: 'app-totebags',
  imports: [CommonModule],
  templateUrl: './totebags.html',
  styleUrl: './totebags.css',
})
export class Totebags {
  public infoTote:Product[];

  constructor(){
    this.infoTote=[
        /* tote bags */
      {
        id: "1",
        titulo: "Tote Bag Lectora",
        precio: "$15.000",
        img: "https://i.etsystatic.com/5578585/r/il/20e799/2881327168/il_794xN.2881327168_kbkw.jpg",
        descripcion: " Bolso literario de material resistente para llevar libros.\nRegalo ideal para amantes de los libros"
      },
      {
        id: "2",
        titulo: "Tote Bag Romantica",
        precio: "$15.000",
        img: "https://i.etsystatic.com/19141667/r/il/acc897/7069726550/il_794xN.7069726550_pcyz.jpg",
        descripcion: "Bolso literario de material resistente para llevar libros.\nRegalo ideal para amantes de los libros"
      },
      {
        id: "3",
        titulo: "Tote Bag Club de Libros",
        precio: "$15.000",
        img: "https://i.etsystatic.com/60849048/r/il/ad0c02/7173828619/il_794xN.7173828619_5p1k.jpg",
        descripcion: "Bolso literario de material resistente para llevar libros.\nRegalo ideal para amantes de los libros"
      },
      {
        id: "4",
        titulo: "Tote Bag Charlie",
        precio: "$15.000",
        img: "https://i.etsystatic.com/19141667/r/il/676b2b/7140335219/il_794xN.7140335219_62f0.jpg",
        descripcion: " Bolso literario de material resistente para llevar libros.\nRegalo ideal para amantes de los libros"
      },
      {
        id: "5",
        titulo: "Tote Bag Es un Buen Dia Para Leer",
        precio: "$15.000",
        img: "https://i.etsystatic.com/19141667/r/il/3d3b8d/7117617043/il_794xN.7117617043_ars3.jpg",
        descripcion: "Bolso literario de material resistente para llevar libros.\nRegalo ideal para amantes de los libros"
      },
      {
        id: "6",
        titulo: "Tote Bag Minimalista",
        precio: "$15.000",
        img: "https://i.etsystatic.com/19141667/r/il/124b53/7117864789/il_794xN.7117864789_47do.jpg",
        descripcion: "Bolso literario de material resistente para llevar libros.\nRegalo ideal para amantes de los libros"
      },
    
    ]
  }
  //variable para obtener los datos de un producto o una tarjeta selecionada
  //any--> NO va tener restriccion y admite cualquier tipo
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

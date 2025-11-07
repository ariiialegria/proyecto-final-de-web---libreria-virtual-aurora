import { Component } from '@angular/core';
import { Product } from '../../models/product';
import { CommonModule } from '@angular/common'

@Component({
  selector: 'app-novedades',
  imports: [CommonModule],
  templateUrl: './novedades.html',
  styleUrl: './novedades.css',
})
export class Novedades {
  public infoNovedades: Product[];

  constructor() {
    this.infoNovedades = [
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
      /* marca paginas */
      {
        id: "7",
        titulo: "Marca Páginas de Gatito",
        precio: "$5.000",
        img: "https://i.etsystatic.com/18414603/r/il/7bf958/6962615621/il_794xN.6962615621_la2y.jpg",
        descripcion: "Marcapáginas de gato negro asomado, bonito regalo para amantes de los libros, accesorio de lectura para libros, diarios y cuadernos."
      },
       {
        id: "8",
        titulo: "Marca Página Patita",
        precio: "$5.000",
        img: "https://i.etsystatic.com/24347631/r/il/bb46a0/5696070193/il_794xN.5696070193_5xo8.jpg",
        descripcion: "Marcador de recorte de pata de gato impreso en 3D"
      },
       {
        id: "9",
        titulo: "Anillo de Lectura",
        precio: "$5.000",
        img: "https://i.etsystatic.com/11729344/r/il/316ea7/3676857068/il_794xN.3676857068_dkxb.jpg",
        descripcion: "Portapáginas de madera hecho a mano: anillo de lectura - Regalo para amantes de los libros"
      },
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
}

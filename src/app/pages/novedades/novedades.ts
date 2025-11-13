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
     {
        id: "1",
        titulo: "QUE QUEDARA DE NOSOTROS",
        autor: "Eduardo Sacheri",
        precio: "$40.000",
        img: "https://acdn-us.mitiendanube.com/stores/004/088/117/products/736882-e0857f80b2c2780da517607967364059-640-0.webp",
        descripcion: "Guerra de Malvinas de 1982, profundizando en el día a día de los soldados en el campo de batalla. Los personajes, algunos ya presentados en Demasiado lejos, enfrentan las adversidades del conflicto como el frío, el miedo y las privaciones, y exploran la complejidad de los sentimientos humanos en una situación límite, como la valentía, la solidaridad, la nobleza y el egoísmo. "
      },
      {
        id: "2",
        titulo: "LAS INDIGNAS",
        autor: "Agustina Bazterrica",
        precio: "$30.000",
        img: "https://acdn-us.mitiendanube.com/stores/004/088/117/products/709161-513de15b0ba0349b6717402019388148-1024-1024.webp",
        descripcion: "Una distopía sobre el fanatismo y el control religioso, ambientada en una sociedad que sacrifica mujeres en nombre de la fe."
      },
      {
        id: "3",
        titulo: "NACI PARA CORRER",
        autor: "Franco Colapinto",
        precio: "$20.000",
        img: "https://acdn-us.mitiendanube.com/stores/004/088/117/products/736853-1245cde4bacf2155e417607966894621-640-0.webp",
        descripcion: "Franco Colapinto, el primer piloto argentino que llega a la Fórmula 1 en más de veinte años, cuenta su historia en primera persona"
      },
      {
        id: "4",
        titulo: "LA MUERTE AJENA",
        autor: "Claudia Piñeiro",
        precio: "$30.000",
        img: "https://acdn-us.mitiendanube.com/stores/004/088/117/products/729474-0bc546e1d9b457307417455269481654-1024-1024.webp",
        descripcion: "La muerte ajena de Claudia Piñeiro es un thriller que narra la historia de Verónica Balda, una periodista que, al enterarse de la caída de una joven desde un edificio de lujo, descubre que la víctima es su hermana desconocida"
      },
      {
        id: "5",
        titulo: "TAYLOR SWIFT. UN DIARIO SWIFTIE",
        autor: "Laia Lopez / Marcos Bueno",
        precio: "$28.000",
        img: "https://acdn-us.mitiendanube.com/stores/004/088/117/products/718227-671cbd04697e9cc1ae17275686820109-1024-1024.webp",
        descripcion: "Un recorrido ilustrado por la carrera de Taylor Swift, con espacios para escribir, reflexionar y conectar con su música."
      },
      {
        id: "6",
        titulo: "CADÁVER EXQUISITO",
        autor: "Agustina Bazterrica",
        precio: "$38.000",
        img: "https://acdn-us.mitiendanube.com/stores/004/088/117/products/686368-c92782456cc0eebf1a17277351557296-1024-1024.webp",
        descripcion: "Una distopía cruda y poética donde la autora reflexiona sobre los límites de la humanidad, el consumo y la violencia sistemática."
    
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
   mensajeError() {
    alert("falla al redireccionar");
  }
}

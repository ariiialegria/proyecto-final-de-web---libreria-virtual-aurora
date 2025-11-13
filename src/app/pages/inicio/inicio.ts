import { Component } from '@angular/core';
import { Product } from '../../models/product';
import { CommonModule } from '@angular/common'
@Component({
  selector: 'app-inicio',
  imports: [CommonModule],
  templateUrl: './inicio.html',
  styleUrl: './inicio.css',
})
export class Inicio {
  public infoInicio: Product[];

  constructor() {
    this.infoInicio = [
      {
        id: "1",
        titulo: "DEMASIADO LEJOS",
        autor:"Eduardo Sacheri",
        precio: "$35.000",
        img: "https://acdn-us.mitiendanube.com/stores/004/088/117/products/727497-27620767c279373bc617398524815995-1024-1024.webp",
        descripcion: " Eduardo Sacheri se centra en la Guerra de Malvinas desde la perspectiva de la gente común en Buenos Aires y el Gran Buenos Aires, explorando cómo la euforia inicial por la recuperación de las islas se transforma en desolación y miedo"
      },
       {
        id: "2",
        titulo: "LAS INDIGNAS",
        autor:"Agustina Bazterrica",
        precio: "$30.000",
        img: "https://acdn-us.mitiendanube.com/stores/004/088/117/products/709161-513de15b0ba0349b6717402019388148-1024-1024.webp",
        descripcion: "Las indignas es una novela distópica de Agustina Bazterrica ambientada en un mundo devastado por catástrofes ambientales. La historia se desarrolla dentro de la Casa de la Hermandad Sagrada, un culto religioso que tortura y sacrifica a mujeres en nombre de la iluminación, controladas por una Hermana Superior y una deidad oculta conocida solo como Él."
      },
       {
        id: "3",
        titulo: "LAS CHICAS NO LLORAN",
        autor:"Olivia Gallo",
        precio: "$25.000",
        img: "https://acdn-us.mitiendanube.com/stores/004/088/117/products/668476-ee24c2a3c6fbde89cc17292995159531-1024-1024.webp",
        descripcion: "Las chicas no lloran es un libro de cuentos de Olivia Gallo que explora la adolescencia y la juventud a través de la experiencia de jóvenes, centrándose en temas como el primer amor, la amistad, la familia y la búsqueda de identidad."
      },
       {
        id: "4",
        titulo: "ALMENDRA",
        autor:"Won-Pyung Sohn",
        precio: "$32.000",
        img: "https://acdn-us.mitiendanube.com/stores/004/088/117/products/686340-30126086ee893ebe5a17277350913741-1024-1024.webp",
        descripcion: "Almendra es una novela de Won-Pyung Sohn que narra la historia de Yunjae, un adolescente que sufre de alexitimia, una condición que le impide reconocer y expresar sus emociones. Su vida cambia drásticamente tras un ataque que deja a su madre en estado vegetativo y a su abuela muerta, obligándolo a vivir solo y a hacerse cargo de una librería"
      },
       {
        id: "5",
        titulo: "TAYLOR SWIFT. UN DIARIO SWIFTIE",
        autor:"Laia Lopez / Marcos Bueno",
        precio: "$28.000",
        img: "https://acdn-us.mitiendanube.com/stores/004/088/117/products/718227-671cbd04697e9cc1ae17275686820109-1024-1024.webp",
        descripcion: ". El diario explora la transformación de Swift en un icono musical del siglo XXI, analiza cómo sus letras conectan con una generación y fomenta la expresión personal de las seguidoras a través de consignas creativas y preguntas. "
      },
       {
        id: "6",
        titulo: "MIS DIAS EN LA LIBRERIA MORISAKI",
        autor:"Satoshi Yagisawa",
        precio: "$25.000",
        img: "https://acdn-us.mitiendanube.com/stores/004/088/117/products/702951-4701c29f569b41655c17271290416884-1024-1024.webp",
        descripcion: " Mis días en la librería Morisaki narra la historia de Takako, una joven de 25 años que se recupera de un desengaño amoroso refugiándose en la librería de segunda mano de su excéntrico tío Satoru. Allí, entre torres de libros en el barrio de Jinbocho, un distrito lleno de librerías en Tokio, Takako comienza a redescubrirse, conectando con la gente y con los libros, y comprendiendo que cada historia puede tener un poder sanador. "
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

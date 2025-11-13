import { Component } from '@angular/core';
import { Product } from '../../models/product';
import { CommonModule } from '@angular/common'

@Component({
  selector: 'app-productos',
  imports: [CommonModule],
  templateUrl: './productos.html',
  styleUrl: './productos.css',
})
export class Productos {
  public infoLibros: Product[];
 /*  public infoNovedades: Product[]; */
/*   public todosLosProductos: Product[]; */

  constructor() {
    this.infoLibros = [
      //agregar el contenido de las tarjetas
      {
        id: "1",
        titulo: "LA CONQUISTA DEL GATO",
        autor: "Alberto Montt",
        precio: "$25.000",
        img: "https://proassetspdlcom.cdnstatics2.com/usuaris/libros/thumbs/4c851c61-9db0-4322-84d4-332840e49a7e/d_295_510/portada_la-conquista-de-los-gatos_alberto-montt_202204061554.webp",
        descripcion: "Con su humor característico, Montt nos invita a un viaje cómico y reflexivo sobre la misteriosa superioridad de los gatos y su conquista silenciosa del mundo."
      },
      {
        id: "2",
        titulo: "AMANECER EN LA COSECHA (JUEGOS HAMBRE 5)",
        autor: "Suzanne Collins",
        precio: "$37.000",
        img: "https://acdn-us.mitiendanube.com/stores/004/088/117/products/728193-69662bdbae29d4383417418495680010-1024-1024.webp",
        descripcion: "El regreso al universo de Panem con una nueva historia de poder, rebelión y supervivencia que ilumina los orígenes del sacrificio y la esperanza."
      },
      {
        id: "3",
        titulo: "CADÁVER EXQUISITO",
        autor: "Agustina Bazterrica",
        precio: "$38.000",
        img: "https://acdn-us.mitiendanube.com/stores/004/088/117/products/686368-c92782456cc0eebf1a17277351557296-1024-1024.webp",
        descripcion: "Una distopía cruda y poética donde la autora reflexiona sobre los límites de la humanidad, el consumo y la violencia sistemática."
      },
      {
        id: "4",
        titulo: "EL PRINCIPITO",
        autor: "Antoine De Saint-Exupéry",
        precio: "$20.000",
        img: "https://acdn-us.mitiendanube.com/stores/004/088/117/products/631789-71cfc7ef3f56868ea717400701163626-1024-1024.webp",
        descripcion: "Un clásico atemporal que enseña, con ternura y sabiduría, la importancia de ver con el corazón y valorar lo invisible a los ojos."
      },
      {
        id: "5",
        titulo: "CREPÚSCULO",
        autor: "Stephenie Meyer",
        precio: "$30.000",
        img: "https://acdn-us.mitiendanube.com/stores/004/088/117/products/510212-a4bf9441c1938743b417273609353702-1024-1024.webp",
        descripcion: "La historia que marcó a una generación: amor, misterio y deseo en una saga donde los límites entre la luz y la oscuridad se desdibujan."
      },
      {
        id: "6",
        titulo: "¿Y SI FUÉRAMOS NOSOTROS?",
        autor: "Adam Silvera / Becky Albertalli",
        precio: "$20.000",
        img: "https://acdn-us.mitiendanube.com/stores/004/088/117/products/657465-845f98b3bada44fd8417274737538747-1024-1024.webp",
        descripcion: "Una historia dulce y moderna sobre el destino, el primer amor y las segundas oportunidades en el corazón de Nueva York."
      },
      {
        id: "7",
        titulo: "HEARTSTOPPER 3 : EDICIÓN ESPECIAL (TAPA DURA)",
        autor: "Alice Oseman",
        precio: "$40.000",
        img: "https://acdn-us.mitiendanube.com/stores/004/088/117/products/718587-301fb6e0a671c86a8d17275708494851-1024-1024.webp",
        descripcion: "Nick y Charlie continúan explorando su relación con ternura y autenticidad en esta historia sobre amor joven, amistad y crecimiento personal."
      },
      {
        id: "8",
        titulo: "LOVELESS",
        autor: "Alice Oseman",
        precio: "$30.000",
        img: "https://acdn-us.mitiendanube.com/stores/004/088/117/products/692194-87ffbe9c6bfaeebed417285669758039-1024-1024.webp",
        descripcion: "Una novela honesta sobre el autodescubrimiento, la identidad y la importancia de aprender a amar de muchas formas, incluso sin romance."
      },
      {
        id: "9",
        titulo: "POESÍA COMPLETA - PIZARNIK",
        autor: "Alejandra Pizarnik",
        precio: "$50.000",
        img: "https://acdn-us.mitiendanube.com/stores/004/088/117/products/671126-5e2fe519e76dc4625117275674038527-640-0.webp",
        descripcion: "La obra esencial de una de las voces más intensas y enigmáticas de la poesía argentina. Versos que desnudan la fragilidad, el deseo y la oscuridad del alma."
      },
      {
        id: "10",
        titulo: "A LAS CHICAS LES GUSTAN LAS CHICAS",
        autor: "Hayley Kiyoko",
        precio: "$34.000",
        img: "https://acdn-us.mitiendanube.com/stores/004/088/117/products/713985-334a8fb544883fe6a617272077362960-1024-1024.webp",
        descripcion: "Una historia fresca, divertida y sincera sobre el amor entre chicas, basada en el universo musical y emocional de Hayley Kiyoko."
      },
      {
        id: "11",
        titulo: "LAS VENTAJAS DE SER INVISIBLE",
        autor: "Stephen Chbosky",
        precio: "$30.000",
        img: "https://acdn-us.mitiendanube.com/stores/004/088/117/products/557217-f94741d09cbe69244f17292881837937-640-0.webp",
        descripcion: "Una carta a la adolescencia, la amistad y la vulnerabilidad. Charlie nos enseña que crecer también es atreverse a sentir y a ser visto."
      },
      {
        id: "12",
        titulo: "NEVER EVER GETTING BACK TOGETHER",
        autor: "Sophie Gonzales",
        precio: "$35.000",
        img: "https://acdn-us.mitiendanube.com/stores/004/088/117/products/720778-e2d3b3a43dcca96f7917277002789202-1024-1024.webp",
        descripcion: "Una comedia romántica llena de giros, venganza y segundas oportunidades en un reality show que pone a prueba el corazón y el orgullo."
      },
      {
        id: "13",
        titulo: "NO DIGAS NADA. EDICION ACTUALIZADA",
        autor: "Sergio Marchi",
        precio: "$40.000",
        img: "https://acdn-us.mitiendanube.com/stores/004/088/117/products/720599-8a134edac5be74b52e17276993699566-1024-1024.webp",
        descripcion: "Este es el libro que alimentó a todos los demás. Y al mito también. Desde 1993, Sergio Marchi se convirtió en la sombra de Charly García y de la experiencia surgió No digas nada, una biografía 'diversa, divertida y divergente', como Charly le encomendó"
      },
      {
        id: "14",
        titulo: "EL ETERNAUTA",
        autor: "H.g. Oesterheld / Solano Lopez",
        precio: "$40.000",
        img: "https://acdn-us.mitiendanube.com/stores/004/088/117/products/710126-a080b5fc381d5c8bff17276597011947-1024-1024.webp",
        descripcion: "El Eternauta cuenta la historia de una invasión alienígena que comienza en Buenos Aires con una misteriosa nevada tóxica que mata a millones de personas"
      },
      {
        id: "15",
        titulo: "CARRIE",
        autor: "Stephen King",
        precio: "$40.500",
        img: "https://acdn-us.mitiendanube.com/stores/004/088/117/products/688252-34a9e8d24f57d7600417277412707582-1024-1024.webp",
        descripcion: "Carrie es la historia de una adolescente tímida y acosada llamada Carrie White, que vive con su madre, una fanática religiosa. Cuando sus compañeros de clase se burlan de ella de manera cruel, especialmente con una broma en el baile de graduación, Carrie desata su poder telequinético latente, causando una venganza terrorífica y destructiva en el pueblo. "
      },
      {
        id: "16",
        titulo: "ESTUCHE PERCY JACKSON SERIE COMPLETA",
        autor: "Rick Riordan",
        precio: "$130.000",
        img: "https://acdn-us.mitiendanube.com/stores/004/088/117/products/688285-7be609373602962e2217277414286174-1024-1024.webp",
        descripcion: "Acompaña a Percy a través de esta apasionante serie de aventuras sobre un mundo secreto, el mundo que los antiguos dioses griegos han recreado a nuestro alrededor en pleno siglo XXI. Este estuche contiene las novelas: El ladrón del rayo, El mar de los mounstruos, La maldición del titán,La batlla del laberinto, El último hereo del Olimpo, El cáliz de los dioses."
      },
    ];
   

  /*   this.todosLosProductos=[ //combina los dos arreglos en un solo arreglo.
      ...this.infoLibros, // Usá el operador spread (...) para desplegar el contenido de ambos arrays dentro de uno solo
     ...this.infoNovedades
    ]; */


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

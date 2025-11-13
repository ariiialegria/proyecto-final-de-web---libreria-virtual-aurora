import { Component } from '@angular/core';
import { Product } from '../../../models/product';
import { FormGroup, FormControl, ReactiveFormsModule, Validators } from "@angular/forms"
import { CommonModule } from '@angular/common';

/* formGroup: directiva de formularios que agrupa una serie de datos
formcontrol: utilizada en conjunto con formgroup para tomar el valor de una propiedad individual en un formulario
reactiveformsmodule: acctiva el uso de formularios reactivos --> se ejecutan mediannte una accion y se relaciona html (interfaz grafica) con ts (logica)
validators: pide o requiere que un valor exista o sea validado como necesario

*/
@Component({
  selector: 'app-nuevo-producto',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './nuevo-producto.html',
  styleUrl: './nuevo-producto.css',
})
export class NuevoProducto {
  nuevoProducto = new FormGroup({ //formgroup te agrupa todos los datos de la tarjeta. formcontrol son los datos individuales
    titulo: new FormControl('', Validators.required),
    descripcion: new FormControl('', Validators.required),
    precio: new FormControl(null, Validators.required),
    img: new FormControl('') //en caso de tener un valor no obligatorio, solamente se inicializa

  })

  /* coleccionar productos de tipo tarjeta /respeta ka estructura de la interfaz 
  funciona como arreglo ("{}") se inicializa vacio */
  coleccionProductos: Product[] = [];

  /* propiedad privada para manejar informacion sensible */
  private contadorId = 1;

  /**@description metodo para la creacion de tarjetas segun formulario "formulariotarjetas"
   * - condicional se ajusta si el formulario es valido
   * - agregar nuevatarjeta a colecciontarjetas
   */
  crearProducto() {
    if (this.nuevoProducto.valid) {
      const nuevaTarjeta: Product = {
        id: this.contadorId++,
        titulo: this.nuevoProducto.value.titulo!,
        descripcion: this.nuevoProducto.value.descripcion!,
        precio: this.nuevoProducto.value.precio!
      }
      // enviar metodo push la constante "nuevatarjeta"
      this.coleccionProductos.push(nuevaTarjeta)

      alert("se creo tarjeta con exito\n" +nuevaTarjeta.titulo)
     /*  console.log("nueva tarjeta agregada: ", nuevaTarjeta);
      console.log("estado de la coleccion actual: ",this.coleccionProductos); */

    // reseteamos formulario->vaciamos casillero
      this.nuevoProducto.reset();
    }


  }

}

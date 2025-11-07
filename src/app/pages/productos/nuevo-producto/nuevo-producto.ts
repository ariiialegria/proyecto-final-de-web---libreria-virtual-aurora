import { Component } from '@angular/core';
import { Product } from '../../../models/product';
import {FormGroup, FormControl, ReactiveFormsModule,Validators} from "@angular/forms"

/* formGroup: directiva de formularios que agrupa una serie de datos
formcontrol: utilizada en conjunto con formgroup para tomar el valor de una propiedad individual en un formulario
reactiveformsmodule: acctiva el uso de formularios reactivos --> se ejecutan mediannte una accion y se relaciona html (interfaz grafica) con ts (logica)
validators: pide o requiere que un valor exista o sea validado como necesario

*/

@Component({
  selector: 'app-nuevo-producto',
  imports: [ReactiveFormsModule],
  templateUrl: './nuevo-producto.html',
  styleUrl: './nuevo-producto.css',
})
export class NuevoProducto {
  nuevoProducto= new FormGroup({
    titulo: new FormControl('',Validators.required),
    descripcion: new FormControl('',Validators.required),
    precio: new FormControl(null,Validators.required),
    img: new FormControl('') //en caso de tener un valor no obligatorio, solamente se inicializa

  })

  /* coleccionar productos de tipo tarjeta /respeta ka estructura de la interfaz 
  funciona como arreglo ("{}") se inicializa vacio */
  coleccionProductos: Product[] = [];

  /* propiedad privada para manejar informacion sensible */
  private contadorId=1;

  /**
   * 
   */
  crearProducto(){}
}


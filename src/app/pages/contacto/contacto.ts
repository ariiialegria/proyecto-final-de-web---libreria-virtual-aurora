import { Component } from '@angular/core';
import { FormGroup, FormControl, ReactiveFormsModule, Validators } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { Product } from '../../models/product';

@Component({
  selector: 'app-contacto', // nombre del componente para usarlo en HTML
  imports: [ReactiveFormsModule, CommonModule], // módulos necesarios para formularios reactivos y directivas comunes
  templateUrl: './contacto.html', 
  styleUrl: './contacto.css',     
})
export class ContactoComponent {

  // Definimos el formulario reactivo con sus campos y validaciones
  formularioContacto = new FormGroup({
    // Campo nombre: obligatorio
    nombre: new FormControl('', Validators.required),

    // Campo email: obligatorio y debe tener formato de correo válido
    email: new FormControl('', [Validators.required, Validators.email]),

    // Campo asunto: obligatorio
    asunto: new FormControl('', Validators.required),

    // Campo mensaje: obligatorio
    mensaje: new FormControl('', Validators.required)
  });
  
   /* coleccionar productos de tipo tarjeta respeta la estructura de la interfaz 
  funciona como arreglo ("{}") se inicializa vacio */
  coleccionMensajes:Product[]=[]; 

  private contadorId=1
  /**
   * @description Método que se ejecuta al enviar el formulario
   * - Verifica si el formulario es válido
   * - Si lo es, muestra un mensaje de confirmación
   * - Simula el envío imprimiendo los datos en consola
   * - Resetea el formulario para limpiar los campos
   */
  enviarMensaje() {
    if (this.formularioContacto.valid) {
      // Obtenemos los valores del formulario
      const datos = this.formularioContacto.value;

      // Mostramos un mensaje de agradecimiento al usuario
      alert(`¡Gracias por tu mensaje, ${datos.nombre}!\nNos pondremos en contacto a través de ${datos.email}.`);

      // Simulación de envío: se podrían integrar servicios externos aquí
      /* alert("Mensaje enviado:"+datos); */

      // Reseteamos el formulario para dejarlo vacío
      this.formularioContacto.reset();
    }
  }
}


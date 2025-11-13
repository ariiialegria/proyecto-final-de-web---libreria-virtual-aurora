import { Routes } from '@angular/router';
import { Inicio } from './pages/inicio/inicio';
import { Nosotros } from './pages/nosotros/nosotros';
import { Productos } from './pages/productos/productos';
import { Novedades } from './pages/novedades/novedades';
import { Nav } from './pages/nav/nav';
import { Footer } from './pages/footer/footer';
import { NuevoProducto } from './pages/productos/nuevo-producto/nuevo-producto';
import { Comunidad } from './pages/comunidad/comunidad';
import { Remeras } from './pages/productos/remeras/remeras';
import { Totebags } from './pages/productos/totebags/totebags';
import { ContactoComponent } from './pages/contacto/contacto';

export const routes: Routes = [
  {path: "",component: Inicio},
  {path: "inicio",component: Inicio},
  {path:"nosotros",component:Nosotros},
  {path:"productos",component:Productos},
  {path:"novedades",component:Novedades},
  {path:"nav",component:Nav},
  {path:"footer",component:Footer},
  {path:"nuevo-producto",component:NuevoProducto},
  {path:"comunidad",component:Comunidad},
  {path:"remeras",component:Remeras},
  {path:"totebags",component:Totebags},
  {path:"contacto",component: ContactoComponent},
];

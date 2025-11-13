export interface Product{ //interfaz madre
   id: string | number;
   titulo:string;
   autor?:string;
   descripcion?:string;
   precio:string;
   img?:string;
   editorial?:string;
   /* datos del componente de contacto */
   nombre?:string;
   email?:string;
   asunto?:string;
   mensaje?:string;
}

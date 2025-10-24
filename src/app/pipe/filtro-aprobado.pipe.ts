import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'filtroAprobado'
})
export class FiltroAprobadoPipe implements PipeTransform {

  transform(estudiante: any[], aprobado: boolean = true): any[] {
    return estudiante.filter(e=> e.aprobado === aprobado);
  }

}

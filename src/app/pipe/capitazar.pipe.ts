import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'capitazar'
})
export class CapitazarPipe implements PipeTransform {

  transform(valor: string): string {

    if(!valor) return '';

    return valor.split(' ').map(palabra => palabra[0].toUpperCase() + palabra.substring(1).toLocaleLowerCase()).join(' ');

  }

}

import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CapitazarPipe } from './pipe/capitazar.pipe';
import { FiltroAprobadoPipe } from './pipe/filtro-aprobado.pipe';


@NgModule({
  declarations: [
    AppComponent,
    CapitazarPipe,
    FiltroAprobadoPipe,
  ],
  imports: [BrowserModule, ReactiveFormsModule],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}

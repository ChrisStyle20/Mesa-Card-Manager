import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import {MatToolbarModule} from '@angular/material/toolbar'; //Implementamos toolbar
import {MatIconModule} from '@angular/material/icon'; //Implementamos icon
import {MatButtonModule} from '@angular/material/button'; //Implementamos button
import {MatDialogModule} from '@angular/material/dialog';
import { DialogComponent } from './dialog/dialog.component'; //Implementamos dialog
import {MatFormFieldModule} from '@angular/material/form-field';  //Implementamos formfield
import {MatInputModule} from '@angular/material/input'; //Implementamos input
import {MatSelectModule} from '@angular/material/select'; //Implementamos select
import {MatDatepickerModule} from '@angular/material/datepicker'; //Implementamos datepicker
import {MatNativeDateModule} from '@angular/material/core'  //Implementamos NativeDateModule
import {MatRadioModule} from '@angular/material/radio'; //Implementamos radio
import { FormsModule, ReactiveFormsModule } from '@angular/forms';  //Implementamos reactive form
import { HttpClientModule } from '@angular/common/http';  //Implementamos http client
import {MatTableModule} from '@angular/material/table'; //Implementamos table de angular material
import {MatPaginatorModule} from '@angular/material/paginator'; //Implementamos paginator
import {MatSortModule} from '@angular/material/sort';

@NgModule({
  declarations: [
    AppComponent,
    DialogComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    MatToolbarModule,  //Implementamos ModuloToolbar
    MatIconModule, //Implementamos ModuloIcon
    MatButtonModule, //Implementamos Button
    MatDialogModule, //Implementamos Dialog
    MatFormFieldModule,  //Implementamos FormField
    MatInputModule,  //Implementamos Input
    MatSelectModule, //Implementamos SelectModule
    MatDatepickerModule, //Implementamos DatepickerModule
    MatNativeDateModule, //Implementamos NativeDateModule
    MatRadioModule,  //Implementamos RadioModule
    ReactiveFormsModule, //Implementamos ReactiveFormsModule
    FormsModule, //Implementamos FormsModule
    HttpClientModule, //Implementamos HttpClientModule
    MatTableModule, //Implementamos MatTableModule
    MatPaginatorModule, //Implementamos MatPaginatorModule
    MatSortModule, //Implementamos MatSortModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }

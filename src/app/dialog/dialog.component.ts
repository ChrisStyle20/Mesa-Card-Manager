import { Component, Inject, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { ApiService } from '../services/api.service';
import {MatDialogRef, MAT_DIALOG_DATA} from '@angular/material/dialog' //Importamos dialog

@Component({
  selector: 'app-dialog',
  templateUrl: './dialog.component.html',
  styleUrls: ['./dialog.component.scss']
})
export class DialogComponent implements OnInit {

  ListaEmpleados = ["Jostin Gonzalez", "Alejandro Perez", "Christian Salazar"]
  DashForm !: FormGroup;
  actionBtn : string = "Guardar";
  constructor(private formBuilder : FormBuilder, 
    private api : ApiService,
    @Inject(MAT_DIALOG_DATA) public editData : any,
    private dialoRef : MatDialogRef<DialogComponent>) { }  //Importamos Api Service  //Injectamos dialog

  ngOnInit(): void {
    this.DashForm = this.formBuilder.group({
      Nombre : ['' , Validators.required],
      Apellido : ['' , Validators.required],
      TipoDeTarjeta : ['', Validators.required],
      FechaDeNacimiento : ['', Validators.required],
      Empleados : ['' , Validators.required],
      Monto : ['', Validators.required],
      Comentarios : ['', Validators.required],
    });

    if(this.editData){
      this.actionBtn = "Actualizar";
      this.DashForm.controls['Nombre'].setValue(this.editData.Nombre)
      this.DashForm.controls['Apellido'].setValue(this.editData.Apellido)
      this.DashForm.controls['TipoDeTarjeta'].setValue(this.editData.TipoDeTarjeta)
      this.DashForm.controls['FechaDeNacimiento'].setValue(this.editData.FechaDeNacimiento)      
      this.DashForm.controls['Empleados'].setValue(this.editData.Empleados)
      this.DashForm.controls['Monto'].setValue(this.editData.Monto)
      this.DashForm.controls['Comentarios'].setValue(this.editData.Comentarios)

    }
  }
  addProduct(){
    if(this.DashForm.valid){
      this.api.postProduct(this.DashForm.value)
      .subscribe({
        next:(res)=>{
          alert("Persona Añadida Correctamente");
          this.DashForm.reset();
          this.dialoRef.close("Guardado")
        },
        error:()=>{
          alert("Error al Añadir a La Persona")
        }
      })
    }
  }
}

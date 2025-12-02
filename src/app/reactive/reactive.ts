import { Component } from '@angular/core';
import {ReactiveFormsModule,FormGroup,FormsModule, FormControl} from '@angular/forms'

@Component({
  selector: 'app-reactive',
  imports: [ReactiveFormsModule],
  templateUrl: './reactive.html',
  styleUrl: './reactive.scss',
})
export class Reactive {
  loginForm=new FormGroup({
    email:new FormControl(''),
    Password:new FormControl(''),
  })
  onSubmit(){
    console.log(this.loginForm.value);
    }

}

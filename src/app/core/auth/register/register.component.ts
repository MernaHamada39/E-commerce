import { AuthService } from './../../services/auth/auth.service';
import { register } from 'swiper/element/bundle';
import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from "@angular/router";
import { log } from 'node:console';

@Component({
  selector: 'app-register',
  imports: [RouterLink , ReactiveFormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css',
})
export class RegisterComponent implements OnInit {
  private readonly fb = inject(FormBuilder)
  private readonly authService =inject (AuthService)
  private readonly router = inject(Router)
  errorMsg:WritableSignal<string>=signal('')
  successMsg:WritableSignal<string>=signal('')
  registerForm!:FormGroup
  ngOnInit(): void {
    this.formInit()
  }
  formInit(){
      this.registerForm= this.fb.group({
    name:[null,[Validators.required,Validators.minLength(3)]],
    email:[null,[Validators.required,Validators.email]],
    password:[null,[Validators.required,Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/)]],
    rePassword:[null,[Validators.required]],
    phone:[null,[Validators.required,Validators.pattern(/^01[0125][0-9]{8}$/)]],},
  {validators:this.confirmPassword})
      };

confirmPassword(gb:AbstractControl){
 let password=gb.get('password')?.value
 let rePassword=gb.get('rePassword')?.value
if (password === rePassword){
  return null
}else{
  return {mismatch:true}
}

}

userRegister() {
  // console.log(this.registerForm.value);
  if(this.registerForm.valid){
  this.authService.signUp(this.registerForm.value).subscribe({
    next:(res)=>{
      console.log(res);
      this.errorMsg.set('')
      this.successMsg.set(res.message)
      setTimeout(()=>{
        this.router.navigate(['/login'])
      },2000)
    }, 
    error:(err)=>{
      console.log(err);
       this.successMsg.set('')
      this.errorMsg.set(err.error.message)

    }
  })
  }
}

}

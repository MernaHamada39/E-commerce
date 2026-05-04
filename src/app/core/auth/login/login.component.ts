import { AuthService } from './../../services/auth/auth.service';
import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from "@angular/router";

@Component({
  selector: 'app-login',
  imports: [RouterLink , ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent implements OnInit {
  private readonly fb = inject(FormBuilder)
  private readonly authService =inject (AuthService)
  private readonly router = inject(Router)
  errorMsg:WritableSignal<string>=signal('')
  successMsg:WritableSignal<string>=signal('')
  ishidden:WritableSignal<boolean>=signal(true)
  loginForm!:FormGroup
  ngOnInit(): void {
    this.formInit()
  }
  formInit(){
      this.loginForm= this.fb.group({
    email:[null,[Validators.required,Validators.email]],
    password:[null,[Validators.required,Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/)]],
})
      };

userlogin() {
 console.log(this.loginForm.value);
  if(this.loginForm.valid){
  this.authService.signIn(this.loginForm.value).subscribe({
    next:(res)=>{
      console.log(res);
      localStorage.setItem('token',res.token)
      this.errorMsg.set('')
      this.successMsg.set(res.message)
      setTimeout(()=>{
        this.router.navigate(['/home'])
      },1000)
      this.authService.isLoggedIn.set(true)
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


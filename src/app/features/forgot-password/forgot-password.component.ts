import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { AuthService } from '../../core/services/auth/auth.service';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-forgot-password',
  imports: [ReactiveFormsModule],
  templateUrl: './forgot-password.component.html',
  styleUrl: './forgot-password.component.css',
})
export class ForgotPasswordComponent implements OnInit{
private readonly authService = inject(AuthService)
private readonly fb = inject(FormBuilder)
private readonly router = inject(Router)
  //flag
  stepNumber:WritableSignal<number>=signal(1)
  forgetPasswordForm!:FormGroup
  verifyResetCodeForm!:FormGroup
  resetPasswordForm!:FormGroup

ngOnInit(): void {
 this.initForm()
}
initForm(){
   this.forgetPasswordForm=this.fb.group({
    email:[null,[Validators.required,Validators.email]]
  })
  this.verifyResetCodeForm=this.fb.group({
    resetCode:[null,[Validators.required]]
  })
  this.resetPasswordForm=this.fb.group({
 email:[null,[Validators.required,Validators.email]],
     newPassword:[null,[Validators.required]]
  })
}
forgetPass(){
console.log(this.forgetPasswordForm.value)
this.authService.forgetPass(this.forgetPasswordForm.value).subscribe({
  next:(res)=>{
    console.log(res)
    this.stepNumber.set(2)
  },
  error:(err)=>{
    console.log(err)
  }
})
}
verifyResetCode(){
console.log(this.verifyResetCodeForm.value)
this.authService.verifyResetPass(this.verifyResetCodeForm.value).subscribe({
  next:(res)=>{
    console.log(res)
    this.stepNumber.set(3)
  },
  error:(err)=>{
    console.log(err)
  }
})}
resetPass(){
console.log(this.resetPasswordForm.value)
this.authService.resetPass(this.resetPasswordForm.value).subscribe({
  next:(res)=>{
    console.log(res)
    this.router.navigate(['/login'])
  },
  error:(err)=>{
    console.log(err)
  }
})
}

}

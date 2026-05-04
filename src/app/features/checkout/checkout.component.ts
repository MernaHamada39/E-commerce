import { CartService } from './../../core/services/cart/cart.service';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Component, inject, OnInit, WritableSignal, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from "@angular/router";

@Component({
  selector: 'app-checkout',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './checkout.component.html',
  styleUrl: './checkout.component.css',
})
export class CheckoutComponent implements OnInit{
private readonly fb = inject (FormBuilder)
private readonly cartService = inject (CartService)
private readonly activatedRoute =inject (ActivatedRoute)
cartId : WritableSignal<string| null> = signal('')
checkoutForm!:FormGroup
ngOnInit(): void {
  this.checkoutForm = this.fb.group({
      details:[null,[Validators.required]],
    phone:[null,[Validators.required,Validators.pattern(/^01[0125][0-9]{8}$/)]],
      city:[null,[Validators.required]],

  })
this.activatedRoute.paramMap.subscribe({
  next:(urlPath)=>{
  console.log( urlPath.get('cartId'))
  this.cartId.set( urlPath.get('cartId'))
  }
})
}
checkout(){
  console.log(this.checkoutForm.value)
  let payload={
    shippingAddress:this.checkoutForm.value
  }
  this.cartService.checkoutSession(this.cartId(), payload).subscribe({
    next:(res)=> {
      console.log(res)
      if(res.status=='success'){
        window.open(res.session.url,'_self')
      }
    },
    error:(err)=> {
      console.log(err)
    }
  })
}
}

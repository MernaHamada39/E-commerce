import { CartService } from './../../core/services/cart/cart.service';
import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { RouterLink } from "@angular/router";
import { Icart } from '../../core/models/icart.interface';

@Component({
  selector: 'app-cart',
  imports: [RouterLink],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css',
})
export class CartComponent implements OnInit{

  private readonly cartService = inject(CartService)
  cartDetails:WritableSignal<Icart>=signal({} as Icart) 

   ngOnInit(): void {
   this.getUserCart()
  }
  getUserCart(){
    this.cartService.getLoggedUserCart().subscribe({
      next:(res)=>{
        console.log(res)
        this.cartDetails.set(res)
      },
      error:(err)=>{
        console.log(err)
      },
    })
  }
  removeCart(id:any){
  this.cartService.removeItemFromCart(id).subscribe({
      next:(res)=>{
        console.log(res)
         this.cartDetails.set(res)
       this.cartService.numberofCartItems.set(res.numOfCartItems)

      },
      error:(err)=>{
        console.log(err)
      },
    })
  }
  clearCart(){
  this.cartService.clearCart().subscribe({
      next:(res)=>{
        console.log(res)
        if (res.message=='success'){
          this.cartDetails.set({} as Icart)
            this.cartService.numberofCartItems.set(res.numOfCartItems)

        }
      },
      error:(err)=>{
        console.log(err)
      },
    })
  }
  updateQuantity(id:any , newCount:any ){
  this.cartService.updateItemQuantity(id , newCount).subscribe({
      next:(res)=>{
        console.log(res)
                 this.cartDetails.set(res)

      },
      error:(err)=>{
        console.log(err)
      },
    })
  }
}

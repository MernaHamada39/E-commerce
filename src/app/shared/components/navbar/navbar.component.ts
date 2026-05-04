import { Component, computed, inject, OnInit, PLATFORM_ID, Signal, signal, WritableSignal } from '@angular/core';
import { initFlowbite } from 'flowbite';
import { FlowbiteService } from '../../../core/services/flowbite/flowbite.service';
import { Router, RouterLink, RouterLinkActive } from "@angular/router";
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { CartService } from '../../../core/services/cart/cart.service';
import { NgxSpinner, NgxSpinnerService } from 'ngx-spinner';
import { AuthService } from '../../../core/services/auth/auth.service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive,CommonModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
})
export class NavbarComponent implements OnInit {
    constructor(private flowbiteService: FlowbiteService) {}
      private readonly cartService=inject(CartService)
      private readonly router=inject(Router)
      private readonly platformId=inject(PLATFORM_ID)
      private readonly spinner=inject(NgxSpinnerService)
        private readonly authservice = inject(AuthService)
      isLoggedIn:Signal<boolean>=computed(()=> this.authservice.isLoggedIn())
      cartItems :Signal<number>= computed(()=>this.cartService.numberofCartItems())

  ngOnInit(): void {
    this.getUserCart()
    this.check()
    this.flowbiteService.loadFlowbite((flowbite) => {
      initFlowbite();
    });
  }
    getUserCart(){
    this.cartService.getLoggedUserCart().subscribe({
      next:(res)=>{
        console.log(res)
         this.cartService.numberofCartItems.set(res.numOfCartItems)

      },
      error:(err)=>{
        console.log(err)
      },
    })
  }
  logout(){
    this.spinner.show()
  setTimeout(()=>{
        localStorage.removeItem('token')
    this.router.navigate(['/login'])
    this.spinner.hide()
    this.authservice.isLoggedIn.set(false)
  },1000)

  }
  check(){
    if(isPlatformBrowser(this.platformId)){
        if (localStorage.getItem('token')) {
      // login
      this.authservice.isLoggedIn.set(true)
    }
    else{
     this.authservice.isLoggedIn.set(false)

    }  
    }

  }
}

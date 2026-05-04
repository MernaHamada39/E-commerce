import { CartService } from './../../../../core/services/cart/cart.service';
import { Component, inject, OnInit, signal } from '@angular/core';
import { SectionTitleComponent } from "../../../../shared/components/section-title/section-title.component";
import { ProductsService } from '../../../../core/services/products/products.service';
import { Product } from '../../../../core/models/product.interface';
import { RouterLink } from "@angular/router";
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-product-home',
  imports: [SectionTitleComponent, RouterLink],
  templateUrl: './product-home.component.html',
  styleUrl: './product-home.component.css',
})
export class ProductHomeComponent implements OnInit{
  private readonly productsService=inject(ProductsService)
  private readonly cartService=inject(CartService)
  private readonly toastrService=inject(ToastrService)

  productList=signal<Product[]>([])

  ngOnInit():void{
    this.getProducts()
  }
getProducts():void{
  this.productsService.getAllProducts().subscribe({
    next:(res)=>{
      console.log(res)
      this.productList.set(res.data)
    },
    error:(err)=>{
      console.log(err)
    },
  })
}

addProductToCart(id:any){
  this.cartService.addProductToCart(id).subscribe({
    next:(res)=>{
      console.log(res)
      this.toastrService.success(res.message,'fresh cart')
      this.cartService.numberofCartItems.set(res.numOfCartItems)
    },
    error:(err)=>{
      console.log(err)
    },
  })
}
}

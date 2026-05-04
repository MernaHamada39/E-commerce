import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductsService } from '../../core/services/products/products.service';
import { Product } from '../../core/models/product.interface';
import { CartService } from '../../core/services/cart/cart.service';

@Component({
  selector: 'app-product-details',
  imports: [],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.css',
})
export class ProductDetailsComponent implements OnInit{
  private readonly activatedRoute=inject(ActivatedRoute)
  private readonly productsService = inject(ProductsService)
  productDetails=signal<Product>({} as Product)
  private readonly cartService=inject(CartService)
  ngOnInit(): void {
    this.activatedRoute.paramMap.subscribe((params)=>{
      this.getProductDetails(params.get('id')!)
    })
  }
  getProductDetails(id:string):void{
    this.productsService.getSpecificProducts(id).subscribe({
      next:(res)=>{
        console.log(res.data)
        this.productDetails.set(res.data)
              this.cartService.numberofCartItems.set(res.numOfCartItems)

      },
      error:(err)=>{
          console.log(err)

      }
    })
  }
}

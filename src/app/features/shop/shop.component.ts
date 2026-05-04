import { Component } from '@angular/core';
import { FeaturedComponent } from "../featured/featured.component";
import { ProductHomeComponent } from "../home/components/product-home/product-home.component";
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-shop',
  imports: [FeaturedComponent, ProductHomeComponent, RouterLink],
  templateUrl: './shop.component.html',
  styleUrl: './shop.component.css',
})
export class ShopComponent {}

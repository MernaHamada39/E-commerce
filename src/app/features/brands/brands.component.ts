import { Component, inject, signal, WritableSignal } from '@angular/core';
import { FeaturedComponent } from "../featured/featured.component";
import { BrandService } from '../../core/services/brand/brand.service';
import { RouterLink } from '@angular/router';
import { IBrand } from '../../core/models/brand.interface';

@Component({
  selector: 'app-brands',
  imports: [FeaturedComponent,RouterLink],
  templateUrl: './brands.component.html',
  styleUrl: './brands.component.css',
})
export class BrandsComponent {
  private readonly brandsService = inject(BrandService);

  brandsList: WritableSignal<IBrand[]> = signal([]);
  isLoading: WritableSignal<boolean> = signal(true);

  ngOnInit(): void {
    this.getBrandsData();
  }

  getBrandsData(): void {
    this.brandsService.getAllBrands().subscribe({
      next: (res) => {
        this.brandsList.set(res.data);
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error(err);
        this.isLoading.set(false);
      }
    });
  }
}

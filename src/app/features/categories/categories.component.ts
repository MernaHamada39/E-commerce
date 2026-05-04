import { Component, inject, signal, WritableSignal } from '@angular/core';
import { FeaturedComponent } from "../featured/featured.component";
import { CategoriesService } from '../../core/services/categories/categories.service';

@Component({
  selector: 'app-categories',
  imports: [FeaturedComponent],
  templateUrl: './categories.component.html',
  styleUrl: './categories.component.css',
})
export class CategoriesComponent {
  private readonly categoriesService = inject(CategoriesService);
  categoriesList: WritableSignal<any[]> = signal([]);
  isLoading: WritableSignal<boolean> = signal(true);

  ngOnInit(): void {
    this.getCategoryData();
  }

  getCategoryData(): void {
    this.categoriesService.getAllCategories().subscribe({
      next: (res) => {
        console.log(res.data);
        this.categoriesList.set(res.data); // وضع البيانات داخل الـ Signal
        this.isLoading.set(false);
      },
      error: (err) => {
        console.log(err);
        this.isLoading.set(false);
      }
    });
  }
}

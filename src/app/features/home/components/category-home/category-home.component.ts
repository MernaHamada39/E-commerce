import { Component, inject, OnInit, signal } from '@angular/core';
import { SectionTitleComponent } from "../../../../shared/components/section-title/section-title.component";
import { CategoriesService } from '../../../../core/services/categories/categories.service';
import { Category } from '../../../../core/models/category.interface';

@Component({
  selector: 'app-category-home',
  imports: [SectionTitleComponent],
  templateUrl: './category-home.component.html',
  styleUrl: './category-home.component.css',
})
export class CategoryHomeComponent implements OnInit {
  private readonly categoriesService = inject(CategoriesService)
  categoryList=signal<Category[]>([])
  ngOnInit(): void {
    this.getCategories()
  }
  getCategories():void{
    this.categoriesService.getAllCategories().subscribe({
      next:(res)=>{
        console.log("cattt" ,res)
        this.categoryList.set(res.data)
      },
      error:(err)=>{
        console.log(err)
      }
    })
  }
}

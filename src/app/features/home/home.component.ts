import { Component } from '@angular/core';
import { SliderComponent } from './components/slider/slider.component';
import { CategoryHomeComponent } from './components/category-home/category-home.component';
import { ProductHomeComponent } from './components/product-home/product-home.component';
import { HomeUpdatesComponent } from "./components/home-updates/home-updates.component";
import { HomeOffersComponent } from "./components/home-offers/home-offers.component";
import { WhyChooseUsComponent } from "./components/why-choose-us/why-choose-us.component";

@Component({
  selector: 'app-home',
  imports: [SliderComponent, CategoryHomeComponent, ProductHomeComponent, HomeUpdatesComponent, HomeOffersComponent, WhyChooseUsComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {}

import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment.development';
import { Brand } from '../../models/product.interface';
import { IBrandsResponse } from '../../models/brand.interface';

@Injectable({
  providedIn: 'root',
})
export class BrandService {
  private readonly http = inject(HttpClient);

  getAllBrands(): Observable<IBrandsResponse> {
    return this.http.get<IBrandsResponse>(environment.baseUrl + `/api/v1/brands`);
  }
}

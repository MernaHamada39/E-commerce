import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal, WritableSignal } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  getCachedCartItemsCount(currentCart: never[]): number {
    throw new Error('Method not implemented.');
  }
  cartCount: any;
  getGuestCart(currentCart: never[]) {
    throw new Error('Method not implemented.');
  }
  private readonly httpClient =inject (HttpClient)
  numberofCartItems:WritableSignal<number>=signal(0)

  addProductToCart(productId:any):Observable<any>{
    return this.httpClient.post(`${environment.baseUrl}/api/v1/cart`,{
      productId : productId
    })
  }
  getLoggedUserCart():Observable<any>{
    return this.httpClient.get(`${environment.baseUrl}/api/v1/cart`)
  }
  removeItemFromCart(itemId:any):Observable<any>{
    return this.httpClient.delete(`${environment.baseUrl}/api/v1/cart/${itemId}`)
  }
  clearCart():Observable<any>{
    return this.httpClient.delete(`${environment.baseUrl}/api/v1/cart`)
  }
  checkoutSession(cartId:any , data:any):Observable<any>{
    return this.httpClient.post(`${environment.baseUrl}/api/v1/orders/checkout-session/${cartId}?url=${window.location.origin}`,data);
  }
 updateItemQuantity (itemId:any ,itemCount:any):Observable<any>{
    return this.httpClient.put(`${environment.baseUrl}/api/v1/cart/${itemId}`,{
      count:itemCount
    })
  }
}

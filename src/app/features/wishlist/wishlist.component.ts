import { Component, inject, input, model, output, signal } from '@angular/core';
import { WishlistService } from '../../core/services/wishlist/wishlist.service';
import { AuthService } from '../../core/services/auth/auth.service';
import { CartService } from '../../core/services/cart/cart.service';
import { Product } from '../../core/models/product.interface';
import { finalize } from 'rxjs';
import { ProductElement } from '../../core/models/icart.interface';

@Component({
  selector: 'app-wishlist',
  imports: [],
  templateUrl: './wishlist.component.html',
  styleUrl: './wishlist.component.css',
})
export class WishlistComponent {
showRemoveDialog() {
throw new Error('Method not implemented.');
}
    private readonly wishlistService = inject(WishlistService);
  private readonly authService = inject(AuthService);
  private readonly cartService = inject(CartService);

    cartProducts = input();
  product = input<Product>();
  updateWishlist = output<string>();
  isProductInCart = model<boolean>();
  isLoggedIn = this.authService.isLoggedIn;
  isLoading = signal(false);


  //   addToCart() {
  //   this.isLoggedIn() ? this.addToCartAsUser() : this.addToCartAsGuest();
  // }
    addToCartAsUser() {
    const productId = this.product()?._id;
    if (!productId) return;
    this.isLoading.set(true);
    this.cartService
      .addProductToCart(productId)
      .pipe(finalize(() => this.isLoading.set(false)))
      .subscribe({
        next: (res) => {
          this.updateCartState(res.numOfCartItems);
          this.isProductInCart.set(true);
        },
        error: (err) => console.error(err),
      });
  }
  //  addToCartAsGuest() {
  //   const product = this.product();
  //   if (!product?._id) return;

  //   let currentCart = this.cartService.getGuestCart() ?? [];

  //   if (currentCart) {
  //     let isExistProduct = currentCart.find((p) => product._id === product._id);

  //     if (isExistProduct) {
  //       isExistProduct. += 1;
  //     } else {
  //       const cartProduct: ProductElement = {
  //         _id: this.product()?._id!,
  //         price: this.product()?.price!,
  //         count: 1,
  //         product: this.product()!,
  //       };

  //       currentCart.push();
  //       this.isProductInCart.set(true);
  //     }

  //     this.cartService.getGuestCart(currentCart);
  //     this.updateCartState(this.cartService.getCachedCartItemsCount(currentCart));
  //   }
  // }

  private updateCartState(count: number) {
    this.cartService.cartCount.set(count);
  }

  removeFromWishlist(): void {
    this.isLoggedIn() ? this.removeFromWishlistAsUser() : this.removeFromWishlistAsGuest();
  }
  removeFromWishlistAsUser(): void {
    const product = this.product()?._id;
    if (!product) return;
    this.isLoading.set(true);
    this.wishlistService
      .removeFromWishlist(this.product()?._id!)
      .pipe(finalize(() => this.isLoading.set(false)))
      .subscribe({
        next: (response) => {
          this.onUpdateWishlist();
        },
      });
  }

  removeFromWishlistAsGuest(): void {
    let currentWishlist = this.wishlistService.getGuestWishlist();
    currentWishlist = currentWishlist.filter((p) => p._id != this.product()?._id);
    this.wishlistService.setGuestWithlist(currentWishlist);
    this.onUpdateWishlist();
  }

  onUpdateWishlist() {
    this.updateWishlist.emit(this.product()?._id!);
  }


}

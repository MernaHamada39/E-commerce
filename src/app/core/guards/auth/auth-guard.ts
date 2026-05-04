import { inject, PLATFORM_ID } from '@angular/core';
import { routes } from './../../../app.routes';
import { CanActivateFn, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { isPlatformBrowser } from '@angular/common';

export const authGuard: CanActivateFn = (route, state) => {
  let router = inject(Router)
  let toaster = inject(ToastrService)
  let platformId = inject(PLATFORM_ID)
if (isPlatformBrowser(platformId)) {
    if (localStorage.getItem('token')) 
    {
      return true
    
  }else{
    toaster.error('You should Login')
    return router.parseUrl('/login')
  }
}


  return true;
};

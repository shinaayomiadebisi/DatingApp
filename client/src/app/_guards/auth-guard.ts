import { inject, PLATFORM_ID } from '@angular/core';
import { CanActivateFn } from '@angular/router';
import { AccountService } from '../_services/account.service';
import { ToastrService } from 'ngx-notitia';
import { map, take } from 'rxjs/operators';
import { isPlatformBrowser } from '@angular/common';

export const authGuard: CanActivateFn = (route, state) => {
  const accountService = inject(AccountService);
  const toastr = inject(ToastrService);
  const platformId = inject(PLATFORM_ID);

  return accountService.currentUser$.pipe(
    take(1),
    map((user) => {
      if (user) return true;

      if (isPlatformBrowser(platformId)) {
        toastr.error('You shall not pass!');
      }
      return false;
    }),
  );
};

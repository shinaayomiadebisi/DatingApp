import { HttpInterceptorFn } from '@angular/common/http';
import { AccountService } from '../_services/account.service';
import { inject } from '@angular/core';
import { User } from '../_models/user';
import { switchMap, take } from 'rxjs';

export const jwtInterceptor: HttpInterceptorFn = (req, next) => {
  const accountService = inject(AccountService);

  return accountService.currentUser$.pipe(
    take(1),
    switchMap((user) => {
      if (user?.token) {
        req = req.clone({
          setHeaders: {
            Authorization: `Bearer ${user.token}`,
          },
        });
      }
      return next(req);
    }),
  );
  // let currentUser: User | null = null;

  // accountService.currentUser$.pipe(take(1)).subscribe({
  //   next: (user) => (currentUser = user),
  // });
  // if (currentUser) {
  //   req = req.clone({
  //     setHeaders: {
  //       Authorization: `Bearer ${(currentUser as User).token}`,
  //     },
  //   });
  // }

  // return next(req);
};

// export const jwtInterceptor: HttpInterceptorFn = (req, next) => {
//   // Grab the token wherever you saved it during login
//   const token = localStorage.getItem('token');

//   // Clone the request and attach the Authorization header if the token exists
//   if (token) {
//     req = req.clone({
//       setHeaders: {
//         Authorization: `Bearer ${token}`,
//       },
//     });
//   }

//   return next(req);
// };

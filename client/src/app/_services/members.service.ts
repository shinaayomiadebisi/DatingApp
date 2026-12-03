import { inject, Service } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Member } from '../_models/member';

const httpOptions = {
  headers: new HttpHeaders({
    Authorization: `Bearer + ${JSON.parse(localStorage.getItem('user') ?? '{}').token}`,
  }),
};

@Service()
export class MembersService {
  baseUrl = environment.apiUrl;
  private http = inject(HttpClient);

  // constructor(private http: HttpClient){}
  constructor() {}

  getMembers() {
    return this.http.get<Member[]>(this.baseUrl + 'users', httpOptions);
  }
}

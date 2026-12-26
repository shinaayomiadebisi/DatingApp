import { inject, Service } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Member } from '../_models/member';
import { map, of } from 'rxjs';

// const httpOptions = {
//   headers: new HttpHeaders({
//     Authorization: `Bearer + ${JSON.parse(localStorage.getItem('user') ?? '{}').token}`,
//   }),
// };

@Service()
export class MembersService {
  baseUrl = environment.apiUrl;
  private http = inject(HttpClient);
  members: Member[] = [];

  // constructor(private http: HttpClient){}
  constructor() {}

  getMembers() {
    if (this.members.length > 0) return of(this.members);
    return this.http.get<Member[]>(this.baseUrl + 'users').pipe(
      map((members) => {
        this.members = members;
        return members;
      }),
    );
    // return this.http.get<Member[]>(this.baseUrl + 'users', this.getHttpOptions());
  }

  getMember(username: string) {
    const member = this.members.find((x) => x.username === username);
    if (member !== undefined) return of(member);
    return this.http.get<Member>(this.baseUrl + 'users/' + username);
    // return this.http.get<Member>(this.baseUrl + 'users/' + username, this.getHttpOptions());
  }

  updateMember(member: Member) {
    return this.http.put(this.baseUrl + 'users', member).pipe(
      map(() => {
        const index = this.members.indexOf(member);
        this.members[index] = member;
      }),
    );
  }

  private getHttpOptions() {
    const userString = localStorage.getItem('user');
    if (!userString) return {};

    const user = JSON.parse(userString);
    return {
      headers: new HttpHeaders({
        Authorization: `Bearer ${user.token}`,
      }),
    };
  }
}

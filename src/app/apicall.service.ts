import { Injectable } from '@angular/core';
import { AuthService, apiUrl } from './auth.service';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ApicallService {
  constructor(public http: HttpClient, public auth: AuthService) {}

  public postdata(data: any): Observable<any> {
    return this.http.post(apiUrl + 'addContact', data).pipe(
      map((res: any) => {
        return res;
      })
    );
  }

  public getdata(): Observable<any> {
    return this.http.get(apiUrl + 'getContacts').pipe(
      map((res: any) => {
        return res;
      })
    );
  }
}

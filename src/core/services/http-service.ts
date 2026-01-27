import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Api_Calls } from '../util/enums';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class HttpService {
  private baseUrl: string = 'http://localhost:5000/api/';
  constructor(private http: HttpClient) {}

  backendCall(type: Api_Calls, url: string, payload?: any): Observable<any> {
    switch (type) {
      case Api_Calls.GET:
        return this.http.get(this.baseUrl + url);
      case Api_Calls.POST:
        return this.http.post(this.baseUrl + url, payload);
      case Api_Calls.PUT:
        return this.http.put(this.baseUrl + url, payload);
      case Api_Calls.DELETE:
        return this.http.delete(this.baseUrl + url);
      default:
        throw new Error(Api_Calls.ERROR);
    }
  }
}

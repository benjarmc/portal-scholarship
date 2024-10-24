import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map } from 'rxjs';


@Injectable({
    providedIn: 'root'
})
export class AuthenticationService {

    constructor(
        private http: HttpClient,
    ) { }

    public signIn(email: string, pass: string) {
        const headers = new HttpHeaders({ 'Content-Type': 'application/json', 'Accept': 'application/json', 'Access-Control-Allow-Origin': '*' });
        const data = { email: email, password: pass };
        return this.http.post<any>(`http://localhost:3001/api/auth/signin`, data, { headers })
            .pipe(map(response => {
                return response;
            }));

    }

    public signUp(dataSign: any) {
        const headers = new HttpHeaders({ 'Content-Type': 'application/json', 'Accept': 'application/json', 'Access-Control-Allow-Origin': '*' });
        
        return this.http.post<any>(`http://localhost:3001/api/auth/signup`, dataSign, { headers })
            .pipe(map(response => {
                return response;
            }));

    }

}

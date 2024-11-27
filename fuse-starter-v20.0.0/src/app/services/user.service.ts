import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map } from 'rxjs';
import {environment} from "../../environments/environment";


@Injectable({
    providedIn: 'root'
})
export class UserService {

    constructor(
        private http: HttpClient,
    ) { }

    public getById(userId) {
        const headers = new HttpHeaders({ 'Content-Type': 'application/json', 'Accept': 'application/json', 'Access-Control-Allow-Origin': '*' });

        return this.http.get<any>(`${environment.url}/api/users/${userId}`, { headers })
            .pipe(map(response => {
                return response;
            }));

    }

    public update(data, userId) {
        const headers = new HttpHeaders({ 'Content-Type': 'application/json', 'Accept': 'application/json', 'Access-Control-Allow-Origin': '*' });

        return this.http.put<any>(`${environment.url}/api/users/${userId}`, data, { headers })
            .pipe(map(response => {
                return response;
            }));

    }



}

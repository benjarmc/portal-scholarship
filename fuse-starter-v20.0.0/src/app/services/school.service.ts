import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map } from 'rxjs';
import {environment} from "../../environments/environment";


@Injectable({
    providedIn: 'root'
})
export class SchoolService {

    constructor(
        private http: HttpClient,
    ) { }

    public update(data: any, schoolId) {
        const headers = new HttpHeaders({ 'Content-Type': 'application/json', 'Accept': 'application/json', 'Access-Control-Allow-Origin': '*' });

        return this.http.put<any>(`${environment.url}/api/school/${schoolId}`, data, { headers })
            .pipe(map(response => {
                return response;
            }));

    }

    public getCount() {
        const headers = new HttpHeaders({ 'Content-Type': 'application/json', 'Accept': 'application/json', 'Access-Control-Allow-Origin': '*' });

        return this.http.get<any>(`${environment.url}/api/school`, { headers })

    }

    public getAll() {
        const headers = new HttpHeaders({ 'Content-Type': 'application/json', 'Accept': 'application/json', 'Access-Control-Allow-Origin': '*' });

        return this.http.get<any>(`${environment.url}/api/school`, { headers })

    }



}

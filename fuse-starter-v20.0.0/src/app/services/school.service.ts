import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map } from 'rxjs';


@Injectable({
    providedIn: 'root'
})
export class SchoolService {

    constructor(
        private http: HttpClient,
    ) { }

    public update(data: any, schoolId) {
        const headers = new HttpHeaders({ 'Content-Type': 'application/json', 'Accept': 'application/json', 'Access-Control-Allow-Origin': '*' });

        return this.http.put<any>(`http://localhost:3001/api/school/${schoolId}`, data, { headers })
            .pipe(map(response => {
                return response;
            }));

    }

    public getCount() {
        const headers = new HttpHeaders({ 'Content-Type': 'application/json', 'Accept': 'application/json', 'Access-Control-Allow-Origin': '*' });

        return this.http.get<any>(`http://localhost:3001/api/school`, { headers })

    }



}

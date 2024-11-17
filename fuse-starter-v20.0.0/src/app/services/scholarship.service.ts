import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map } from 'rxjs';


@Injectable({
    providedIn: 'root'
})
export class ScholarshipService {

    constructor(
        private http: HttpClient,
    ) { }

    public create(data: any) {
        const headers = new HttpHeaders({ 'Content-Type': 'application/json', 'Accept': 'application/json', 'Access-Control-Allow-Origin': '*' });

        return this.http.post<any>(`http://localhost:3001/api/scholarship`, data, { headers })
            .pipe(map(response => {
                return response;
            }));

    }

    public update(data: any, scholarshipId) {
        const headers = new HttpHeaders({ 'Content-Type': 'application/json', 'Accept': 'application/json', 'Access-Control-Allow-Origin': '*' });

        return this.http.put<any>(`http://localhost:3001/api/scholarship/${scholarshipId}`, data, { headers })
            .pipe(map(response => {
                return response;
            }));

    }

    public getBySchoolId(schoolId) {
        const headers = new HttpHeaders({ 'Content-Type': 'application/json', 'Accept': 'application/json', 'Access-Control-Allow-Origin': '*' });

        return this.http.get<any>(`http://localhost:3001/api/scholarship/school/${schoolId}`, { headers })
            
    }

    public getById(scholarshipId) {
        const headers = new HttpHeaders({ 'Content-Type': 'application/json', 'Accept': 'application/json', 'Access-Control-Allow-Origin': '*' });

        return this.http.get<any>(`http://localhost:3001/api/scholarship/${scholarshipId}`, { headers })
            .pipe(map(response => {
                return response;
            }));

    }

}

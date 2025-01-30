import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { map } from 'rxjs';


@Injectable({
    providedIn: 'root'
})
export class ScholarshipService {

    constructor(
        private http: HttpClient,
    ) { }

    public save(data: any) {
        const headers = new HttpHeaders({ 'Content-Type': 'application/json', 'Accept': 'application/json', 'Access-Control-Allow-Origin': '*' });

        return this.http.post<any>(`${environment.url}/api/scholarship`, data, { headers })
            .pipe(map(response => {
                return response;
            }));

    }

    public update(data: any, scholarshipId) {
        const headers = new HttpHeaders({ 'Content-Type': 'application/json', 'Accept': 'application/json', 'Access-Control-Allow-Origin': '*' });

        return this.http.put<any>(`${environment.url}/api/scholarship/${scholarshipId}`, data, { headers })
            .pipe(map(response => {
                return response;
            }));

    }

    public getBySchoolId(schoolId) {
        const headers = new HttpHeaders({ 'Content-Type': 'application/json', 'Accept': 'application/json', 'Access-Control-Allow-Origin': '*' });

        return this.http.get<any>(`${environment.url}/api/scholarship/school/${schoolId}`, { headers })

    }

    public getById(scholarshipId) {
        const headers = new HttpHeaders({ 'Content-Type': 'application/json', 'Accept': 'application/json', 'Access-Control-Allow-Origin': '*' });

        return this.http.get<any>(`${environment.url}/api/scholarship/${scholarshipId}`, { headers })
            .pipe(map(response => {
                return response;
            }));

    }

    public getCount() {
        const headers = new HttpHeaders({ 'Content-Type': 'application/json', 'Accept': 'application/json', 'Access-Control-Allow-Origin': '*' });

        return this.http.get<any>(`${environment.url}/api/scholarship`, { headers })

    }

    public search(data: any) {
        const headers = new HttpHeaders({ 'Content-Type': 'application/json', 'Accept': 'application/json', 'Access-Control-Allow-Origin': '*' });

        return this.http.post<any>(`${environment.url}/api/scholarship/search`, data, { headers })

    }

}

import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { map } from 'rxjs';


@Injectable({
    providedIn: 'root'
})
export class ScholarshipApplicationService {

    constructor(
        private http: HttpClient,
    ) { }

    public save(data: any) {
        const headers = new HttpHeaders({ 'Content-Type': 'application/json', 'Accept': 'application/json', 'Access-Control-Allow-Origin': '*' });

        return this.http.post<any>(`${environment.url}/api/scholarshipApplications`, data, { headers })
            .pipe(map(response => {
                return response;
            }));

    }

    public getByStudentId(studentId: string) {
        const headers = new HttpHeaders({ 'Content-Type': 'application/json', 'Accept': 'application/json', 'Access-Control-Allow-Origin': '*' });

        return this.http.get<any>(`${environment.url}/api/scholarshipApplications/${studentId}`, { headers })
            .pipe(map(response => {
                return response;
            }));

    }

    public validate(data: any) {
        const headers = new HttpHeaders({ 'Content-Type': 'application/json', 'Accept': 'application/json', 'Access-Control-Allow-Origin': '*' });

        return this.http.post<any>(`${environment.url}/api/scholarshipApplications/validate`, data, { headers })
            .pipe(map(response => {
                return response;
            }));

    }

    

}

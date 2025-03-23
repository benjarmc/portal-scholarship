import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { map } from 'rxjs';


@Injectable({
    providedIn: 'root'
})
export class StudentService {

    constructor(
        private http: HttpClient,
    ) { }

    public update(data: any, studentId) {
        const headers = new HttpHeaders({ 'Content-Type': 'application/json', 'Accept': 'application/json', 'Access-Control-Allow-Origin': '*' });

        return this.http.put<any>(`${environment.url}/api/student/${studentId}`, data, { headers })
            .pipe(map(response => {
                return response;
            }));

    }

    public getCount() {
        const headers = new HttpHeaders({ 'Content-Type': 'application/json', 'Accept': 'application/json', 'Access-Control-Allow-Origin': '*' });

        return this.http.get<any>(`${environment.url}/api/student`, { headers })

    }

    public searchStudentsCount(data: any){
        const headers = new HttpHeaders({ 'Content-Type': 'application/json', 'Accept': 'application/json', 'Access-Control-Allow-Origin': '*' });

        return this.http.post<any>(`${environment.url}/api/student/search`, data, { headers })

    }



}

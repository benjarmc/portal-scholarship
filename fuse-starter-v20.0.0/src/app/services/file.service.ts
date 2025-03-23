import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { map } from 'rxjs';


@Injectable({
    providedIn: 'root'
})
export class FileService {

    constructor(
        private http: HttpClient,
    ) { }


    public createFile(data: any, schoolId: any, paymentId) {
        const headers = new HttpHeaders({ 'Content-Type': 'application/json', 'Accept': 'application/json', 'Access-Control-Allow-Origin': '*' });

        return this.http.post(`${environment.url}/api/file/${schoolId}/${paymentId}`, data, { headers, responseType: 'arraybuffer' })

    }

    public getFiles(schoolId: any) {
        const headers = new HttpHeaders({ 'Content-Type': 'application/json', 'Accept': 'application/json', 'Access-Control-Allow-Origin': '*' });

        return this.http.get(`${environment.url}/api/file/${schoolId}`, { headers })

    }

    public download(fileId: any) {
        const headers = new HttpHeaders({ 'Content-Type': 'application/json', 'Accept': 'application/json', 'Access-Control-Allow-Origin': '*' });

        return this.http.get(`${environment.url}/api/file/download/${fileId}`, { headers, responseType: 'arraybuffer' })

    }



}

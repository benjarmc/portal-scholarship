import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { map } from 'rxjs';


@Injectable({
    providedIn: 'root'
})
export class MailService {

    constructor(
        private http: HttpClient,
    ) { }


    public sendSupport(data: any) {
        const headers = new HttpHeaders({ 'Content-Type': 'application/json', 'Accept': 'application/json', 'Access-Control-Allow-Origin': '*' });

        return this.http.post(`${environment.url}/api/mail/support`, data, { headers })

    }

    public sendCode(data: any) {
        const headers = new HttpHeaders({ 'Content-Type': 'application/json', 'Accept': 'application/json', 'Access-Control-Allow-Origin': '*' });

        return this.http.post(`${environment.url}/api/mail/send-code`, data, { headers })

    }

}

import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { environment } from "environments/environment";
import { map } from "rxjs";



@Injectable({
    providedIn: 'root'
})

export class CountryService {

    constructor(
        private http: HttpClient
    ) { }


    public getCountries() {
        const headers = new HttpHeaders({ 'Content-Type': 'application/json', 'Accept': 'application/json', 'Access-Control-Allow-Origin': '*' });

        return this.http.get(`${environment.url}/api/country/country`, { headers })
            .pipe(map(response => {

                return response;
            }));

    }


    public getStates(countryCode: string) {
        const headers = new HttpHeaders({ 'Content-Type': 'application/json', 'Accept': 'application/json', 'Access-Control-Allow-Origin': '*' });

        return this.http.get(`${environment.url}/api/country/state/${countryCode}`, { headers })
            .pipe(map(response => {

                return response;
            }));

    }

    public getCities(countryCode: string, stateCode: string) {
        const headers = new HttpHeaders({ 'Content-Type': 'application/json', 'Accept': 'application/json', 'Access-Control-Allow-Origin': '*' });

        return this.http.get(`${environment.url}/api/country/city/${countryCode}/${stateCode}`, { headers })
            .pipe(map(response => {

                return response;
            }));

    }
}
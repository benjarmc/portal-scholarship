import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { environment } from "environments/environment";
import { map } from "rxjs";



@Injectable({
    providedIn: 'root'
})

export class CatalogService {

    constructor(
        private http: HttpClient
    ) { }


    public getGenders() {
        return this.http.get(`public/catalogs/gender.json`)
            .pipe(map(response => {
                return response;
            }));

    }

    public getAges() {
        return this.http.get(`public/catalogs/age.json`)
            .pipe(map(response => {
                return response;
            }));

    }

    public getFundingSources() {
        return this.http.get(`public/catalogs/fundingSource.json`)
            .pipe(map(response => {
                return response;
            }));

    }

    public getStudyArea() {
        return this.http.get(`public/catalogs/study_area.json`)
            .pipe(map(response => {
                return response;
            }));

    }

    public getStudyLevel() {
        return this.http.get(`public/catalogs/study_level.json`)
            .pipe(map(response => {
                return response;
            }));

    }


   
}
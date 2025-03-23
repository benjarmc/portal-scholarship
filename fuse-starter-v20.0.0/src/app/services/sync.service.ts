import { Injectable } from "@angular/core";
import { BehaviorSubject } from "rxjs";

@Injectable()
export class SyncService{
    public syncImage = new BehaviorSubject<boolean>(false)

    constructor(){
        
    }
}
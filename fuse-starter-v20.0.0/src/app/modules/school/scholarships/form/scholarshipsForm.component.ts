import { CommonModule, DecimalPipe } from '@angular/common';
import {
    ChangeDetectionStrategy,
    Component,
    OnDestroy,
    OnInit,
    ViewChild,
    ViewEncapsulation,
} from '@angular/core';
import { FormControl, FormsModule, NgForm, ReactiveFormsModule, UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatMenuModule } from '@angular/material/menu';
import { MatSelectModule } from '@angular/material/select';
import { MatTooltipModule } from '@angular/material/tooltip';
import { ActivatedRoute, Router } from '@angular/router';
import { CountryService } from 'app/services/country.service';
import { ScholarshipService } from 'app/services/scholarship.service';
import { ApexOptions, NgApexchartsModule } from 'ng-apexcharts';
import { NgSelectModule } from "@ng-select/ng-select";

import { Subject, takeUntil } from 'rxjs';
import Swal from 'sweetalert2';
import { NumberRestricDirective } from '@fuse/directives/restrictNumber.directive';
@Component({
    selector: 'scholarships-form-school',
    templateUrl: 'scholarshipsForm.component.html',
    encapsulation: ViewEncapsulation.None,
    changeDetection: ChangeDetectionStrategy.OnPush,
    standalone: true,
    imports: [
        MatButtonModule,
        MatIconModule,
        MatMenuModule,
        MatButtonToggleModule,
        NgApexchartsModule,
        MatTooltipModule,
        DecimalPipe,
        ReactiveFormsModule,
        FormsModule,
        MatInputModule,
        MatSelectModule,
        CommonModule,
        NgSelectModule,
        NumberRestricDirective,
        
    ],
})
export class ScholarshipFormComponent implements OnInit, OnDestroy {
    @ViewChild('searchNgForm') searchNgForm: NgForm;

    scholarshipForm: UntypedFormGroup;
    scholarshipId: any = undefined;
    updating: boolean = false;
    watch: boolean = false;

    countries: any
    states: any
    cities: any


    /**
     * Constructor
     */
    constructor(
        private _router: Router,
        private _formBuilder: UntypedFormBuilder,
        private activeRoute: ActivatedRoute,
        private scholarshipService: ScholarshipService,
        private countryService: CountryService

    ) {
        this.scholarshipForm = this._formBuilder.group({
            university: new FormControl('', [Validators.required,]),
            name: new FormControl('', [Validators.required]),
            description: new FormControl('', [Validators.required]),
            value: new FormControl('', [Validators.required]),
            quantity: new FormControl('', [Validators.required]),
            dueDate: new FormControl('', [Validators.required]),
            city: new FormControl('', [Validators.required]),
            state: new FormControl('', [Validators.required]),
            country: new FormControl('', [Validators.required]),

        });
    }

    /**
     * On init
     */
    ngOnInit(): void {
        this.populateCountries()
        this.activeRoute.params.subscribe((res: any) => {
            this.scholarshipId = res['id'];
            if (this.scholarshipId !== undefined) {
                this.updating = true;

                if(this._router.url.includes("watch")){
                    this.watch = true
                }
                this.setScholarshipById(this.scholarshipId);
            }
        });
        // Get the data
        // Attach SVG fill fixer to all ApexCharts

    }

    /**
     * On destroy
     */
    ngOnDestroy(): void {
        // Unsubscribe from all subscriptions
    }

    goToList() {
        this._router.navigate(['school/scholarships']);
    }

    setScholarshipById(scholarshipId: number) {
        this.scholarshipService.getById(scholarshipId).subscribe((res) => {
            if (res.length > 0) {
                const scData = res[0].scholarships

                this.scholarshipForm.controls['name'].setValue(scData.name);
                this.scholarshipForm.controls['university'].setValue(scData.university);
                this.scholarshipForm.controls['description'].setValue(scData.description);
                this.scholarshipForm.controls['value'].setValue(scData.value);
                this.scholarshipForm.controls['quantity'].setValue(scData.quantity);
                this.scholarshipForm.controls['dueDate'].setValue(scData.dueDate);
                this.scholarshipForm.controls['city'].setValue(scData.city);
                this.scholarshipForm.controls['state'].setValue(scData.state);
                this.scholarshipForm.controls['country'].setValue(scData.country);
            }
        }, error => {
            Swal.fire({
                icon: 'error',
                title: 'An error occurred while obtaining information',
                text: error.error.message,
                confirmButtonColor: '#2962ff',
            });
        })

    }

    save() {
        if (this.scholarshipForm.valid) {

            const scholarship = {
                "university": this.scholarshipForm.controls['university'].value,
                "name": this.scholarshipForm.controls['name'].value,
                "description": this.scholarshipForm.controls['description'].value,
                "valueData": this.scholarshipForm.controls['value'].value,
                "quantity": this.scholarshipForm.controls['quantity'].value,
                "dueDate": this.scholarshipForm.controls['dueDate'].value,
                "city": this.scholarshipForm.controls['city'].value,
                "state": this.scholarshipForm.controls['state'].value,
                "country": this.scholarshipForm.controls['country'].value,
                "schoolId": localStorage.detailId
            }

            this.scholarshipService.save(scholarship).subscribe(() => {
                Swal.fire({
                    icon: 'success',
                    title: 'Record saved successfully',
                    confirmButtonColor: '#2962ff',
                });
                this._router.navigate(['school/scholarships']);
            }, error => {
                Swal.fire({
                    icon: 'error',
                    title: 'Error saving record',
                    text: error.error.message,
                    confirmButtonColor: '#2962ff',
                });
            });
        }
    }

    update() {
        if (this.scholarshipForm.valid) {
            const scholarship = {
                "university": this.scholarshipForm.controls['university'].value,
                "name": this.scholarshipForm.controls['name'].value,
                "description": this.scholarshipForm.controls['description'].value,
                "valueData": this.scholarshipForm.controls['value'].value,
                "quantity": this.scholarshipForm.controls['quantity'].value,
                "dueDate": this.scholarshipForm.controls['dueDate'].value,
                "city": this.scholarshipForm.controls['city'].value,
                "state": this.scholarshipForm.controls['state'].value,
                "country": this.scholarshipForm.controls['country'].value,
                "schoolId": localStorage.detailId
            }

            this.scholarshipService.update(scholarship, this.scholarshipId).subscribe(() => {
                Swal.fire({
                    icon: 'success',
                    title: 'Record updated successfully',
                    confirmButtonColor: '#2962ff',
                });
                this._router.navigate(['school/scholarships']);

            }, error => {
                Swal.fire({
                    icon: 'error',
                    title: 'Error updating record',
                    text: error.error.message,
                    confirmButtonColor: '#2962ff',
                });
            });
        }
    }

    populateCountries() {
        this.countryService.getCountries().subscribe((res) => {
            this.countries = res
        })
    }

    onSelectCountry() {
        const countryCode = this.scholarshipForm.controls['country'].value

        this.countryService.getStates(countryCode).subscribe((res:any) => {
            this.states = res.map((res) => {
                return {name: res.region}
            })
        })


    }

    onSelectState() {
        const countryCode = this.scholarshipForm.controls['country'].value
        const stateCode = this.scholarshipForm.controls['state'].value != null ? this.scholarshipForm.controls['state'].value.substring(0, 3) : ""
        this.countryService.getCities(countryCode, stateCode).subscribe((res:any) => {

            if(res.length == 0){
                this.cities = this.states
            }else{
                this.cities = res.map((res) => {
                    return {name: res.city}
                })
            }
        })
    }

}

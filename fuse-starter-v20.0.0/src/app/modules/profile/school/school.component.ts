import { DecimalPipe } from '@angular/common';
import {
    ChangeDetectionStrategy,
    Component,
    OnDestroy,
    OnInit,
    ViewChild,
    ViewEncapsulation,
} from '@angular/core';
import { NgForm, UntypedFormBuilder, UntypedFormGroup, Validators, FormsModule, ReactiveFormsModule, } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatTooltipModule } from '@angular/material/tooltip';
import { Router } from '@angular/router';
import { ApexOptions, NgApexchartsModule } from 'ng-apexcharts';
import { Subject, takeUntil } from 'rxjs';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { RouterLink } from '@angular/router';
import { fuseAnimations } from '@fuse/animations';
import { FuseAlertComponent } from '@fuse/components/alert';
import { NumberRestricDirective } from '../../../../@fuse/directives/restrictNumber.directive';
import { UserService } from 'app/services/user.service';
import Swal from 'sweetalert2';
import { SchoolService } from 'app/services/school.service';

@Component({
    selector: 'profile-school',
    templateUrl: 'school.component.html',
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
        MatFormFieldModule,
        MatInputModule,
        FormsModule,
        ReactiveFormsModule,
        RouterLink,
        NumberRestricDirective
    ],

})
export class ProfileSchoolComponent implements OnInit, OnDestroy {
    //@ViewChild('profileNgForm') profileNgForm: NgForm;

    alert: any;
    profileForm: UntypedFormGroup;

    /**
     * Constructor
     */
    constructor(
        private _router: Router,
        private _formBuilder: UntypedFormBuilder,
        private userService: UserService,
        private schoolService: SchoolService
    ) {
        this.profileForm = this._formBuilder.group({
            firstname: ['', Validators.required],
            lastname: ['', Validators.required],
            email: ['', [Validators.required, Validators.email]],
            phone: ['', []],
            university: ['',[]],
            country: ['',[]],
            cardNumber: ['',[]],
            cvv: ['',[]],
            expirationDate: ['',[]],

        });
    }

    /**
     * On init
     */
    ngOnInit(): void {
        // Get the data
        // Attach SVG fill fixer to all ApexCharts
        this.setUser()
    }

    /**
     * On destroy
     */
    ngOnDestroy(): void {
        // Unsubscribe from all subscriptions
    }


    setUser() {
        this.userService.getById(localStorage.userId).subscribe((res) => {
            this.profileForm.controls['firstname'].setValue(res.firstname == null ? "" : res.firstname);
            this.profileForm.controls['lastname'].setValue(res.lastname == null ? "" : res.lastname);
            this.profileForm.controls['email'].setValue(res.email == null ? "" : res.email);
            this.profileForm.controls['phone'].setValue(res.phone == null ? "" : res.phone);
            this.profileForm.controls['university'].setValue(res.university == null ? "" : res.university);
            this.profileForm.controls['country'].setValue(res.country == null ? "" : res.country);
            this.profileForm.controls['cardNumber'].setValue(res.cardNumber == null ? "" : res.cardNumber);
            this.profileForm.controls['cvv'].setValue(res.cvv == null ? "" : res.cvv);
            this.profileForm.controls['expirationDate'].setValue(res.expirationDate == null ? null : res.expirationDate);
        }, error => {
            Swal.fire({
                icon: 'error',
                title: 'An error occurred while obtaining information',
                text: error.error.message,
                confirmButtonColor: '#2962ff',
            });
        })
    }

    update(){
        if (this.profileForm.valid) {
            const user = {
                "firstname": this.profileForm.controls['firstname'].value,
                "lastname": this.profileForm.controls['lastname'].value,
                "email": this.profileForm.controls['email'].value,
                "phone": this.profileForm.controls['phone'].value,
            }

            this.userService.update(user, localStorage.userId).subscribe(() => {
                const userSchool = {
                    "university": this.profileForm.controls['university'].value == null || this.profileForm.controls['university'].value == undefined ? "" : this.profileForm.controls['university'].value,
                    "country": this.profileForm.controls['country'].value == null || this.profileForm.controls['country'].value == undefined ? "" : this.profileForm.controls['country'].value, 
                    "cardNumber": this.profileForm.controls['cardNumber'].value == null || this.profileForm.controls['cardNumber'].value == undefined ? "" : this.profileForm.controls['cardNumber'].value,
                    "cvv": this.profileForm.controls['cvv'].value == null || this.profileForm.controls['cvv'].value == undefined ? "" : this.profileForm.controls['cvv'].value,
                }

                console.log(this.profileForm.controls['expirationDate'].value)
                if(this.profileForm.controls['expirationDate'].value != null || this.profileForm.controls['expirationDate'].value != undefined){
                    userSchool["expirationDate"] = this.profileForm.controls['expirationDate'].value
                }

                this.schoolService.update(userSchool, localStorage.detailId).subscribe(() => {
                    Swal.fire({
                        icon: 'success',
                        title: 'Record updated successfully',
                        confirmButtonColor: '#2962ff',
                    });
                }, error => {
                    console.log(error)
                    Swal.fire({
                        icon: 'error',
                        title: 'Error updating record',
                        text: error.error.message,
                        confirmButtonColor: '#2962ff',
                    });
                })
                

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


}

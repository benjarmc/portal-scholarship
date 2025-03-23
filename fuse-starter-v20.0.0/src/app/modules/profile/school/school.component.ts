import { CommonModule, DecimalPipe } from '@angular/common';
import {
    ChangeDetectionStrategy,
    Component,
    OnDestroy,
    OnInit,
    signal,
    ViewChild,
    ViewEncapsulation,
    WritableSignal,
} from '@angular/core';
import { NgForm, UntypedFormBuilder, UntypedFormGroup, Validators, FormsModule, ReactiveFormsModule, } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatTooltipModule } from '@angular/material/tooltip';
import { Router, RouterLink } from '@angular/router';
import { ApexOptions, NgApexchartsModule } from 'ng-apexcharts';
import { Subject, takeUntil } from 'rxjs';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { fuseAnimations } from '@fuse/animations';
import { FuseAlertComponent } from '@fuse/components/alert';
import { NumberRestricDirective } from '../../../../@fuse/directives/restrictNumber.directive';
import { UsersService } from 'app/services/user.service';
import Swal from 'sweetalert2';
import { SchoolService } from 'app/services/school.service';
import { CountryService } from 'app/services/country.service';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { SyncService } from 'app/services/sync.service';
@Component({
    selector: 'profile-school',
    templateUrl: 'school.component.html',
    styleUrl: 'school.component.css',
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
        NumberRestricDirective,
        CommonModule,
        MatNativeDateModule,
        MatDatepickerModule
    ],

})
export class ProfileSchoolComponent implements OnInit, OnDestroy {
    //@ViewChild('profileNgForm') profileNgForm: NgForm;

    alert: any;
    profileForm: UntypedFormGroup;

    countries: any
    public countrySelected: WritableSignal<any | undefined> = signal(undefined)
    url: WritableSignal<any | undefined> = signal(undefined)
    isLoading = true
    /**
     * Constructor
     */
    constructor(
        private readonly _router: Router,
        private readonly _formBuilder: UntypedFormBuilder,
        private readonly userService: UsersService,
        private readonly schoolService: SchoolService,
        private readonly countryService: CountryService,
        private readonly syncService: SyncService
    ) {
        this.profileForm = this._formBuilder.group({
            firstname: ['', Validators.required],
            lastname: ['', Validators.required],
            email: ['', [Validators.required, Validators.email]],
            phone: ['', []],
            university: ['', []],
            country: ['', []],
            image: null
        });


    }

    /**
     * On init
     */
    ngOnInit(): void {
        this.populateCountries()

        // Get the data
        // Attach SVG fill fixer to all ApexCharts
        setTimeout(() => {
            this.setUser()
            this.searchImage()
        }, 600);
    }

    /**
     * On destroy
     */
    ngOnDestroy(): void {
        // Unsubscribe from all subscriptions
    }


    async setUser() {
        await this.userService.getById(localStorage.userId).subscribe((res) => {
            this.profileForm.controls['firstname'].setValue(res.firstname);
            this.profileForm.controls['lastname'].setValue(res.lastname);
            this.profileForm.controls['email'].setValue(res.email);
            this.profileForm.controls['phone'].setValue(res.phone);
            this.profileForm.controls['university'].setValue(res.university);
            this.profileForm.controls['country'].setValue(res.country);
            this.countrySelected.set(res.country)

        }, error => {
            Swal.fire({
                icon: 'error',
                title: 'An error occurred while obtaining information',
                text: error.error.message,
                confirmButtonColor: '#2962ff',
            });
        })
    }

    update() {
        if (this.profileForm.valid) {
            const user = {
                "firstname": this.profileForm.controls['firstname'].value,
                "lastname": this.profileForm.controls['lastname'].value,
                "email": this.profileForm.controls['email'].value,
                "phone": this.profileForm.controls['phone'].value,
            }

            this.userService.update(user, localStorage.userId).subscribe(() => {
                const userSchool = {
                    "university": this.profileForm.controls['university'].value ?? "",
                    "country": this.profileForm.controls['country'].value ?? "",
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

    populateCountries() {
        this.countryService.getCountries().subscribe((res) => {
            this.countries = res
        })
    }

    onFileChange(event: any) {
        const input = event.target as HTMLInputElement;
        let img
        if (input.files && input.files.length > 0) {
            img = input.files[0];

            const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
            if (!allowedTypes.includes(img.type)) {
                Swal.fire({
                    icon: 'warning',
                    title: 'Incorrect file format',
                    text: "The file must be an image.",
                    confirmButtonColor: '#2962ff',
                });
                return
            }

            if (img.size > 499 * 1024) {
                Swal.fire({
                    icon: 'warning',
                    title: 'File size exceeded',
                    text: "File size must be less than 499 kb",
                    confirmButtonColor: '#2962ff',
                });
                return;
            }

            const data = new FormData()
            data.append('file', img)
            this.saveProfileImage(data, localStorage.userId)
            this.profileForm.controls['image'].setValue(null);

        }

    }

    saveProfileImage(file: FormData, userId) {
        this.userService.saveProfileImage(file, userId).subscribe((res) => {
            this.searchImage()
            setTimeout(() => {
                this.syncService.syncImage.next(true)

            }, 200);

        })
    }

    searchImage() {
        this.userService.searchImage(localStorage.userId).subscribe((res) => {
            if (res instanceof ArrayBuffer) {
                if(res.byteLength > 43){
                    var blobFile = new Blob([res])
                    const url = URL.createObjectURL(blobFile);
                    this.url.set(url)
                }else{
                    this.url.set("public/user.png")

                }
                
            } else {
                this.url.set("public/user.png")
            }
            this.isLoading = false
        })
    }

}

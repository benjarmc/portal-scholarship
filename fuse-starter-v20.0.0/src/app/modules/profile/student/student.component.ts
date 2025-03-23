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
import { Router } from '@angular/router';
import { ApexOptions, NgApexchartsModule } from 'ng-apexcharts';
import { Subject, takeUntil } from 'rxjs';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { RouterLink } from '@angular/router';
import { fuseAnimations } from '@fuse/animations';
import { FuseAlertComponent } from '@fuse/components/alert';
import { CountryService } from 'app/services/country.service';
import { CatalogService } from 'app/services/catalog.service';
import { SchoolService } from 'app/services/school.service';
import { UsersService } from 'app/services/user.service';
import Swal from 'sweetalert2';
import { StudentService } from 'app/services/students.service';
import { MatSelectModule } from '@angular/material/select';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { SyncService } from 'app/services/sync.service';

@Component({
    selector: 'profile-student',
    templateUrl: 'student.component.html',
    styleUrl: 'student.component.css',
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
        CommonModule,
        MatSelectModule,
        MatNativeDateModule,
        MatDatepickerModule
    ],
})
export class ProfileStudentComponent implements OnInit, OnDestroy {
    @ViewChild('supportNgForm') supportNgForm: NgForm;
    public stateSelected: WritableSignal<any | undefined> = signal(undefined)
    alert: any;
    studentForm: UntypedFormGroup;
    countries: any
    states: any
    genders: any
    ages: any
    studyLevels: any
    studyAreas: any
    fundingSources: any
    schools: any
    state: any
    url: WritableSignal<any | undefined> = signal(undefined)
    name: WritableSignal<any | undefined> = signal(undefined)
    isLoading: WritableSignal<any | undefined> = signal(true)

    /**
     * Constructor
     */
    constructor(
        private _router: Router,
        private _formBuilder: UntypedFormBuilder,
        private readonly countryService: CountryService,
        private catalogService: CatalogService,
        private schoolService: SchoolService,
        private userService: UsersService,
        private studentService: StudentService,
        private readonly syncService: SyncService

    ) {
        this.studentForm = this._formBuilder.group({
            firstname: ['', Validators.required],
            lastname: ['', [Validators.required]],
            nickname: ['',],
            email: ['', [Validators.email]],
            phone: ['', []],
            birthdate: [null,],
            country: ['',],
            gender: ['',],
            fundingSource: ['',],
            latestCompleted: ['',],
            studyArea: ['',],
            grades: ['',],
            english: ['',],
            testScore: ['',],
            studyLevel: ['',],
            planStudyArea: ['',],
            major: ['',],
            studyCountry: ['',],
            studyState: ['',],
            firstSchool: ['',],
            secondSchool: ['',],
            thirdSchool: ['',],
            image: null,
            age: [null]

        });
    }

    /**
     * On init
     */
    ngOnInit(): void {
        // Get the data
        // Attach SVG fill fixer to all ApexCharts


        this.populateCountries()
        this.populateAges()
        this.populateGenders()
        this.populateStudyareas()
        this.populateStudylevels()
        this.populateFundingSources()
        this.populateSchools()

        setTimeout(() => {
            this.setUser()
            this.searchImage()

        }, 700);
    }

    /**
     * On destroy
     */
    ngOnDestroy(): void {
        // Unsubscribe from all subscriptions
    }

    /**
     * Clear the form
     */
    clearForm(): void {
        // Reset the form
        this.supportNgForm.resetForm();
    }

    async setUser() {
        await this.userService.getById(localStorage.userId).subscribe(async (res) => {
            this.studentForm.controls['firstname'].setValue(res.firstname);
            this.studentForm.controls['lastname'].setValue(res.lastname);
            this.name.set(res.firstname + ' ' + res.lastname)
            this.studentForm.controls['nickname'].setValue(res.nickname);
            this.studentForm.controls['email'].setValue(res.email);
            this.studentForm.controls['phone'].setValue(res.phone);
            this.studentForm.controls['birthdate'].setValue(res.birthdate ?? null);
            this.studentForm.controls['country'].setValue(res.country);
            this.studentForm.controls['gender'].setValue(res.gender);
            this.studentForm.controls['fundingSource'].setValue(res.fundingSource);
            this.studentForm.controls['latestCompleted'].setValue(res.latestCompleted);
            this.studentForm.controls['studyArea'].setValue(res.studyArea);
            this.studentForm.controls['grades'].setValue(res.grades);
            this.studentForm.controls['english'].setValue(res.english);
            this.studentForm.controls['testScore'].setValue(res.testScore);
            this.studentForm.controls['studyLevel'].setValue(res.studyLevel);
            this.studentForm.controls['planStudyArea'].setValue(res.planStudyArea);
            this.studentForm.controls['major'].setValue(res.major);
            this.studentForm.controls['studyCountry'].setValue(res.studyCountry);
            this.studentForm.controls['firstSchool'].setValue(res.firstSchool);
            this.studentForm.controls['secondSchool'].setValue(res.secondSchool);
            this.studentForm.controls['thirdSchool'].setValue(res.thirdSchool);
            this.getAge()
            await this.onSelectCountry()
            setTimeout(() => {
                this.stateSelected.set(res.studyState)
            }, 600);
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
        if (this.studentForm.valid) {
            const user = {
                "firstname": this.studentForm.controls['firstname'].value,
                "lastname": this.studentForm.controls['lastname'].value,
                "email": this.studentForm.controls['email'].value,
                "phone": this.studentForm.controls['phone'].value,
            }

            this.userService.update(user, localStorage.userId).subscribe(() => {
                const userStudent = {}

                if (this.studentForm.controls['nickname'].value != '') {
                    userStudent["nickname"] = this.studentForm.controls['nickname'].value
                }

                if (this.studentForm.controls['birthdate'].value != null && this.studentForm.controls['birthdate'].value != undefined) {
                    userStudent["birthdate"] = this.studentForm.controls['birthdate'].value
                    userStudent["age"] = this.studentForm.controls['age'].value
                }

                if (this.studentForm.controls['country'].value != '') {
                    userStudent["country"] = this.studentForm.controls['country'].value
                }

                if (this.studentForm.controls['gender'].value != '') {
                    userStudent["gender"] = this.studentForm.controls['gender'].value
                }

                if (this.studentForm.controls['fundingSource'].value != '') {
                    userStudent["fundingSource"] = this.studentForm.controls['fundingSource'].value
                }

                if (this.studentForm.controls['latestCompleted'].value != '') {
                    userStudent["latestCompleted"] = this.studentForm.controls['latestCompleted'].value
                }

                if (this.studentForm.controls['studyArea'].value != '') {
                    userStudent["studyArea"] = this.studentForm.controls['studyArea'].value
                }

                if (this.studentForm.controls['grades'].value != '') {
                    userStudent["grades"] = this.studentForm.controls['grades'].value
                }

                if (this.studentForm.controls['english'].value != '') {
                    userStudent["english"] = this.studentForm.controls['english'].value
                }

                if (this.studentForm.controls['testScore'].value != '') {
                    userStudent["testScore"] = this.studentForm.controls['testScore'].value
                }

                if (this.studentForm.controls['studyLevel'].value != '') {
                    userStudent["studyLevel"] = this.studentForm.controls['studyLevel'].value
                }

                if (this.studentForm.controls['planStudyArea'].value != '') {
                    userStudent["planStudyArea"] = this.studentForm.controls['planStudyArea'].value
                }

                if (this.studentForm.controls['major'].value != '') {
                    userStudent["major"] = this.studentForm.controls['major'].value
                }

                if (this.studentForm.controls['studyCountry'].value != '') {
                    userStudent["studyCountry"] = this.studentForm.controls['studyCountry'].value
                }

                if (this.studentForm.controls['studyState'].value != '') {
                    userStudent["studyState"] = this.studentForm.controls['studyState'].value
                }

                if (this.studentForm.controls['firstSchool'].value != '') {
                    userStudent["firstSchool"] = this.studentForm.controls['firstSchool'].value
                }

                if (this.studentForm.controls['secondSchool'].value != '') {
                    userStudent["secondSchool"] = this.studentForm.controls['secondSchool'].value
                }

                if (this.studentForm.controls['thirdSchool'].value != '') {
                    userStudent["thirdSchool"] = this.studentForm.controls['thirdSchool'].value
                }

                this.studentService.update(userStudent, localStorage.detailId).subscribe(() => {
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

    onSelectCountry() {
        const countryCode = this.studentForm.controls['country'].value

        this.countryService.getStates(countryCode).subscribe((res: any) => {
            this.states = res.map((res) => {
                return { name: res.region }
            })
        })


    }

    populateGenders() {
        this.catalogService.getGenders().subscribe((res) => {
            this.genders = res
        })
    }

    populateAges() {
        this.catalogService.getAges().subscribe((res) => {
            this.ages = res
        })
    }

    populateStudylevels() {
        this.catalogService.getStudyLevel().subscribe((res) => {
            this.studyLevels = res
        })
    }

    populateStudyareas() {
        this.catalogService.getStudyArea().subscribe((res) => {
            this.studyAreas = res
        })
    }

    populateFundingSources() {
        this.catalogService.getFundingSources().subscribe((res) => {
            this.fundingSources = res
        })
    }

    populateSchools() {
        this.schoolService.getAll().subscribe((res) => {
            this.schools = res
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
            this.studentForm.controls['image'].setValue(null);

        }

    }

    saveProfileImage(file: FormData, userId) {
        this.userService.saveProfileImage(file, userId).subscribe((res) => {
            this.searchImage()
            this.syncService.syncImage.next(true)

        })
    }

    searchImage() {
        this.userService.searchImage(localStorage.userId).subscribe((res) => {
            if (res instanceof ArrayBuffer) {
                if (res.byteLength > 43) {
                    var blobFile = new Blob([res])
                    const url = URL.createObjectURL(blobFile);
                    this.url.set(url)
                } else {
                    this.url.set("public/user.png")

                }
            } else {
                this.url.set("public/user.png")
            }
            this.isLoading.set(false)
        })
    }

    async getAge() {
        const fechaNacimiento = this.studentForm.controls['birthdate'].value
        // Convertir la fecha de nacimiento a un objeto Date
        const fechaNac = new Date(fechaNacimiento);
        const hoy = new Date(); // Obtener la fecha actual

        // Calcular la diferencia en años
        let edad = hoy.getFullYear() - fechaNac.getFullYear();

        // Ajustar si aún no ha pasado el cumpleaños este año
        const mesActual = hoy.getMonth();
        const mesNacimiento = fechaNac.getMonth();
        if (
            mesNacimiento > mesActual || // Si el mes de nacimiento es mayor al actual
            (mesNacimiento === mesActual && hoy.getDate() < fechaNac.getDate()) // O si es el mismo mes pero el día actual es menor al día de nacimiento
        ) {
            edad--; // Restar un año
        }
        this.studentForm.controls['age'].setValue(edad);

    }
}

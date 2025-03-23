import { CommonModule, DecimalPipe } from '@angular/common';
import {
    ChangeDetectionStrategy,
    Component,
    EventEmitter,
    inject,
    OnDestroy,
    OnInit,
    Output,
    signal,
    ViewChild,
    ViewEncapsulation,
    WritableSignal,
} from '@angular/core';
import { FormControl, UntypedFormBuilder, UntypedFormGroup, Validators, ReactiveFormsModule, FormsModule, NgForm, } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatInputModule } from '@angular/material/input';
import { Router } from '@angular/router';
import { ApexOptions, NgApexchartsModule } from 'ng-apexcharts';
import { Subject, takeUntil } from 'rxjs';
import { CountryService } from 'app/services/country.service';
import { CatalogService } from 'app/services/catalog.service';
import { MatSelectModule } from '@angular/material/select';
import { StudentService } from 'app/services/students.service';
import Swal from 'sweetalert2';
import { FileService } from 'app/services/file.service';
import { PaymentService } from 'app/services/payment.service';
import { NumberRestricDirective } from '../../../../@fuse/directives/restrictNumber.directive';
import {
    MatDialog,
    MAT_DIALOG_DATA,
    MatDialogTitle,
    MatDialogContent,
    MatDialogRef,
    MatDialogActions,
} from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDatepicker, MatDatepickerModule } from '@angular/material/datepicker';
import { LoaderService } from 'app/services/loader.service';

declare global {
    interface Window {
        Stripe?: any;
    }
}
@Component({
    selector: 'search-school',
    templateUrl: 'search.component.html',
    encapsulation: ViewEncapsulation.None,
    changeDetection: ChangeDetectionStrategy.OnPush,
    standalone: true,
    imports: [
        MatButtonModule,
        MatIconModule,
        MatMenuModule,
        MatButtonToggleModule,
        MatInputModule,
        NgApexchartsModule,
        MatTooltipModule,
        DecimalPipe,
        ReactiveFormsModule,
        FormsModule,
        CommonModule,
        MatSelectModule,
        NumberRestricDirective
    ],
})
export class SearchSchoolComponent implements OnInit, OnDestroy {
    @ViewChild('searchNgForm') searchNgForm: NgForm;

    @Output()
    endProcess = new EventEmitter<Object>();

    searchForm: UntypedFormGroup;
    countries: any
    genders: any
    ages: any
    studyLevels: any
    studyAreas: any
    public studentsCount: WritableSignal<any | undefined> = signal(undefined)
    dataSent: any
    public updateDisabled: WritableSignal<any | undefined> = signal(true)
    public purchaseDisabled: WritableSignal<any | undefined> = signal(true)

    dialog = inject(MatDialog);

    /**
     * Constructor
     */
    constructor(
        private _router: Router,
        private _formBuilder: UntypedFormBuilder,
        private countryService: CountryService,
        private catalogService: CatalogService,
        private studentService: StudentService,
        private fileService: FileService,
        private paymentService: PaymentService,
        private loaderService: LoaderService
    ) { }

    /**
     * On init
     */
    ngOnInit(): void {
        this.populateCountries()
        this.populateAges()
        this.populateGenders()
        this.populateStudyareas()
        this.populateStudylevels()
        this.searchForm = this._formBuilder.group({
            citizenship: new FormControl('', [,]),
            location: new FormControl('', []),
            gender: new FormControl('', []),
            age: new FormControl('', []),
            studyArea: new FormControl('', []),
            studyLevel: new FormControl('', []),
            startDate: new FormControl('', []),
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

    search() {
        const data = {}

        if (this.searchForm.controls['citizenship'].value != '' && this.searchForm.controls['citizenship'].value != null) {
            data["country"] = this.searchForm.controls['citizenship'].value
        }

        if (this.searchForm.controls['location'].value != '' && this.searchForm.controls['location'].value != null) {
            data["studyCountry"] = this.searchForm.controls['location'].value
        }

        if (this.searchForm.controls['gender'].value != '' && this.searchForm.controls['gender'].value != null) {
            data["gender"] = this.searchForm.controls['gender'].value
        }

        if (this.searchForm.controls['studyArea'].value != '' && this.searchForm.controls['studyArea'].value != null) {
            data["studyArea"] = this.searchForm.controls['studyArea'].value
        }

        if (this.searchForm.controls['studyLevel'].value != '' && this.searchForm.controls['studyLevel'].value != null) {
            data["studyLevel"] = this.searchForm.controls['studyLevel'].value
        }

        if (this.searchForm.controls['age'].value != '' && this.searchForm.controls['age'].value != null) {
            data["age"] = this.searchForm.controls['age'].value
        }

        this.dataSent = data

        this.studentService.searchStudentsCount(data).subscribe((response) => {
            if (response.hasOwnProperty("error")) {
                Swal.fire({
                    icon: 'error',
                    title: 'Error',
                    text: response.error,
                    confirmButtonColor: '#2962ff',
                });
            } else {
                this.studentsCount.set(response.count)
                if (response.count > 0) {
                    this.purchaseDisabled.set(false)
                } else {
                    this.purchaseDisabled.set(true)
                }
            }
        })
    }

    createFile(paymentId) {
        this.fileService.createFile(this.dataSent, localStorage.detailId, paymentId).subscribe((response) => {
            if (response instanceof ArrayBuffer) {
                this.loaderService.hide()

                const link = document.createElement('a');
                var blobFile = new Blob([response])
                const url = URL.createObjectURL(blobFile);
                link.href = url;
                link.download = localStorage.schoolName + ".csv";
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
                URL.revokeObjectURL(link.href);
                this.resetForm()
                Swal.fire({
                    icon: 'success',
                    title: 'File downloaded',
                    confirmButtonColor: '#2962ff',
                });
            }
        })
    }


    onChangeUpdate() {
        if (this.searchForm.controls['citizenship'].value != '') {
            this.updateDisabled.set(false)
        }

        if (this.searchForm.controls['location'].value != '') {
            this.updateDisabled.set(false)
        }

        if (this.searchForm.controls['gender'].value != '') {
            this.updateDisabled.set(false)
        }

        if (this.searchForm.controls['studyArea'].value != '') {
            this.updateDisabled.set(false)
        }

        if (this.searchForm.controls['studyLevel'].value != '') {
            this.updateDisabled.set(false)
        }

        if (this.searchForm.controls['age'].value != '') {
            this.updateDisabled.set(false)
        }
    }

    populateCountries() {
        this.countryService.getCountries().subscribe((res) => {
            this.countries = res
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

    resetForm() {
        this.searchForm.reset()
        this.updateDisabled.set(true)
        this.purchaseDisabled.set(true)
        this.studentsCount.set(0)
    }

    openDialog() {
        const dialogRef = this.dialog.open(DialogPayment, {
            height: '600px',
            width: '400px',
            data: this.studentsCount
        });

        dialogRef.componentInstance.createFile.subscribe((data) => {
            this.dialog.closeAll()
            this.createFile(data)
        });

    }

}



@Component({
    selector: 'dialog-payment',
    templateUrl: 'dialogPayment.component.html',
    styles: [
        `
            .input-stripe-custom {
                border: 1px solid #ccc;
                border-radius: 4px;
                padding: 1%;
                width: 100%;
            }

            .cvc-stripe-custom {
                border: 1px solid #ccc;
                border-radius: 4px;
                padding: 1%;
                width: 95%;
            }

            .exp-stripe-custom {
                border: 1px solid #ccc;
                border-radius: 4px;
                padding: 1%;
                width: 95%;
                margin-left:5%;
            }
        `
    ],
    imports: [
        MatDialogTitle,
        MatDialogContent,
        MatDialogActions,
        MatFormFieldModule,
        MatInputModule,
        FormsModule,
        MatButtonModule,
        NumberRestricDirective,
        MatNativeDateModule,
        MatDatepickerModule,
        ReactiveFormsModule,
        FormsModule,
        CommonModule,
    ],
    standalone: true,

})
export class DialogPayment implements OnInit {
    @Output()
    createFile = new EventEmitter<Object>();

    data = inject(MAT_DIALOG_DATA);
    readonly dialogRef = inject(MatDialogRef<DialogPayment>);
    private readonly STRIPE: any
    private elementStripe: any
    cardNumber: any;
    cardCvv: any;
    cardExp: any;
    paymentForm: any;
    paymentId: any

    constructor(
        private _formBuilder: UntypedFormBuilder,
        private loaderService: LoaderService,
        private paymentService: PaymentService

    ) {
        this.STRIPE = window.Stripe('pk_test_51QuxOrPq3cN6tJ4quk5hSVxt4QMD9134PTVujdN2DM1Drf5jvoPtqlxhmSRQf5xEf8ve8vcsFOOAIdC6aVQijABc007BBTCNtx')
        this.paymentForm = this._formBuilder.group({
            cardNumber: new FormControl(false, [Validators.required, Validators.requiredTrue]),
            cvc: new FormControl(false, [Validators.required, Validators.requiredTrue]),
            expiredDate: new FormControl(false, [Validators.required, Validators.requiredTrue]),
        });
    }

    ngOnInit(): void {
        this.createStripeElement()
    }

    onNoClick(): void {
        this.dialogRef.close();
    }

    private createStripeElement = () => {
        const style = {
            base: {
                color: '#585858',
                fontWeight: 200,
                fontFamily: '\'Poppins\', sans-serif',
                fontSize: '18px',
                '::placeholder': {
                    color: '#E3E2EC',
                },
            },
            invalid: {
                color: '#dc3545',
            },
        };

        //TODO: SDK de Stripe inicia la generacion de elementos
        this.elementStripe = this.STRIPE.elements({
            fonts: [
                {
                    cssSrc:
                        'https://fonts.googleapis.com/css2?family=Poppins:wght@200;300;400&display=swap',
                },
            ],
        });

        //TODO: SDK Construimos los inputs de tarjeta, cvc, fecha con estilos
        const cardNumber = this.elementStripe.create('cardNumber', {
            placeholder: '0000 0000 0000 0000',
            style,
            classes: {
                base: 'input-stripe-custom'
            },
        });
        const cardExp = this.elementStripe.create('cardExpiry', {
            placeholder: 'MM/AA',
            style,
            classes: {
                base: 'exp-stripe-custom'
            },
        });
        const cardCvc = this.elementStripe.create('cardCvc', {
            placeholder: '000',
            style,
            classes: {
                base: 'cvc-stripe-custom'
            },
        });

        //TODO: SDK Montamos los elementos en nuestros DIV identificados on el #id
        cardNumber.mount('#card');
        cardExp.mount('#exp');
        cardCvc.mount('#cvc');

        this.cardNumber = cardNumber;
        this.cardExp = cardExp;
        this.cardCvv = cardCvc;

        //TODO: Escuchamos los eventos del SDK
        this.cardNumber.addEventListener('change', this.onChangeCard.bind(this));
        this.cardExp.addEventListener('change', this.onChangeExp.bind(this));
        this.cardCvv.addEventListener('change', this.onChangeCvv.bind(this));
    }

    async purchase() {
        this.loaderService.show("Making payment...")
        const { token } = await this.STRIPE.createToken(this.cardNumber)

        if (!token.hasOwnProperty('id')) {
            this.loaderService.hide()
            Swal.fire({
                icon: 'error',
                title: 'Error',
                text: "An error occurred while trying to pay",
                confirmButtonColor: '#2962ff',
            });

        } else {
            const schoolId = localStorage.detailId

            const paymentData = {
                token: token.id,
                count: this.data()
            }

            this.paymentService.pay(schoolId, paymentData).subscribe((responseIntent: any) => {
                if (!responseIntent.hasOwnProperty('error')) {
                    this.STRIPE.handleCardPayment(responseIntent.data.client_secret).then((responseConfirm) => {
                        console.log(responseConfirm.paymentIntent)
                        if (responseConfirm.paymentIntent.status.includes('succe')) {
                            this.loaderService.changeMessage("Getting information...")
                            this.paymentId = responseConfirm.paymentIntent.id
                            this.createFile.emit(this.paymentId)
                        } else {
                            Swal.fire({
                                icon: 'error',
                                title: 'Error',
                                text: 'Error',
                                confirmButtonColor: '#2962ff',
                            });
                        }
                    })
                } else {
                    Swal.fire({
                        icon: 'error',
                        title: 'Error',
                        text: responseIntent.error,
                        confirmButtonColor: '#2962ff',
                    });
                }
            })
        }
    }

    onChangeCard({ error }: any) {
        this.paymentForm.patchValue({ cardNumber: !error });
    }

    onChangeCvv({ error }: any) {
        this.paymentForm.patchValue({ cvc: !error });
    }

    onChangeExp({ error }: any) {
        this.paymentForm.patchValue({ expiredDate: !error });
    }





}

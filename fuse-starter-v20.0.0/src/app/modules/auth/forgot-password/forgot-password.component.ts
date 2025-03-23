import { Component, OnInit, ViewChild, ViewEncapsulation } from '@angular/core';
import {
    FormControl,
    FormsModule,
    NgForm,
    ReactiveFormsModule,
    UntypedFormBuilder,
    UntypedFormGroup,
    Validators,
} from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Router, RouterLink } from '@angular/router';
import { fuseAnimations } from '@fuse/animations';
import { FuseAlertComponent, FuseAlertType } from '@fuse/components/alert';
import { AuthService } from 'app/core/auth/auth.service';
import { finalize } from 'rxjs';
import { AuthenticationService } from 'app/services/authentication.service'
import Swal from 'sweetalert2';
import { MailService } from 'app/services/mail.service';
import { CommonModule } from '@angular/common';
import CryptoJS from 'crypto-js';
import { environment } from "../../../../environments/environment";

@Component({
    selector: 'auth-forgot-password',
    templateUrl: './forgot-password.component.html',
    encapsulation: ViewEncapsulation.None,
    animations: fuseAnimations,
    standalone: true,
    imports: [
        FuseAlertComponent,
        FormsModule,
        ReactiveFormsModule,
        MatFormFieldModule,
        MatInputModule,
        MatButtonModule,
        MatProgressSpinnerModule,
        RouterLink,
        CommonModule
    ],
})
export class AuthForgotPasswordComponent implements OnInit {
    @ViewChild('forgotPasswordNgForm') forgotPasswordNgForm: NgForm;

    alert: { type: FuseAlertType; message: string } = {
        type: 'success',
        message: '',
    };

    public message: string = '';
    resetPasswordForm: UntypedFormGroup;
    showAlert: boolean = false;
    code: string = ''
    codeEnc: string = ''

    disabledButton: boolean = false
    codeValidated: boolean = false;
    emailSend: boolean = false;
    passwordConfirm: boolean = false;
    codeMessage: string = ''

    /**
     * Constructor
     */
    constructor(
        private _authService: AuthService,
        private _formBuilder: UntypedFormBuilder,
        private authenticationService: AuthenticationService,
        private mailService: MailService,
        private _router: Router,
        
    ) { }

    // -----------------------------------------------------------------------------------------------------
    // @ Lifecycle hooks
    // -----------------------------------------------------------------------------------------------------

    /**
     * On init
     */
    ngOnInit(): void {
        // Create the form
        this.resetPasswordForm = this._formBuilder.group({
            email: new FormControl('', [Validators.required, Validators.email]),
            password: new FormControl('', [Validators.required]),
            code: new FormControl('', [Validators.required]),
            confirmPassword: new FormControl('', [Validators.required])
        });
    }

    // -----------------------------------------------------------------------------------------------------
    // @ Public methods
    // -----------------------------------------------------------------------------------------------------




    generateCode() {
        var min = 100000;
        var max = 999999;

        var x = Math.floor(Math.random() * (max - min + 1) + min);
        const encript = this.encriptar(x.toString())
        return {
            encripted: encript,
            code: x.toString()
        }
    }

    encriptar(numero) {
        const ciphertext = btoa(numero)

        return ciphertext
    }

    sendMail() {
        const data = {
            email: this.resetPasswordForm.controls['email'].value
        }
        this.disabledButton = true
        this.authenticationService.validate(data).subscribe((res) => {
            if (!res.hasOwnProperty('error')) {
                const codes = this.generateCode()
                this.code = codes.code
                this.codeEnc = codes.encripted
                const dataCode = {
                    email: this.resetPasswordForm.controls['email'].value,
                    code: this.codeEnc
                }
                this.mailService.sendCode(dataCode).subscribe((code: any) => {
                    if (!code.hasOwnProperty('error')) {
                        this.emailSend = true;
                        Swal.fire({
                            icon: 'success',
                            title: 'Email sent',
                            confirmButtonColor: '#2962ff',
                        });
                    } else {
                        this.emailSend = false;
                        this.disabledButton = false
                        Swal.fire({
                            icon: 'error',
                            title: 'Error',
                            text: code.error,
                            confirmButtonColor: '#2962ff',
                        });
                    }
                })

            } else {
                Swal.fire({
                    icon: 'error',
                    title: 'Error',
                    text: res.error,
                    confirmButtonColor: '#2962ff',
                });
            }
        })

    }

    validateCode() {
        if (this.code == this.resetPasswordForm.controls['code'].value) {
            this.codeValidated = true;
            this.codeMessage = ''
        } else {
            this.codeValidated = false;
            this.codeMessage = 'Código incorrecto'

        }
    }

    validatePassword(){
        const password = this.resetPasswordForm.controls['password'].value;
        const confirmPassword = this.resetPasswordForm.controls['confirmPassword'].value;
    
        if(password == confirmPassword){
          this.message = "";
          this.passwordConfirm = true
        }else{
          this.passwordConfirm = false
          this.message = "La contraseña debe coincidir"
        }
    
    }

    changePassword(){
        const data = {
            email: this.resetPasswordForm.controls['email'].value,
            password: this.resetPasswordForm.controls['password'].value
        }

        this.authenticationService.changePassword(data).subscribe((response)=>{
            if(!response.hasOwnProperty('error')){
                Swal.fire({
                    icon: 'success',
                    title: 'Password changed',
                    confirmButtonColor: '#2962ff',
                }).finally(()=>{
                    this._router.navigate(['/sign-in']);
                });
            }else{
                Swal.fire({
                    icon: 'error',
                    title: 'Error',
                    text: response.error,
                    confirmButtonColor: '#2962ff',
                });
            }
        })
    }
}

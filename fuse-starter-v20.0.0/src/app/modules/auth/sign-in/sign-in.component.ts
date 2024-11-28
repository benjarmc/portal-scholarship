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
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { fuseAnimations } from '@fuse/animations';
import { FuseAlertComponent, FuseAlertType } from '@fuse/components/alert';
import { AuthService } from 'app/core/auth/auth.service';
import { AuthenticationService } from 'app/services/authentication.service';

@Component({
    selector: 'auth-sign-in',
    templateUrl: './sign-in.component.html',
    encapsulation: ViewEncapsulation.None,
    animations: fuseAnimations,
    standalone: true,
    imports: [
        RouterLink,
        FuseAlertComponent,
        FormsModule,
        ReactiveFormsModule,
        MatFormFieldModule,
        MatInputModule,
        MatButtonModule,
        MatIconModule,
        MatCheckboxModule,
        MatProgressSpinnerModule,
    ],
})
export class AuthSignInComponent implements OnInit {
    @ViewChild('signInNgForm') signInNgForm: NgForm;

    alert: { type: FuseAlertType; message: string } = {
        type: 'success',
        message: '',
    };
    signInForm: UntypedFormGroup;
    showAlert: boolean = false;

    /**
     * Constructor
     */
    constructor(
        private _activatedRoute: ActivatedRoute,
        private _authService: AuthenticationService,
        private _formBuilder: UntypedFormBuilder,
        private _router: Router
    ) { }

    // -----------------------------------------------------------------------------------------------------
    // @ Lifecycle hooks
    // -----------------------------------------------------------------------------------------------------

    /**
     * On init
     */
    ngOnInit(): void {
        // Create the form
        this.signInForm = this._formBuilder.group({
            email: new FormControl('', [Validators.required, Validators.email]),
            password: new FormControl('', [Validators.required]),
            rememberMe: [''],
        });

        const accessToken = localStorage.accessToken
        if(accessToken != undefined){
            if(localStorage.type == "school"){
                //window.location.href = "school/dashboard"
                this._router.navigate(['school/dashboard']);
            }else{
                //window.location.href = "student/dashboard"
                this._router.navigate(['school/dashboard']);
            }

        }
    }

    // -----------------------------------------------------------------------------------------------------
    // @ Public methods
    // -----------------------------------------------------------------------------------------------------

    /**
     * Sign in
     */
    signIn(): void {
        // Return if the form is invalid
        if (this.signInForm.invalid) {
            return;
        }

        // Disable the form
        this.signInForm.disable();

        // Hide the alert
        this.showAlert = false;

        const credentials = this.signInForm.value;
        // Sign in
        this._authService.signIn(credentials.email, credentials.password).subscribe({
            next: (res: any) => {
                if (res.token) {
                    localStorage.setItem("accessToken", res.token)
                    localStorage.setItem("type", res.type)
                    localStorage.setItem("firstname", res.firstname)
                    localStorage.setItem("lastname", res.lastname)
                    localStorage.setItem("email", res.email)
                    localStorage.setItem("userId", res.userId)
                    localStorage.setItem("detailId", res.detailId)
                    if(res.type == "school"){
                        window.location.href = "school/dashboard"
                    }else{
                        window.location.href = "student/dashboard"

                    }
                }
            },
            error: (err: any) => {
                // Re-enable the form
                this.signInForm.enable();

                // Reset the form
                this.signInNgForm.resetForm();

                // Set the alert
                this.alert = {
                    type: 'error',
                    message: err.error.message,
                };

                // Show the alert
                this.showAlert = true;

                setTimeout(() => {
                    this.showAlert = false;
                }, 2000);

            }
        }


        );
    }
}

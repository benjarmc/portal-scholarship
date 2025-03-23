import {Component, OnInit, ViewChild, ViewEncapsulation} from '@angular/core';
import {
    FormControl,
    FormsModule,
    NgForm,
    ReactiveFormsModule,
    UntypedFormBuilder,
    UntypedFormGroup,
    Validators,
} from '@angular/forms';
import {MatButtonModule} from '@angular/material/button';
import {MatCheckboxModule} from '@angular/material/checkbox';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatIconModule} from '@angular/material/icon';
import {MatInputModule} from '@angular/material/input';
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';
import {ActivatedRoute, Router, RouterLink} from '@angular/router';
import {fuseAnimations} from '@fuse/animations';
import {FuseAlertComponent, FuseAlertType} from '@fuse/components/alert';
import {AuthenticationService} from 'app/services/authentication.service';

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

    // Alert configuration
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
    ) {}

    /**
     * Lifecycle hook: OnInit
     */
    ngOnInit(): void {
        this.initForm();
        this.checkExistingSession();
    }

    /**
     * Initialize the sign-in form
     */
    private initForm(): void {
        this.signInForm = this._formBuilder.group({
            email: new FormControl('', [Validators.required, Validators.email]),
            password: new FormControl('', [Validators.required]),
            rememberMe: new FormControl(false),
        });
    }

    /**
     * Check for an existing session and redirect if a token is found
     */
    private checkExistingSession(): void {
        const accessToken = localStorage.getItem('accessToken');
        const userType = localStorage.getItem('type');

        if (accessToken) {
            this.redirectUser(userType);
        }
    }

    /**
     * Redirect the user based on their type
     */
    private redirectUser(userType: string | null): void {
        const routes: { [key: string]: string } = {
            school: 'school/dashboard',
            admin: 'admin/dashboard',
            student: 'student/dashboard',
        };

        const route = routes[userType || 'school'] || 'school/dashboard';
        this._router.navigate([route]);
    }

    /**
     * Handle sign-in form submission
     */
    signIn(): void {
        if (this.signInForm.invalid) {
            return;
        }

        this.signInForm.disable();
        this.showAlert = false;

        const { email, password } = this.signInForm.value;

        this._authService.signIn(email, password).subscribe({
            next: (res) => this.handleSignInSuccess(res),
            error: (err) => this.handleSignInError(err),
        });
    }

    /**
     * Handle successful sign-in
     */
    private handleSignInSuccess(res: any): void {
        this.storeUserData(res);
        this.redirectUser(res.type);
    }

    /**
     * Store user data in localStorage
     */
    private storeUserData(res: any): void {
        console.log(res)
        const userData = {
            accessToken: res.token,
            type: res.type,
            firstname: res.firstname,
            lastname: res.lastname,
            email: res.email,
            userId: res.userId,
            detailId: res.detailId,
        };

        if(res.type == "school"){
            userData["schoolName"] = res.schoolName
        }

        Object.entries(userData).forEach(([key, value]) => {
            localStorage.setItem(key, value);
        });
    }

    /**
     * Handle sign-in error
     */
    private handleSignInError(err: any): void {
        this.signInForm.enable();
        this.signInNgForm.resetForm();

        this.alert = {
            type: 'error',
            message: err.error?.message || 'An unexpected error occurred.',
        };

        this.showAlert = true;

        setTimeout(() => {
            this.showAlert = false;
        }, 2000);
    }
}

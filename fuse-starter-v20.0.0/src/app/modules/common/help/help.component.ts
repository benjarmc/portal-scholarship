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
import { MailService } from 'app/services/mail.service';
import Swal from 'sweetalert2';

@Component({
    selector: 'help',
    templateUrl: 'help.component.html',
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
        RouterLink
    ],
})
export class HelpComponent implements OnInit, OnDestroy {
    @ViewChild('supportNgForm') supportNgForm: NgForm;

    alert: any;
    supportForm: UntypedFormGroup;

    /**
     * Constructor
     */
    constructor(
        private _router: Router,
        private _formBuilder: UntypedFormBuilder,
        private mailService: MailService
    ) { 
        this.supportForm = this._formBuilder.group({
            name: ['', Validators.required],
            email: ['', [Validators.required, Validators.email]],
            subject: ['', Validators.required],
            message: ['', Validators.required],
        });
    }

    /**
     * On init
     */
    ngOnInit(): void {
        // Get the data
        // Attach SVG fill fixer to all ApexCharts
        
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
        this.supportForm.reset();
        this.supportForm.markAsUntouched()
    }

    /**
     * Send the form
     */
    sendForm(): void {
        if (this.supportForm.valid) {
            this.mailService.sendSupport(this.supportForm.value).subscribe((response: any) => {
                if (!response.hasOwnProperty('error')) {
                    Swal.fire({
                        icon: 'success',
                        title: 'Email sent successfully',
                        confirmButtonColor: '#2962ff',
                    });
                } else {
                    Swal.fire({
                        icon: 'error',
                        title: 'Error saving record',
                        text: response.error,
                        confirmButtonColor: '#2962ff',
                    });
                }
                this.clearForm()
            })
        }
    }


}

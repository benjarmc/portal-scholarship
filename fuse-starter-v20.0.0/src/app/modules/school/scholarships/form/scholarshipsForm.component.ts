import { DecimalPipe } from '@angular/common';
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
import { Router } from '@angular/router';
import { ApexOptions, NgApexchartsModule } from 'ng-apexcharts';
import { Subject, takeUntil } from 'rxjs';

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
        MatSelectModule
    ],
})
export class ScholarshipFormComponent implements OnInit, OnDestroy {
    @ViewChild('searchNgForm') searchNgForm: NgForm;
    
    scholarshipForm: UntypedFormGroup;

    /**
     * Constructor
     */
    constructor(
        private _router: Router,
        private _formBuilder: UntypedFormBuilder,
    ) { }

    /**
     * On init
     */
    ngOnInit(): void {
        // Get the data
        // Attach SVG fill fixer to all ApexCharts
        this.scholarshipForm = this._formBuilder.group({
            university: new FormControl('', [Validators.required, ]),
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
     * On destroy
     */
    ngOnDestroy(): void {
        // Unsubscribe from all subscriptions
    }

    goToAdd(){
        
    }

}

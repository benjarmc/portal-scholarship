import { DecimalPipe } from '@angular/common';
import {
    ChangeDetectionStrategy,
    Component,
    OnDestroy,
    OnInit,
    ViewChild,
    ViewEncapsulation,
} from '@angular/core';
import { FormControl, UntypedFormBuilder, UntypedFormGroup, Validators, ReactiveFormsModule, FormsModule, NgForm,} from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatInputModule } from '@angular/material/input';
import { Router } from '@angular/router';
import { ApexOptions, NgApexchartsModule } from 'ng-apexcharts';
import { Subject, takeUntil } from 'rxjs';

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
        FormsModule
    ],
})
export class SearchSchoolComponent implements OnInit, OnDestroy {
    @ViewChild('searchNgForm') searchNgForm: NgForm;
    
    searchForm: UntypedFormGroup;
    /**
     * Constructor
     */
    constructor(
        private _router: Router,
        private _formBuilder: UntypedFormBuilder,

    ) {}

    /**
     * On init
     */
    ngOnInit(): void {
        this.searchForm = this._formBuilder.group({
            citizenship: new FormControl('', [Validators.required, ]),
            location: new FormControl('', [Validators.required]),
            gender: new FormControl('', [Validators.required]),
            age: new FormControl('', [Validators.required]),
            studyArea: new FormControl('', [Validators.required]),
            studyLevel: new FormControl('', [Validators.required]),
            startDate: new FormControl('', [Validators.required]),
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

    
    
}

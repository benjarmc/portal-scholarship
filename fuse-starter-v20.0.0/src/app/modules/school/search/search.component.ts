import { CommonModule, DecimalPipe } from '@angular/common';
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
import { CountryService } from 'app/services/country.service';
import { CatalogService } from 'app/services/catalog.service';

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
    ],
})
export class SearchSchoolComponent implements OnInit, OnDestroy {
    @ViewChild('searchNgForm') searchNgForm: NgForm;
    
    searchForm: UntypedFormGroup;
    countries: any
    genders: any
    ages: any
    studyLevels: any
    studyAreas: any

    /**
     * Constructor
     */
    constructor(
        private _router: Router,
        private _formBuilder: UntypedFormBuilder,
        private countryService: CountryService,
        private catalogService: CatalogService

    ) {}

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
            citizenship: new FormControl('', [, ]),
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
    
    
}

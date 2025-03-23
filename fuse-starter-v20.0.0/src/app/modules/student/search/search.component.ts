import { CommonModule, DecimalPipe } from '@angular/common';
import {
    ChangeDetectionStrategy,
    Component,
    computed,
    OnDestroy,
    OnInit,
    Signal,
    signal,
    ViewChild,
    ViewEncapsulation,
    WritableSignal,
} from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule, UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatMenuModule } from '@angular/material/menu';
import { MatSelectModule } from '@angular/material/select';
import { MatTooltipModule } from '@angular/material/tooltip';
import { Router } from '@angular/router';
import { NgSelectModule } from '@ng-select/ng-select';
import { ScholarshipService } from 'app/services/scholarship.service';
import { ApexOptions, NgApexchartsModule } from 'ng-apexcharts';
import { Subject, takeUntil } from 'rxjs';
import {MatSliderModule} from '@angular/material/slider'; 
import { CountryService } from 'app/services/country.service';
import { NumberRestricDirective } from '@fuse/directives/restrictNumber.directive';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatPaginator, MatPaginatorModule, PageEvent } from '@angular/material/paginator';
@Component({
    selector: 'search-student',
    templateUrl: 'search.component.html',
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
        MatSelectModule,
        CommonModule,
        NgSelectModule,
        MatSliderModule,
        NumberRestricDirective,
        MatNativeDateModule,
        MatDatepickerModule,
        MatPaginatorModule

    ],
})
export class SearchStudentComponent implements OnInit, OnDestroy {

    scholarshipSearchForm: UntypedFormGroup;
    scholarship : WritableSignal<any|undefined> = signal(undefined)
    scholarships = []
    countries: any
    value = 0
    valueFormated = new Intl.NumberFormat('en-US', {style: 'currency', currency: 'USD'}).format(0)
    pageSize = 6
    currentPage = 1
    pagedItems : WritableSignal<any[]> = signal<any[]>([]); 
    @ViewChild(MatPaginator) paginator: MatPaginator;
    /**
     * Constructor
     */
    constructor(
        private _router: Router,
        private _formBuilder: UntypedFormBuilder,
        private scholarshipService: ScholarshipService,
        private countryService: CountryService
        
        
    ) {
        this.scholarshipSearchForm = this._formBuilder.group({
            value: new FormControl(0, []),
            dueDate: new FormControl('', []),
            country: new FormControl('', []),
            //quantity: new FormControl('', []),
        });
     }

    /**
     * On init
     */
    ngOnInit(): void {
        // Get the data
        // Attach SVG fill fixer to all ApexCharts
        this.populateCountries()
    }

    /**
     * On destroy
     */
    ngOnDestroy(): void {
        // Unsubscribe from all subscriptions
    }

    goToAdd() {
        this._router.navigate(['school/scholarships/add']);
    }

    goToEdit(scholarshipId){
        this._router.navigate(['school/scholarships/watch/' + scholarshipId]);
    }

    async search() {
        let data = {}

        if(this.scholarshipSearchForm.controls['value'].value != 0){
            data['value'] = this.scholarshipSearchForm.controls['value'].value
        }

        if(this.scholarshipSearchForm.controls['dueDate'].value != '' && this.scholarshipSearchForm.controls['dueDate'].value != null){
            data['dueDate'] = this.scholarshipSearchForm.controls['dueDate'].value
        }

        if(this.scholarshipSearchForm.controls['country'].value != ''){
            data['country'] = this.scholarshipSearchForm.controls['country'].value
        }

        /*if(this.scholarshipSearchForm.controls['quantity'].value != '' && this.scholarshipSearchForm.controls['quantity'].value != null){
            data['quantity'] = this.scholarshipSearchForm.controls['quantity'].value
        }
        console.log(data)*/

        await this.scholarshipService.search(data).subscribe({
            next: (res: any) => {
                const formatedValue = res.map((value) => {
                    return {
                        name: value.name,
                        city: value.city,
                        state: value.state,
                        country: this.countries.find((country) => country.code == value.country).name,
                        value: new Intl.NumberFormat('en-US', {style: 'currency', currency: 'USD'}).format(value.value),
                        quantity: value.quantity,
                        dueDate: value.dueDate,
                        ROWID: value.ROWID
                    }
                })
              this.scholarships = formatedValue
              this.setInitialItems(formatedValue)
      
            },
            error: (err: any) => {
      
            }
          })
          
            
    }

    populateCountries() {
        this.countryService.getCountries().subscribe((res) => {
            this.countries = res
            this.scholarshipSearchForm.controls['country'].setValue("us") 

        })
    }

    setValueFormated(){
        this.valueFormated = new Intl.NumberFormat('en-US', {style: 'currency', currency: 'USD'}).format(this.value)
        console.log(this.valueFormated)
    }

    setInitialItems(scholarships){
        const slicedItems = scholarships.slice(0, this.pageSize);
        // Actualizamos la lista paginada
        this.pagedItems.set(slicedItems);
    }

    updatePagedItems(scholarships): void {
        const startIndex = this.currentPage * this.pageSize;
        const endIndex = startIndex + this.pageSize;
    
        // Accedemos al valor del WritableSignal usando items()
        const slicedItems = scholarships.slice(startIndex, endIndex);
        console.log(startIndex, endIndex)
        // Actualizamos la lista paginada
        this.pagedItems.set(slicedItems);
    }
    
      // Método para manejar el cambio de página
    onPageChange(event: PageEvent): void {
        this.currentPage = event.pageIndex;
        this.pageSize = event.pageSize;
        this.updatePagedItems(this.scholarships);
    }
    

}


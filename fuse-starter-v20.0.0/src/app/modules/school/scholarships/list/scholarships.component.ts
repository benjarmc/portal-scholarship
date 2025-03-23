import { CommonModule, DecimalPipe } from '@angular/common';
import {
    ChangeDetectionStrategy,
    Component,
    computed,
    OnDestroy,
    OnInit,
    signal,
    Signal,
    ViewChild,
    ViewEncapsulation,
    WritableSignal,
} from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatTooltipModule } from '@angular/material/tooltip';
import { Router } from '@angular/router';
import { ScholarshipService } from '../../../../services/scholarship.service';
import { ApexOptions, NgApexchartsModule } from 'ng-apexcharts';
import { MatPaginator, MatPaginatorModule, PageEvent } from '@angular/material/paginator';
@Component({
    selector: 'scholarships-school',
    templateUrl: 'scholarships.component.html',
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
        CommonModule,
        MatPaginatorModule
    ],
})
export class ScholarshipSchoolComponent implements OnInit {

    scholarships = []
    //public scholarships: Signal<any> = computed(() => this.scholarship())
    pageSize = 8
    currentPage = 1
    pagedItems : WritableSignal<any[]> = signal<any[]>([]); 
    @ViewChild(MatPaginator) paginator: MatPaginator;
    
    /**
     * Constructor
     */
    constructor(
        private _router: Router,

        private scholarshipService: ScholarshipService
    ) { }

    /**
     * On init
     */
    async ngOnInit() {
        // Get the data
        // Attach SVG fill fixer to all ApexCharts
        await this.getScholarships()
            
    }

    goToAdd() {
        this._router.navigate(['school/scholarships/add']);
    }

    goToEdit(scholarshipId){
        this._router.navigate(['school/scholarships/update/' + scholarshipId]);
    }

    async getScholarships() {
        const schoolId = localStorage.detailId

        await this.scholarshipService.getBySchoolId(schoolId).subscribe({
            next: (res: any) => {
              this.scholarships = res
              this.setInitialItems(res)
            },
            error: (err: any) => {
      
            }
          })

          
          
            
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

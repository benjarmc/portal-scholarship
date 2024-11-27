import { CommonModule, DecimalPipe } from '@angular/common';
import {
    ChangeDetectionStrategy,
    Component,
    computed,
    OnDestroy,
    OnInit,
    signal,
    Signal,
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
        CommonModule
    ],
})
export class ScholarshipSchoolComponent implements OnInit {

    scholarship : WritableSignal<any|undefined> = signal(undefined)
    public scholarships: Signal<any> = computed(() => this.scholarship())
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
              this.scholarship.set(res)
      
            },
            error: (err: any) => {
      
            }
          })
          
            
    }


}

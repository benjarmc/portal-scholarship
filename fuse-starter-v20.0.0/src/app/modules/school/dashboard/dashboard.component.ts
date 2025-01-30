import { DecimalPipe } from '@angular/common';
import {
    ChangeDetectionStrategy,
    Component,
    computed,
    OnDestroy,
    OnInit,
    Signal,
    signal,
    ViewEncapsulation,
    WritableSignal,
} from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatTooltipModule } from '@angular/material/tooltip';
import { Router } from '@angular/router';
import { ScholarshipService } from 'app/services/scholarship.service';
import { StudentService } from 'app/services/students.service';
import { ApexOptions, NgApexchartsModule } from 'ng-apexcharts';
import { Subject, takeUntil } from 'rxjs';

@Component({
    selector: 'dashboard-school',
    templateUrl: 'dashboard.component.html',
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
    ],
})
export class DashboardSchoolComponent implements OnInit, OnDestroy {

    scholarship: WritableSignal<any | undefined> = signal(undefined)
    public scholarships: Signal<any> = computed(() => this.scholarship())
    public studentsCount : WritableSignal<any | undefined> = signal(undefined)

    /**
     * Constructor
     */
    constructor(
        private _router: Router,
        private scholarshipService: ScholarshipService,
        private studentService: StudentService,

    ) { }

    /**
     * On init
     */
    async ngOnInit(): Promise<void> {
        // Get the data
        // Attach SVG fill fixer to all ApexCharts
        await this.getScholarships()
        
        await this.getCount()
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

    async getCount() {

        await this.studentService.getCount().subscribe({
            next: (res: any) => {
                this.studentsCount.set(res.students.length.toLocaleString('en'))

            },
            error: (err: any) => {

            }
        })

    }


}

import { DecimalPipe } from '@angular/common';
import {
    ChangeDetectionStrategy,
    Component,
    OnDestroy,
    OnInit,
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
import { ApexOptions, NgApexchartsModule } from 'ng-apexcharts';
import { Subject, takeUntil } from 'rxjs';
import { MatTableModule } from '@angular/material/table';
import { ScholarshipApplicationService } from 'app/services/scholarshipApplication.service';

const ELEMENT_DATA: any[] = [
    { scholarshipName: '03/11/2024', value: '03/11/2024', dueDate: '03/11/2024', status: 'Applied' },
    { scholarshipName: '03/11/2024', value: '03/11/2024', dueDate: '03/11/2024', status: 'Applied' },
    { scholarshipName: '03/11/2024', value: '03/11/2024', dueDate: '03/11/2024', status: 'Applied' },
    { scholarshipName: '03/11/2024', value: '03/11/2024', dueDate: '03/11/2024', status: 'Applied' },
    { scholarshipName: '03/11/2024', value: '03/11/2024', dueDate: '03/11/2024', status: 'Applied' },
    { scholarshipName: '03/11/2024', value: '03/11/2024', dueDate: '03/11/2024', status: 'Applied' },

];
@Component({
    selector: 'dashboard-student',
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
        MatTableModule
    ],
})
export class DashboardStudentComponent implements OnInit, OnDestroy {

    public scholarshipsCount: WritableSignal<any | undefined> = signal(undefined)
    displayedColumns: string[] = ['scholarshipName', 'value', 'dueDate', 'status'];
    dataSource = ELEMENT_DATA;
    scholarshipsApplications: WritableSignal<any | undefined> = signal(undefined)
    /**
     * Constructor
     */
    constructor(
        private _router: Router,
        private scholarshipService: ScholarshipService,
        private scholarshipApplicationService: ScholarshipApplicationService
    ) { }

    /**
     * On init
     */
    ngOnInit(): void {
        // Get the data
        // Attach SVG fill fixer to all ApexCharts
        this.getCount()
        this.getApplications()
    }

    /**
     * On destroy
     */
    ngOnDestroy(): void {
        // Unsubscribe from all subscriptions
    }

    async getCount() {

        await this.scholarshipService.getCount().subscribe({
            next: (res: any) => {
                this.scholarshipsCount.set(res.scholarships.length.toLocaleString('en'))

            },
            error: (err: any) => {

            }
        })

    }

    goToSearch() {
        this._router.navigate(['/student/search']);
    }

    async getApplications() {
        const studentId = localStorage.detailId
        await this.scholarshipApplicationService.getByStudentId(studentId).subscribe({
            next: (res: any) => {

                this.scholarshipsApplications.set(res.map((scApplication) => {
                    return {
                        scholarshipName: scApplication.scholarships.name,
                        value: new Intl.NumberFormat('en-US', {style: 'currency', currency: 'USD'}).format(scApplication.scholarships.value),
                        dueDate: scApplication.scholarships.dueDate,
                        status: scApplication.scholarshipsApplications.status,
                    }
                }))

            },
            error: (err: any) => {

            }
        })

    }



}

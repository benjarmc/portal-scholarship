import { DecimalPipe } from '@angular/common';
import {
    ChangeDetectionStrategy,
    Component,
    OnDestroy,
    OnInit,
    ViewEncapsulation,
} from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatTooltipModule } from '@angular/material/tooltip';
import { Router } from '@angular/router';
import { ApexOptions, NgApexchartsModule } from 'ng-apexcharts';
import { Subject, takeUntil } from 'rxjs';
import {MatTableModule} from '@angular/material/table';

const ELEMENT_DATA: any[] = [
    {purchaseDate: '03/11/2024', lastDownload: '03/11/2024', listName: 'listName', downloadList: 'downloadList', receipt: 'receipt'},
    {purchaseDate: '03/11/2024', lastDownload: '03/11/2024', listName: 'listName', downloadList: 'downloadList', receipt: 'receipt'},
    {purchaseDate: '03/11/2024', lastDownload: '03/11/2024', listName: 'listName', downloadList: 'downloadList', receipt: 'receipt'},
    {purchaseDate: '03/11/2024', lastDownload: '03/11/2024', listName: 'listName', downloadList: 'downloadList', receipt: 'receipt'},
  ];
@Component({
    selector: 'downloads-school',
    templateUrl: 'downloads.component.html',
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
export class DownloadsSchoolComponent implements OnInit, OnDestroy {
    displayedColumns: string[] = ['purchaseDate', 'lastDownload', 'listName', 'downloadList', 'receipt'];
    dataSource = ELEMENT_DATA;
    /**
     * Constructor
     */
    constructor(
        private _router: Router
    ) {}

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

    
}

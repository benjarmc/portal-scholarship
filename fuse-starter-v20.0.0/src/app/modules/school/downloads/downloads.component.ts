import { DecimalPipe } from '@angular/common';
import {
    ChangeDetectionStrategy,
    Component,
    OnDestroy,
    OnInit,
    signal,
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
import { ApexOptions, NgApexchartsModule } from 'ng-apexcharts';
import { Subject, takeUntil } from 'rxjs';
import { MatTableModule } from '@angular/material/table';
import { FileService } from 'app/services/file.service';
import { MatPaginator, MatPaginatorModule, PageEvent } from '@angular/material/paginator';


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
        MatTableModule,
        MatPaginatorModule
    ],
})
export class DownloadsSchoolComponent implements OnInit, OnDestroy {
    displayedColumns: string[] = ['purchaseDate', 'listName', 'downloadList', 'receipt'];
    downloads = []
    pageSize = 5
    currentPage = 1
    pagedItems : WritableSignal<any[]> = signal<any[]>([]); 
    @ViewChild(MatPaginator) paginator: MatPaginator;
    /**
     * Constructor
     */
    constructor(
        private _router: Router,
        private fileService: FileService
    ) { }

    /**
     * On init
     */
    ngOnInit(): void {
        // Get the data
        // Attach SVG fill fixer to all ApexCharts
        this.getFiles()
    }

    /**
     * On destroy
     */
    ngOnDestroy(): void {
        // Unsubscribe from all subscriptions
    }

    getFiles() {
        this.fileService.getFiles(localStorage.detailId).subscribe((response: any) => {
            if(!response.hasOwnProperty("error")){
                if(response.length > 0){
                    console.log(response.length)
                    const formatedData = response.map((res) => {
                        return {
                            purchaseDate: res.CREATEDTIME.substring(0,10),
                            listName: res.fileName,
                            downloadList: res.fileId,
                            receipt: res.receiptUrl
                        }
                    })
                    this.downloads = formatedData
                    this.setInitialItems(formatedData)

                }
            }
        })
    }

    downloadFile(fileId, fileName){
        this.fileService.download(fileId).subscribe((res) => {
            if (res instanceof ArrayBuffer) {
                const link = document.createElement('a');
                var blobFile = new Blob([res])
                const url = URL.createObjectURL(blobFile);
                link.href = url;
                link.download = fileName;
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
                URL.revokeObjectURL(link.href);
            }
        })
    }

    setInitialItems(downloads){
        const slicedItems = downloads.slice(0, this.pageSize);
        // Actualizamos la lista paginada
        this.pagedItems.set(slicedItems);
    }

    updatePagedItems(downloads): void {
        const startIndex = this.currentPage * this.pageSize;
        const endIndex = startIndex + this.pageSize;
    
        // Accedemos al valor del WritableSignal usando items()
        const slicedItems = downloads.slice(startIndex, endIndex);
        // Actualizamos la lista paginada
        this.pagedItems.set(slicedItems);
      }
    
      // Método para manejar el cambio de página
      onPageChange(event: PageEvent): void {
        this.currentPage = event.pageIndex;
        this.pageSize = event.pageSize;
        this.updatePagedItems(this.downloads);
      }

      seeReceipt(url){
        const popupWindow = window.open('', '_blank', 'width=600,height=400');

        if (popupWindow) {
          popupWindow.document.write(`
          <html>
            <head>
              <title>Vista previa del archivo</title>
            </head>
            <body>
              <iframe width="100%" height="100%" src="${url}" frameborder="0"></iframe>
            </body>
          </html>
        `);


          // Limpiar la URL del blob cuando la ventana se cierra para liberar recursos
          popupWindow.onunload = () => window.URL.revokeObjectURL(url);
        }
      }





}

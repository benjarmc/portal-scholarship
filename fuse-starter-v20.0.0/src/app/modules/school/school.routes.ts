import { inject } from '@angular/core';
import {
    ActivatedRouteSnapshot,
    Router,
    RouterStateSnapshot,
    Routes,
} from '@angular/router';
import { SchoolComponent } from 'app/modules/school/school.component';
import { catchError, throwError } from 'rxjs';
import { DashboardSchoolComponent } from './dashboard/dashboard.component';
import { SchoolarshipSchoolComponent } from './schoolarships/schoolarships.component';
import { DownloadsSchoolComponent } from './downloads/downloads.component';
import { SearchSchoolComponent } from './search/search.component';

/**
 * Course resolver
 *
 * @param route
 * @param state
 */
const courseResolver = (
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
) => {
    const router = inject(Router);

};

export default [
    {
        path: '',
        component: SchoolComponent,
        children: [
            {
                path: 'dashboard',
                pathMatch: 'full',
                component: DashboardSchoolComponent,
            },
            {
                path: 'schoolarships',
                pathMatch: 'full',
                component: SchoolarshipSchoolComponent,
            },
            {
                path: 'downloads',
                pathMatch: 'full',
                component: DownloadsSchoolComponent,
            },
            {
                path: 'search',
                pathMatch: 'full',
                component: SearchSchoolComponent,
            },
            
        ],
    },
] as Routes;

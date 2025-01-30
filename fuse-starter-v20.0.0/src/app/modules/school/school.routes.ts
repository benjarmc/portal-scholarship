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
import { ScholarshipSchoolComponent } from './scholarships/list/scholarships.component';
import { DownloadsSchoolComponent } from './downloads/downloads.component';
import { SearchSchoolComponent } from './search/search.component';
import { ScholarshipFormComponent } from './scholarships/form/scholarshipsForm.component';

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
                path: 'scholarships',
                pathMatch: 'full',
                component: ScholarshipSchoolComponent,
            },
            {
                path: 'scholarships/add',
                pathMatch: 'full',
                component: ScholarshipFormComponent,
            },
            {
                path: 'scholarships/update/:id',
                pathMatch: 'full',
                component: ScholarshipFormComponent,
            },
            {
                path: 'scholarships/watch/:id',
                pathMatch: 'full',
                component: ScholarshipFormComponent,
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

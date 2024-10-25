import { inject } from '@angular/core';
import {
    ActivatedRouteSnapshot,
    Router,
    RouterStateSnapshot,
    Routes,
} from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { StudentComponent } from './student.component';
import { DashboardStudentComponent } from './dashboard/dashboard.component';
import { SchoolarshipStudentComponent } from './schoolarships/schoolarships.component';
import { SearchStudentComponent } from './search/search.component';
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
        component: StudentComponent,
        children: [
            {
                path: 'dashboard',
                pathMatch: 'full',
                component: DashboardStudentComponent,
            },
            {
                path: 'schoolarships',
                pathMatch: 'full',
                component: SchoolarshipStudentComponent,
            },
            
            {
                path: 'search',
                pathMatch: 'full',
                component: SearchStudentComponent,
            },
            
        ],
    },
] as Routes;

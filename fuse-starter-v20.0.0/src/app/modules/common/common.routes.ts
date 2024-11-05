import { inject } from '@angular/core';
import {
    ActivatedRouteSnapshot,
    Router,
    RouterStateSnapshot,
    Routes,
} from '@angular/router';
import { SchoolComponent } from 'app/modules/school/school.component';
import { catchError, throwError } from 'rxjs';
import { HelpComponent } from './help/help.component';
import { CommonComponent } from './common.component';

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
        component: CommonComponent,
        children: [
            {
                path: 'help',
                pathMatch: 'full',
                component: HelpComponent,
            }
            
        ],
    },
] as Routes;

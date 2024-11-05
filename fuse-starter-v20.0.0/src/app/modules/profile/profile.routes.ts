import { inject } from '@angular/core';
import {
    ActivatedRouteSnapshot,
    Router,
    RouterStateSnapshot,
    Routes,
} from '@angular/router';
import { SchoolComponent } from 'app/modules/school/school.component';
import { catchError, throwError } from 'rxjs';
import { ProfileSchoolComponent } from './school/school.component';
import { ProfileStudentComponent } from './student/student.component';
import { ProfileComponent } from './profile.component';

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
        component: ProfileComponent,
        children: [
            {
                path: 'school',
                pathMatch: 'full',
                component: ProfileSchoolComponent,
            },
            {
                path: 'student',
                pathMatch: 'full',
                component: ProfileStudentComponent,
            },

        ],
    },
] as Routes;

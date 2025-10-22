import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login-component/login-component';
import { LayoutComponent } from './pages/layout-component/layout-component';
import { Dashboardcomponent } from './pages/dashboardcomponent/dashboardcomponent';
import { EmployeeComponent } from './pages/employee-component/employee-component';

export const routes: Routes = [
      {
        path: '',
        redirectTo: 'login',
        pathMatch: 'full'
    },
    {
        path: 'login',
        component: LoginComponent
    },
    {
        path: '',
        component: LayoutComponent,
        children: [
            {
                path: 'dashboard',
                component: Dashboardcomponent
            },
            {
                path: 'employee',
                component: EmployeeComponent
            }
        ]
    }
  
];

import { Routes } from '@angular/router';
import { Layout } from './core/layout/layout';
import { About } from './core/pages/about/about';
import { Home } from './core/pages/home/home';
import { DashLayout } from './features/dashboard/dash-layout/dash-layout';
import { Login } from './features/login/login';
import { Profile } from './features/profile/profile';

export const routes: Routes = [
    {path:'',
    component:Layout,
    children:[
        {
            path:'',
            component:Home
        },
        {
            path:'about',
            component:About
        },
        {
            path:'dashboard',
            component:DashLayout
        },
        {
            path:'login',
            component:Login
        },
        {
            path:'me',
            component:Profile
        }
 
        
    ]
    }
];

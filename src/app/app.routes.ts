import { Routes } from '@angular/router';
import { Home } from './features/home/home';
import { Work } from './features/work/work';
import { About } from './features/about/about';

export const routes: Routes = [
    {path: '', component: Home},
    {path: 'home', component: Home},
    {path: 'work', component: Work},
    {path: 'about', component: About},
];

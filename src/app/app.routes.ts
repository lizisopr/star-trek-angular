import { Routes } from '@angular/router';
import { AllComponent } from './components/all/all';
import { Main } from './components/main/main';
import { More } from './components/more/more';
import { Rec } from './components/rec/rec';

export const routes: Routes = [
  { path: 'main', component: Main },
  { path: 'all', component: AllComponent },
  { path: 'more', component: More },
  { path: 'rec', component: Rec },
  { path: '', redirectTo: 'main', pathMatch: 'full' },
  { path: '**', redirectTo: 'main'}
];
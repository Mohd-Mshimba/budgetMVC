import { Routes } from '@angular/router';
import { NavigationComponent } from './navigation/navigation.component';
import { Home } from './page/home/home';
import { Audit } from './page/audit/audit';
import { User } from './page/user/user';



export const routes: Routes = [
  {
    path: '',
    component: NavigationComponent,
    children: [
      { path: '', component: Home },
      { path: 'user', component: User },
      { path: 'audit', component: Audit }
    ]
  }
];
import { Routes } from '@angular/router';
import { Login } from '../views/login/login';
import { SignUp } from '../views/sign-up/sign-up';
import { CourseList } from '../views/course-list/course-list';
import { authGuard } from '../core/util/guards/auth.guard';

export const routes: Routes = [
  { path: 'login', component: Login },
  { path: 'register', component: SignUp },
  {
    path: 'dashboard',
    component: CourseList,
    canActivate: [authGuard], // 🔐 protected
  },

  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: '**', redirectTo: 'login' },
];

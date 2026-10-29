import { Routes } from '@angular/router';
import { BlogComponent } from './components/blog/blog.component';
import { UsersComponent } from './components/users/users.component';
import { ThemesComponent } from './components/themes/themes.component';
import { AuthComponent } from './components/auth/auth.component';

export const routes: Routes = [
  { path: 'blog', component: BlogComponent },
  { path: 'users', component: UsersComponent },
  { path: 'themes', component: ThemesComponent },
  { path: 'auth', component: AuthComponent },
  { path: '', redirectTo: '/blog', pathMatch: 'full' },
];

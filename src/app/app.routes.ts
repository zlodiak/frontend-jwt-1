import { Routes } from '@angular/router';
import { BlogComponent } from './components/blog/blog.component';
import { UsersComponent } from './components/users/users.component';
import { ThemesComponent } from './components/themes/themes.component';
import { AuthComponent } from './components/auth/auth.component';
import { ImageComponent } from './components/image/image.component';
import { Load1Component } from './components/load1/load1.component';
import { Load2Component } from './components/load2/load2.component';
import { DinKompComponent } from './components/din-komp/din-komp.component';

export const routes: Routes = [
  { path: 'blog', component: BlogComponent },
  { path: 'users', component: UsersComponent },
  { path: 'themes', component: ThemesComponent },
  { path: 'auth', component: AuthComponent },
  { path: 'image', component: ImageComponent },
  { path: 'load1', component: Load1Component },
  { path: 'load2', component: Load2Component },
  { path: 'din-komp', component: DinKompComponent },
  { path: '', redirectTo: '/blog', pathMatch: 'full' },
];

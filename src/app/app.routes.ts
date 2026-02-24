import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home';
import { LoginComponent } from './pages/login/login';
import { RegisterComponent } from './pages/register/register';
import { AdminComponent } from './pages/admin/admin';
import { CategoriesComponent } from './pages/categories/categories';
import { PartsComponent } from './pages/parts/parts';
import { ShopComponent } from './pages/shop/shop';
import { authGuard } from './auth.guard';

export const routes: Routes = [
    { path: '', redirectTo: 'home', pathMatch: 'full' },
    { path: 'home', component: HomeComponent, canActivate: [authGuard] },
    { path: 'login', component: LoginComponent },
    { path: 'register', component: RegisterComponent },
    { path: 'admin', component: AdminComponent, canActivate: [authGuard] },
    { path: 'categories', component: CategoriesComponent, canActivate: [authGuard] },
    { path: 'parts', component: PartsComponent, canActivate: [authGuard] },
    { path: 'shop', component: ShopComponent, canActivate: [authGuard] },
    { path: '**', redirectTo: 'home' }
];

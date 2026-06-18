import { Routes } from '@angular/router';
import { ProductList } from './features/products/product-list/product-list';
import { Home } from './features/home/home';

export const routes: Routes = [
	{ path: '', redirectTo: 'home', pathMatch: 'full' },
	{ path: 'home', component: Home },
	{ path: 'products', component: ProductList },
    { path: "*", redirectTo: 'home', pathMatch: 'full' }
];

import { Route } from '@angular/router';

export const appRoutes: Route[] = [
	{
		path: 'auth',
		loadChildren: () => import('./auth/auth-module').then(m => m.AuthModule)
	},
	{
		path: 'dashboard',
		loadChildren: () => import('./dashboard/dashboard-module').then(m => m.DashboardModule)
	},
	{ path: '', redirectTo: 'auth/login', pathMatch: 'full' }
];

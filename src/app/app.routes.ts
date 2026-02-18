import { Routes } from '@angular/router';
import { UsersComponent } from './pages/users/users.component';
import { NotFoundComponent } from './pages/not-found/not-found.component';
import { UserPostsComponent } from './pages/user-posts/user-posts.component';

export const routes: Routes = [
    { path: '', redirectTo: 'users', pathMatch: 'full' },
    { path: 'home', redirectTo: 'users', pathMatch: 'full' },
    { path: 'users', component: UsersComponent },
    { path: 'users/:id/posts', component: UserPostsComponent },
    { path: '**', component: NotFoundComponent }
];

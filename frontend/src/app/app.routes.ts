import { CreateRoomComponent } from './createRoom/create-room.component';
import { Dashboard } from './dashboard/dashboard';
import { JoinRoomComponent } from './joinRoom/join-room.component';
import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: 'create', component: CreateRoomComponent },
  { path: 'join', component: JoinRoomComponent },
  { path: 'dashboard', component: Dashboard },
  { path: '', redirectTo: 'join', pathMatch: 'full' },
  { path: '**', redirectTo: 'create' }
];

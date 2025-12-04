import { Component, inject } from '@angular/core';
import { Router, RouterModule } from '@angular/router';

import { FormsModule } from '@angular/forms';
import { RoomService } from '../services/room.service';

;

@Component({
  selector: 'app-join-room',
  standalone: true,
  imports: [FormsModule, RouterModule],
templateUrl: './join-room.component.html',
  styleUrls: ['./join-room.component.css']
})
export class JoinRoomComponent {

  roomCode = '';
  private router  = inject(Router);
  private roomService = inject(RoomService);
  activeRooms: string[] = [];
  errorMessage: string | null = null;

  joinRoom() {
   const isValid = this.activeRooms.includes(this.roomCode);
   if (!isValid) {
    this.errorMessage = 'Invalid room code. Please enter a valid room code.';
    return;
   }
    this.router.navigate(['/dashboard'], { queryParams: { room: this.roomCode } });
  }

  ngOnInit(): void {
    this.roomService.getActiveRooms().subscribe(rooms => {
      if (rooms.length > 0) {
        this.activeRooms = rooms;
      }
    });
  }

  createRoom() {
    this.router.navigate(['/create']);
  }
  
  joinActiveRoom(roomCode: string) {
    this.router.navigate(['/dashboard'], { queryParams: { room: roomCode } });
  }
}
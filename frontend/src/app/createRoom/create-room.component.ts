import { Router, RouterModule } from '@angular/router';

import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-create-room',
  standalone: true,
  imports: [FormsModule, RouterModule],
  templateUrl: './create-room.component.html',
  styleUrls: ['./create-room.component.css'],
})
export class CreateRoomComponent {
  roomName: string = '';
  error: string = '';
  constructor(private router: Router) {}

  generateRandomId() {
    const segment = Math.floor(Math.random() * 100);
    this.roomName = `room-${segment}`;
  }
 
  createRoom() {
    if (this.roomName) {
      this.router.navigate(['/dashboard'], { queryParams: { room: this.roomName } });
    }else{
      this.error = "Room name cannot be empty.";
    }
  }

}

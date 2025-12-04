import { ActivatedRoute } from '@angular/router';
import { Component } from '@angular/core';
import { EditorComponent } from '../editor/editor.component';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  imports: [EditorComponent,RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard {

  room: string | null = null;

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    this.route.queryParamMap.subscribe(params => {
      this.room = params.get('room');
    });
  }

  copyRoomLink() {
    if (this.room) {
      navigator.clipboard.writeText(this.room).then(() => {
        console.log('Room link copied to clipboard:', this.room);
      }).catch(err => {
        console.error('Could not copy text: ', err);
      });
    }
}
}

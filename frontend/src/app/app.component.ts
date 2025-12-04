import { ActivatedRoute, RouterOutlet } from '@angular/router';
import { Component, DestroyRef, inject, signal } from '@angular/core';
import { distinctUntilChanged, map, skip } from 'rxjs/operators';

import { CommonModule } from '@angular/common'; // <-- Нужен для @if
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent {
  showEditor = signal(true);

  private route = inject(ActivatedRoute);
  private destroyRef = inject(DestroyRef);

  constructor() {
    this.route.queryParamMap
      .pipe(
        map((params) => params.get('room')),
        distinctUntilChanged(),
        skip(1),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe(() => {
        this.showEditor.set(false);

        setTimeout(() => {
          this.showEditor.set(true);
        }, 0);
      });
  }
}

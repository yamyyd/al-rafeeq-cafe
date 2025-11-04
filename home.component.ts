import { ChangeDetectionStrategy, Component, Output, EventEmitter } from '@angular/core';

type View = 'home' | 'about' | 'menu' | 'contact';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent {
  @Output() navigate = new EventEmitter<View>();
}

import { Component, Input } from '@angular/core';

@Component({
  selector: 'rhc-navigation-bar',
  imports: [],
  templateUrl: './navigation-bar.component.html',
})
export class NavbarComponent {
  @Input() showEndItems?: boolean = false;
}

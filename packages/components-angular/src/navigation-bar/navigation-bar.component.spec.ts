import { Component, Input } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NavbarComponent } from './navigation-bar.component';
import { EndItemDirective } from '../navigation-bar-item/end-item.directive';
import { HeadingItemDirective } from '../navigation-bar-item/heading-item.directive';
import { NavbarItemComponent } from '../navigation-bar-item/navigation-bar-item.component';

@Component({
  template: `
    <rhc-navigation-bar [showEndItems]="showEndItems">
      <li rhc-navigation-bar-item rhcHeadingItem href="#">Heading</li>
      <li rhc-navigation-bar-item href="#">Home</li>
      <li rhc-navigation-bar-item rhcEndItem href="#">Account</li>
    </rhc-navigation-bar>
  `,
  imports: [NavbarItemComponent, NavbarComponent, HeadingItemDirective, EndItemDirective],
})
class Navbar {
  @Input() showEndItems?: boolean = false;
}

describe('NavbarComponent', () => {
  let component: Navbar;
  let fixture: ComponentFixture<Navbar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Navbar],
    }).compileComponents();

    fixture = TestBed.createComponent(Navbar);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should not display the endItems ul if showEndItems is false', () => {
    const nav = fixture.nativeElement.querySelector('nav');
    const uls = nav.querySelectorAll('ul');

    expect(uls).toHaveLength(1);
    expect(uls[0].classList.contains('rhc-nav-bar__list--end')).toBeFalsy();
  });

  it('should display the endItems ul if showEndItems is true', () => {
    component.showEndItems = true;
    fixture.detectChanges();

    const nav = fixture.nativeElement.querySelector('nav');
    const uls = nav.querySelectorAll('ul');

    expect(uls).toHaveLength(2);
    expect(uls[0].classList.contains('rhc-nav-bar__list--end')).toBeFalsy();
    expect(uls[1].classList.contains('rhc-nav-bar__list--end')).toBeTruthy();
  });

  it('should only place the li with the rhcEndItem directive in the second ul', () => {
    component.showEndItems = true;
    fixture.detectChanges();

    const nav = fixture.nativeElement.querySelector('nav');
    const uls = nav.querySelectorAll('ul');

    expect(uls).toHaveLength(2);

    const navigationBarItems = uls[0].querySelectorAll('li');
    const navigationBarEndItems = uls[1].querySelectorAll('li');

    expect(navigationBarItems).toHaveLength(2);
    expect(navigationBarEndItems).toHaveLength(1);

    expect(navigationBarItems[0]).toHaveTextContent('Heading');
    expect(navigationBarItems[1]).toHaveTextContent('Home');
    expect(navigationBarEndItems[0]).toHaveTextContent('Account');
  });
});

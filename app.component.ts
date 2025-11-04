import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

import { HomeComponent } from './home.component';
import { AboutComponent } from './about.component';
import { MenuComponent } from './menu.component';
import { ContactComponent } from './contact.component';

type View = 'home' | 'about' | 'menu' | 'contact';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, HomeComponent, AboutComponent, MenuComponent, ContactComponent],
  host: {
    'class': 'flex flex-col min-h-screen bg-[#f5f5f4]'
  }
})
export class AppComponent {
  activeView = signal<View>('home');
  isMobileMenuOpen = signal(false);

  navItems = [
    { id: 'home', label: 'HOME' },
    { id: 'about', label: 'ABOUT' },
    { id: 'menu', label: 'MENU' },
    { id: 'contact', label: 'CONTACT' },
  ];

  setView(view: View) {
    this.activeView.set(view);
    this.isMobileMenuOpen.set(false); // Close menu on navigation
    window.scrollTo(0, 0); // Scroll to top on view change
  }

  toggleMobileMenu() {
    this.isMobileMenuOpen.update(isOpen => !isOpen);
  }
}

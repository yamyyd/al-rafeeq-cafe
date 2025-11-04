import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { SafePipe } from './safe.pipe';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SafePipe],
})
export class ContactComponent {
  private sanitizer = inject(DomSanitizer);
  
  mapUrl: SafeResourceUrl;

  constructor() {
    const url = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d902.4795421616395!2d51.437096!3d25.205982!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e45d0ce1489599f%3A0xbd30d8e842d5eb54!2sAl%20Rafeeq%20Cafeteria!5e0!3m2!1sen!2sae!4v1762269249701!5m2!1sen!2sae";
    this.mapUrl = this.sanitizer.bypassSecurityTrustResourceUrl(url);
  }
}

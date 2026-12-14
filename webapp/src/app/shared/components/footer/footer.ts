import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ContactDetailsService } from '../../../core/services/contact-details.service';

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
  readonly year = new Date().getFullYear();

  constructor(readonly contactDetails: ContactDetailsService) {}
}

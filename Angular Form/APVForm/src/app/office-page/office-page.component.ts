import { Component } from '@angular/core';
import { FormHeaderComponent } from '../form-header/form-header.component';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-office-page',
  standalone: true,
  imports: [FormHeaderComponent , RouterLink],
  templateUrl: './office-page.component.html',
  styleUrl: './office-page.component.css'
})
export class OfficePageComponent {

}

import { Component } from '@angular/core';
import { FormHeaderComponent } from '../form-header/form-header.component';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-documents-page',
  standalone: true,
  imports: [FormHeaderComponent , RouterLink],
  templateUrl: './documents-page.component.html',
  styleUrl: './documents-page.component.css'
})
export class DocumentsPageComponent {

}

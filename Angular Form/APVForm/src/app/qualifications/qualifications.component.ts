import { Component } from '@angular/core';
import { FormHeaderComponent } from '../form-header/form-header.component';
import { RouterLink } from '@angular/router';
import { FormControl, FormGroup, FormsModule , ReactiveFormsModule } from '@angular/forms';
import { RegistrationService } from '../services/registration.service';


@Component({
  selector: 'app-qualifications',
  standalone: true,
  imports: [FormHeaderComponent , RouterLink , FormsModule , ReactiveFormsModule],
  templateUrl: './qualifications.component.html',
  styleUrl: './qualifications.component.css'
})
export class QualificationsComponent {

  constructor(private registrationService: RegistrationService) {}

  studentQualifications = new FormGroup({
    college_name: new FormControl(),
    course: new FormControl(),
    semester: new FormControl(),
    year: new FormControl(),
    student_id: new FormControl()
  })

  studentRefrences = new FormGroup({
  
    reference1: new FormGroup({
    name: new FormControl(),
    address: new FormControl(),
    mobile: new FormControl(),
  }),

  
  reference2: new FormGroup({
    name: new FormControl(),
    address: new FormControl(),
    mobile: new FormControl(),
  }),
  student_id: new FormControl()
});


  qualificationsSubmit()
  {
    this.registrationService.studentReferences(this.studentRefrences.value).subscribe((res: any) => {
      console.log(res)
    })
  }

}

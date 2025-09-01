import { Component } from '@angular/core';
import { FormHeaderComponent } from '../form-header/form-header.component';
import { CommonModule } from '@angular/common';
import { FormGroup , ReactiveFormsModule , FormControl } from '@angular/forms'
// import { HttpClient } from '@angular/common/http';
import { RegistrationService } from '../services/registration.service';
import { RouterLink } from '@angular/router';


@Component({
  selector: 'app-trainee-registration',
  standalone: true,
  imports: [FormHeaderComponent ,CommonModule , ReactiveFormsModule , RouterLink],
  templateUrl: './trainee-registration.component.html',
  styleUrl: './trainee-registration.component.css'
})
export class TraineeRegistrationComponent 
{

  constructor(private registrationService: RegistrationService) {}


  traineeRegistrationForm = new FormGroup({
    full_name: new FormControl(),
    dob: new FormControl(),
    father_name: new FormControl(),
    residential_address: new FormControl(),
    mobile_number: new FormControl(),
    permanent_address: new FormControl(),
    aadhaar: new FormControl()
  });

  submitForm()
  {
    console.log(this.traineeRegistrationForm.value.full_name)
    console.log(this.traineeRegistrationForm.value.dob)
    console.log(this.traineeRegistrationForm.value.father_name)
    console.log(this.traineeRegistrationForm.value.residential_address)
    console.log(this.traineeRegistrationForm.value.mobile_number)
    console.log(this.traineeRegistrationForm.value.permanent_address)
    console.log(this.traineeRegistrationForm.value.aadhaar)


    this.registrationService.registration(this.traineeRegistrationForm.value).subscribe((res: any) =>{
      console.log(res)
    })



  }



}

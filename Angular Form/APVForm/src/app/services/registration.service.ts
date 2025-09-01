import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { url } from 'inspector';



@Injectable({
  providedIn: 'root'
})


export class RegistrationService {

  constructor(private http: HttpClient) { }
  url = "http://localhost:3000/"

  registration(data: any)
  {
    return this.http.post(this.url+"addNewUser" , data)
  }
}

  // studentReferences(payload: any)
  // {
  //   return this.http.post(this.url+"studentReferences" , payload)
  // }



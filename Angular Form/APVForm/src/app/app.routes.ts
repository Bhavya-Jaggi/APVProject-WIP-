import { Routes } from '@angular/router';
import { TraineeRegistrationComponent } from './trainee-registration/trainee-registration.component';
import { QualificationsComponent } from './qualifications/qualifications.component';
import { OfficePageComponent } from './office-page/office-page.component';
import { DocumentsPageComponent } from './documents-page/documents-page.component';
import { ErrorPageComponent } from './error-page/error-page.component';

export const routes: Routes = 
[
    {path: 'trainee-registration' , component: TraineeRegistrationComponent},
    {path: 'qualifications' , component: QualificationsComponent},
    {path: 'office-page' , component: OfficePageComponent},
    {path: 'documents-page' , component: DocumentsPageComponent},
    {path: '' , redirectTo: 'trainee-registration' , pathMatch: 'full'},
    {path: '**' , component: ErrorPageComponent}

];

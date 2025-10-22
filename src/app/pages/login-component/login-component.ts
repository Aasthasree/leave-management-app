import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { EmployeeService } from '../../services/employee-service';

@Component({
  selector: 'app-login-component',
  imports: [
    FormsModule
  ],
  templateUrl: './login-component.html',
  styleUrl: './login-component.scss'
})
export class LoginComponent {
   loginObj: any = {
    "emailId": '',
    "password": ''
  }

  employeeService = inject(EmployeeService);

  onLogin() {
    console.log('hit')
    this.employeeService.onLogin(this.loginObj).subscribe({
      next:(result) => {
        console.log('result')

      },
      error: ()=> {
        console.log('error')
      }
    })

  }

}

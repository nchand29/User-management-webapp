import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.html',
  styleUrl: './login.css',
  standalone: false 
})
export class Login {
  constructor(private router: Router) {}

  onSubmit(form: any) {
    if (form.valid) {
      // Mock authentication: always succeed
      this.router.navigate(['/dashboard']);
    }
  }
}

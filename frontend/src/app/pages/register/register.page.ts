import { Component, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth/auth.service';
import { RegisterModel } from '../../model/auth';
import { InputComponent } from '../../components/input/input.component';
import { ButtonComponent } from '../../components/button/button.component';
import { LabelComponent } from '../../components/label/label.component';
import { ErrorMessageComponent } from '../../components/error-message/error-message.component';

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.css'],
  imports: [InputComponent, RouterLink, ButtonComponent, LabelComponent, ErrorMessageComponent],
})
export class RegisterPage {
  firstName = signal('');
  lastName = signal('');
  email = signal('');
  password = signal('');
  confirmPassword = signal('');
  errorMessage = signal('');

  constructor(private authService: AuthService, private router: Router) {}

  onSubmit() {
    if (this.password() !== this.confirmPassword()) {
      this.errorMessage.set('Passwords do not match!');
      return;
    }

    const data: RegisterModel = {
      firstName: this.firstName(),
      lastName: this.lastName(),
      email: this.email(),
      password: this.password(),
      confirmPassword: this.confirmPassword(),
    };

    this.authService.register(data).subscribe((response) => {
      console.log(response);
      if (response.status === 'success') {
        this.errorMessage.set('');
        this.router.navigate(['/signin']);
      } else {
        this.errorMessage.set(response.message);
      }
    });
  }
}

import { Component, signal } from '@angular/core';
import { AuthService } from '../../services/auth/auth.service';
import { LoginModel } from '../../model/auth';
import { InputComponent } from '../../components/input/input.component';
import { ButtonComponent } from '../../components/button/button.component';
import { ErrorMessageComponent } from '../../components/error-message/error-message.component';
import { LabelComponent } from '../../components/label/label.component';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [InputComponent, ButtonComponent, ErrorMessageComponent, LabelComponent, RouterLink],
  templateUrl: './login.page.html',
})
export class LoginPage {
  email = signal('');
  password = signal('');
  errorMessage = signal('');

  constructor(private authService: AuthService) {}

  onSubmit(event: Event) {
    event.preventDefault();

    const data: LoginModel = {
      email: this.email(),
      password: this.password(),
    };

    this.authService.login(data).subscribe((response) => {
      if (response.status === 'success') {
        localStorage.setItem('user', JSON.stringify(response.data.user));
        localStorage.setItem('token', JSON.stringify(response.token));

        alert(
          `Login successful! Hi ${response.data.user.firstName} ${response.data.user.lastName}!`
        );

        this.errorMessage.set('');
      } else {
        console.log(response);
        this.errorMessage.set(response.message);
      }
    });
  }
}

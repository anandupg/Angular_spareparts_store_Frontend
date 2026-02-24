import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';
import { AuthService } from '../../models/auth.service';

@Component({
    selector: 'app-login',
    standalone: true,
    imports: [FormsModule, RouterLink],
    templateUrl: './login.html',
    styleUrl: './login.css'
})
export class LoginComponent {
    loginData = {
        email: '',
        password: ''
    };

    constructor(
        private authService: AuthService,
        private router: Router
    ) { }

    onSubmit() {
        console.log('Attempting login...', this.loginData);
        this.authService.login(this.loginData).subscribe({
            next: (response) => {
                console.log('Login successful:', response);
                // Redirect based on role
                if (response.role === 'admin') {
                    this.router.navigate(['/admin']);
                } else {
                    this.router.navigate(['/home']);
                }
            },
            error: (err) => {
                console.error('Login failed:', err);
                alert(err.error?.error || 'Login failed. Please check your credentials.');
            }
        });
    }
}

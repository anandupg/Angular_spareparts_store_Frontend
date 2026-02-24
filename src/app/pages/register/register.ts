import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';
import { AuthService } from '../../models/auth.service';

@Component({
    selector: 'app-register',
    standalone: true,
    imports: [FormsModule, RouterLink],
    templateUrl: './register.html',
    styleUrl: './register.css'
})
export class RegisterComponent {
    registerData = {
        username: '',
        email: '',
        phone: '',
        password: '',
        confirmPassword: '',
        role: 'staff' // Default role for registration
    };

    constructor(
        private authService: AuthService,
        private router: Router
    ) { }

    onSubmit() {
        if (this.registerData.password !== this.registerData.confirmPassword) {
            alert('Passwords do not match!');
            return;
        }

        console.log('Attempting registration...', this.registerData);
        // Prepare data for backend (removing confirmPassword)
        const { confirmPassword, ...data } = this.registerData;

        this.authService.register(data as any).subscribe({
            next: (response) => {
                console.log('Registration successful:', response);
                alert('Registration successful! Please sign in.');
                this.router.navigate(['/login']);
            },
            error: (err) => {
                console.error('Registration failed:', err);
                alert(err.error?.username?.[0] || err.error?.email?.[0] || 'Registration failed.');
            }
        });
    }
}

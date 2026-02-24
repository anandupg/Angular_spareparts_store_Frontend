import { Component, signal, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, Router } from '@angular/router';
import { AuthService } from '../../models/auth.service';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-header',
    standalone: true,
    imports: [RouterLink, RouterLinkActive, CommonModule],
    templateUrl: './header.html',
    styleUrl: './header.css'
})
export class HeaderComponent {
    authService = inject(AuthService);
    router = inject(Router);
    brandName = signal('Spareparts Store');

    logout() {
        this.authService.logout();
        this.router.navigate(['/login']);
    }
}

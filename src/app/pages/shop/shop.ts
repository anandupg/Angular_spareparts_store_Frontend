import { Component, OnInit, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { InventoryService } from '../../models/inventory.service';
import { SalesService } from '../../models/sales.service';
import { AuthService } from '../../models/auth.service';
import { Part, Category } from '../../models/inventory.model';

@Component({
    selector: 'app-shop',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './shop.html',
    styleUrl: './shop.css'
})
export class ShopComponent implements OnInit {
    parts = signal<Part[]>([]);
    filteredParts = signal<Part[]>([]);
    categories = signal<Category[]>([]);
    isLoading = signal(true);
    errorMsg = signal('');
    successMsg = signal('');

    selectedCategory = signal('all');
    searchQuery = signal('');

    // Buy modal
    showBuyModal = signal(false);
    selectedPart = signal<Part | null>(null);
    buyQuantity = signal(1);
    isBuying = signal(false);

    authService = inject(AuthService);

    constructor(
        private inventoryService: InventoryService,
        private salesService: SalesService
    ) { }

    ngOnInit() {
        this.loadData();
    }

    loadData() {
        this.isLoading.set(true);
        this.inventoryService.getParts().subscribe({
            next: (data) => {
                this.parts.set(data);
                this.applyFilters();
                this.isLoading.set(false);
            },
            error: () => {
                this.errorMsg.set('Failed to load parts. Is the backend running?');
                this.isLoading.set(false);
            }
        });
        this.inventoryService.getCategories().subscribe({
            next: (data) => this.categories.set(data)
        });
    }

    getCategoryName(id: string): string {
        const cat = this.categories().find(c => c.id === id);
        return cat ? cat.name : '';
    }

    setCategory(cat: string) {
        this.selectedCategory.set(cat);
        this.applyFilters();
    }

    onSearch(event: Event) {
        this.searchQuery.set((event.target as HTMLInputElement).value);
        this.applyFilters();
    }

    applyFilters() {
        let result = this.parts();
        if (this.selectedCategory() !== 'all') {
            result = result.filter(p => p.category === this.selectedCategory());
        }
        const q = this.searchQuery().toLowerCase().trim();
        if (q) {
            result = result.filter(p =>
                p.name.toLowerCase().includes(q) ||
                p.brand.toLowerCase().includes(q)
            );
        }
        this.filteredParts.set(result);
    }

    openBuyModal(part: Part) {
        this.selectedPart.set(part);
        this.buyQuantity.set(1);
        this.showBuyModal.set(true);
    }

    closeBuyModal() {
        this.showBuyModal.set(false);
        this.selectedPart.set(null);
    }

    get totalPrice(): number {
        const part = this.selectedPart();
        if (!part) return 0;
        return part.selling_price * this.buyQuantity();
    }

    confirmBuy() {
        const part = this.selectedPart();
        const user = this.authService.currentUser();
        if (!part || !user) return;

        const qty = this.buyQuantity();
        if (qty < 1 || qty > part.stock) return;

        this.isBuying.set(true);
        this.salesService.createSale(part.id, user.id, qty).subscribe({
            next: () => {
                this.closeBuyModal();
                this.showSuccess(`Successfully purchased ${qty} × ${part.name}!`);
                this.loadData();   // refresh stock
                this.isBuying.set(false);
            },
            error: (err) => {
                const msg = err?.error?.quantity || err?.error?.detail || 'Purchase failed. Please try again.';
                this.errorMsg.set(msg);
                this.isBuying.set(false);
            }
        });
    }

    private showSuccess(msg: string) {
        this.successMsg.set(msg);
        this.errorMsg.set('');
        setTimeout(() => this.successMsg.set(''), 4000);
    }
}

import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { InventoryService } from '../../models/inventory.service';
import { SalesService } from '../../models/sales.service';
import { Part, Sale } from '../../models/inventory.model';

@Component({
    selector: 'app-admin',
    standalone: true,
    imports: [CommonModule, RouterLink],
    templateUrl: './admin.html',
    styleUrl: './admin.css'
})
export class AdminComponent implements OnInit {
    // Inventory
    totalParts = signal(0);
    totalCategories = signal(0);
    lowStockCount = signal(0);
    recentParts = signal<Part[]>([]);

    // Sales & Users
    totalUsers = signal(0);
    totalSales = signal(0);
    totalRevenue = signal(0);
    recentSales = signal<Sale[]>([]);

    // Delete sale modal
    showDeleteSaleModal = signal(false);
    deletingSaleId = signal('');
    deletingSaleName = signal('');

    isLoading = signal(true);

    constructor(
        private inventoryService: InventoryService,
        private salesService: SalesService
    ) { }

    ngOnInit() {
        this.loadData();
    }

    loadData() {
        // Parts
        this.inventoryService.getParts().subscribe({
            next: (parts) => {
                this.totalParts.set(parts.length);
                this.lowStockCount.set(parts.filter(p => p.stock < 10).length);
                this.recentParts.set(parts.slice(-5).reverse());
                this.isLoading.set(false);
            }
        });

        // Categories
        this.inventoryService.getCategories().subscribe({
            next: (cats) => this.totalCategories.set(cats.length)
        });

        // Sales stats
        this.salesService.getSaleStats().subscribe({
            next: (stats) => {
                this.totalSales.set(stats.total_sales);
                this.totalRevenue.set(stats.total_revenue);
            }
        });

        // User stats
        this.salesService.getUserStats().subscribe({
            next: (stats) => this.totalUsers.set(stats.total_users)
        });

        // Recent sales
        this.salesService.getSales().subscribe({
            next: (sales) => this.recentSales.set(sales.slice(-5).reverse())
        });
    }

    openDeleteSaleModal(sale: Sale) {
        this.deletingSaleId.set(sale.id!);
        this.deletingSaleName.set(sale.part_name || sale.part);
        this.showDeleteSaleModal.set(true);
    }

    closeDeleteSaleModal() {
        this.showDeleteSaleModal.set(false);
    }

    confirmDeleteSale() {
        this.salesService.deleteSale(this.deletingSaleId()).subscribe({
            next: () => {
                this.closeDeleteSaleModal();
                this.loadData();
            }
        });
    }
}

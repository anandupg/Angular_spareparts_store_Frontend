import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { InventoryService } from '../../models/inventory.service';
import { Category, Part } from '../../models/inventory.model';

@Component({
    selector: 'app-parts',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './parts.html',
    styleUrl: './parts.css'
})
export class PartsComponent implements OnInit {
    parts = signal<Part[]>([]);
    categories = signal<Category[]>([]);
    isLoading = signal(true);
    errorMsg = signal('');
    successMsg = signal('');

    showModal = signal(false);
    isEditing = signal(false);
    editingId = signal('');

    formData: Partial<Part> = {
        name: '', category: '', brand: '', vehicle_type: 'car',
        purchase_price: 0, selling_price: 0, stock: 0
    };

    showDeleteModal = signal(false);
    deletingId = signal('');
    deletingName = signal('');

    vehicleTypes = ['car', 'bike', 'truck'];

    constructor(private inventoryService: InventoryService) { }

    ngOnInit() {
        this.loadData();
    }

    loadData() {
        this.isLoading.set(true);
        this.inventoryService.getParts().subscribe({
            next: (data) => {
                this.parts.set(data);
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
        return cat ? cat.name : id;
    }

    openAddModal() {
        this.isEditing.set(false);
        this.editingId.set('');
        this.formData = { name: '', category: '', brand: '', vehicle_type: 'car', purchase_price: 0, selling_price: 0, stock: 0 };
        this.showModal.set(true);
    }

    openEditModal(part: Part) {
        this.isEditing.set(true);
        this.editingId.set(part.id);
        this.formData = {
            name: part.name,
            category: part.category,
            brand: part.brand,
            vehicle_type: part.vehicle_type,
            purchase_price: part.purchase_price,
            selling_price: part.selling_price,
            stock: part.stock
        };
        this.showModal.set(true);
    }

    closeModal() {
        this.showModal.set(false);
    }

    savePart() {
        if (!this.formData.name?.trim() || !this.formData.category) return;

        if (this.isEditing()) {
            this.inventoryService.updatePart(this.editingId(), this.formData).subscribe({
                next: () => {
                    this.showSuccess('Part updated successfully!');
                    this.loadData();
                    this.closeModal();
                },
                error: () => this.errorMsg.set('Failed to update part.')
            });
        } else {
            this.inventoryService.createPart(this.formData).subscribe({
                next: () => {
                    this.showSuccess('Part added successfully!');
                    this.loadData();
                    this.closeModal();
                },
                error: () => this.errorMsg.set('Failed to create part.')
            });
        }
    }

    openDeleteModal(part: Part) {
        this.deletingId.set(part.id);
        this.deletingName.set(part.name);
        this.showDeleteModal.set(true);
    }

    closeDeleteModal() {
        this.showDeleteModal.set(false);
    }

    confirmDelete() {
        this.inventoryService.deletePart(this.deletingId()).subscribe({
            next: () => {
                this.showSuccess('Part deleted successfully!');
                this.loadData();
                this.closeDeleteModal();
            },
            error: () => this.errorMsg.set('Failed to delete part.')
        });
    }

    private showSuccess(msg: string) {
        this.successMsg.set(msg);
        this.errorMsg.set('');
        setTimeout(() => this.successMsg.set(''), 3000);
    }
}

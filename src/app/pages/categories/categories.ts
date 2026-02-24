import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { InventoryService } from '../../models/inventory.service';
import { Category } from '../../models/inventory.model';

@Component({
    selector: 'app-categories',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './categories.html',
    styleUrl: './categories.css'
})
export class CategoriesComponent implements OnInit {
    categories = signal<Category[]>([]);
    isLoading = signal(true);
    errorMsg = signal('');
    successMsg = signal('');

    showModal = signal(false);
    isEditing = signal(false);
    editingId = signal('');

    formData: Partial<Category> = { name: '', description: '' };

    showDeleteModal = signal(false);
    deletingId = signal('');
    deletingName = signal('');

    constructor(private inventoryService: InventoryService) { }

    ngOnInit() {
        this.loadCategories();
    }

    loadCategories() {
        this.isLoading.set(true);
        this.inventoryService.getCategories().subscribe({
            next: (data) => {
                this.categories.set(data);
                this.isLoading.set(false);
            },
            error: (err) => {
                this.errorMsg.set('Failed to load categories. Is the backend running?');
                this.isLoading.set(false);
            }
        });
    }

    openAddModal() {
        this.isEditing.set(false);
        this.editingId.set('');
        this.formData = { name: '', description: '' };
        this.showModal.set(true);
    }

    openEditModal(cat: Category) {
        this.isEditing.set(true);
        this.editingId.set(cat.id);
        this.formData = { name: cat.name, description: cat.description };
        this.showModal.set(true);
    }

    closeModal() {
        this.showModal.set(false);
    }

    saveCategory() {
        if (!this.formData.name?.trim()) return;

        if (this.isEditing()) {
            this.inventoryService.updateCategory(this.editingId(), this.formData).subscribe({
                next: () => {
                    this.showSuccess('Category updated successfully!');
                    this.loadCategories();
                    this.closeModal();
                },
                error: () => this.errorMsg.set('Failed to update category.')
            });
        } else {
            this.inventoryService.createCategory(this.formData).subscribe({
                next: () => {
                    this.showSuccess('Category added successfully!');
                    this.loadCategories();
                    this.closeModal();
                },
                error: () => this.errorMsg.set('Failed to create category.')
            });
        }
    }

    openDeleteModal(cat: Category) {
        this.deletingId.set(cat.id);
        this.deletingName.set(cat.name);
        this.showDeleteModal.set(true);
    }

    closeDeleteModal() {
        this.showDeleteModal.set(false);
    }

    confirmDelete() {
        this.inventoryService.deleteCategory(this.deletingId()).subscribe({
            next: () => {
                this.showSuccess('Category deleted successfully!');
                this.loadCategories();
                this.closeDeleteModal();
            },
            error: () => this.errorMsg.set('Failed to delete category.')
        });
    }

    private showSuccess(msg: string) {
        this.successMsg.set(msg);
        this.errorMsg.set('');
        setTimeout(() => this.successMsg.set(''), 3000);
    }
}

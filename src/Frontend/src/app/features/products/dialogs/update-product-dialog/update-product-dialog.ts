import { Component, Inject, inject } from '@angular/core';
import { FormControl, Validators, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { CreateProductDto, ProductViewModel, UpdateProductDto } from '../../../../core/models/api.models';
import { ApiService } from '../../../../core/services/api.service';
import { CreateProductDialog } from '../create-product-dialog/create-product-dialog';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

export interface UpdateProductDialogData {
  product: ProductViewModel;
}

@Component({
  selector: 'app-update-product-dialog',
  standalone: true,
  imports: [CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule],
  templateUrl: './update-product-dialog.html',
  styleUrl: './update-product-dialog.scss',
})
export class UpdateProductDialog {
  constructor(
    private readonly dialogRef: MatDialogRef<UpdateProductDialog>,
    private readonly apiService: ApiService,
    @Inject(MAT_DIALOG_DATA) public readonly data: UpdateProductDialogData,
  ) {
      this.form.patchValue({
        productId: data.product.productId,
        name: data.product.name,
        unitPrice: data.product.unitPrice,
        description: data.product.description,
        weight: data.product.weight,
        quantity: data.product.quantity
      });
    }
    loading = false;
  
    formControls = {
      productId: new FormControl('', [Validators.required]),
      name: new FormControl('', [Validators.required]),
      unitPrice: new FormControl(null, [Validators.required, Validators.min(0)]),
      description: new FormControl('', [Validators.required]),
      weight: new FormControl(null, [Validators.required, Validators.min(0)]),
      quantity: new FormControl(null, [Validators.required, Validators.min(0)]),
    };
    form = new FormGroup(this.formControls);
  
    submit(): void {
      if (this.form.valid) {
        const product: UpdateProductDto = this.form.value as UpdateProductDto;
        this.loading = true;
        this.apiService.updateProduct(this.data.product.id, product).subscribe({
          next: () => {
            this.dialogRef.close(true);
            this.loading = false;
          },
          error: (err) => {
            console.error('Failed to update product', err);
            this.loading = false;
          }
        });
      }
    }
  
    cancel(): void {
      this.dialogRef.close();
    }
}

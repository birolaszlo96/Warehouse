import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { CreateProductDto } from '../../../../core/models/api.models';
import { ApiService } from '../../../../core/services/api.service';

@Component({
  selector: 'app-create-product-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule
  ],
  templateUrl: './create-product-dialog.html',
  styleUrls: ['./create-product-dialog.scss'],
})
export class CreateProductDialog {
  private readonly dialogRef = inject(MatDialogRef<CreateProductDialog>);
  private readonly apiService = inject(ApiService);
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
      const product: CreateProductDto = this.form.value as CreateProductDto;
      this.loading = true;
      this.apiService.createProduct(product).subscribe({
        next: () => {
          this.dialogRef.close(true);
          this.loading = false;
        },
        error: (err) => {
          console.error('Failed to create product', err);
          this.loading = false;
        }
      });
    }
  }

  cancel(): void {
    this.dialogRef.close();
  }
}

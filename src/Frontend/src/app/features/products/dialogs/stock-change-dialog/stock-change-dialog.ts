import { CommonModule } from '@angular/common';
import { Component, Inject, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { CreateProductDto, ProductViewModel, StockChangeDto } from '../../../../core/models/api.models';
import { ApiService } from '../../../../core/services/api.service';
import { CreateProductDialog } from '../create-product-dialog/create-product-dialog';

export interface StockChangeDialogData {
  product: ProductViewModel;
}

@Component({
  selector: 'app-stock-change-dialog',
  standalone: true,
  imports: [CommonModule,
      ReactiveFormsModule,
      MatDialogModule,
      MatButtonModule,
      MatFormFieldModule,
      MatInputModule],
  templateUrl: './stock-change-dialog.html',
  styleUrl: './stock-change-dialog.scss',
})
export class StockChangeDialog {
  constructor(
    private readonly dialogRef: MatDialogRef<StockChangeDialog>,
    private readonly apiService: ApiService,
    @Inject(MAT_DIALOG_DATA) public readonly data: StockChangeDialogData,
  ) {
      this.formControls.removeCount.addValidators(Validators.max(data.product.quantity));
    }
  loading = false;

  formControls = {
    insertCount: new FormControl(undefined, [Validators.min(0)]),
    removeCount: new FormControl(null, [Validators.min(0)]),
  };
  form = new FormGroup(this.formControls);

  submit(): void {
    if (this.form.valid) {
      const dto: StockChangeDto = this.form.value as StockChangeDto;
      this.loading = true;
      this.apiService.stockChange(this.data.product.id, dto).subscribe({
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

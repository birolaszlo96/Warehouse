import { Component, ChangeDetectorRef, inject, OnInit, ViewChild, AfterViewInit, signal } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { ApiService } from '../../../core/services/api.service';
import { ProductViewModel, CreateProductDto } from '../../../core/models/api.models';
import { filter, switchMap, tap } from 'rxjs';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { CreateProductDialog } from '../dialogs/create-product-dialog/create-product-dialog';
import { ConfirmDialog } from '../../../shared/components/confirm-dialog/confirm-dialog';
import { UpdateProductDialog } from '../dialogs/update-product-dialog/update-product-dialog';
import { StockChangeDialog } from '../dialogs/stock-change-dialog/stock-change-dialog';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, MatTableModule, MatButtonModule, MatIconModule, MatDialogModule, MatPaginatorModule, MatSnackBarModule, MatTooltipModule, CurrencyPipe, MatProgressSpinnerModule],
  templateUrl: './product-list.html',
  styleUrls: ['./product-list.scss'],
})
export class ProductList implements OnInit, AfterViewInit {
  private readonly apiService = inject(ApiService);
  private readonly dialog = inject(MatDialog);
  private readonly snackBar = inject(MatSnackBar);
  private readonly cdr = inject(ChangeDetectorRef);
  @ViewChild(MatPaginator, { static: true }) paginator?: MatPaginator;
  displayedColumns = ['productId', 'name', 'unitPrice', 'weight', 'quantity', 'operations'];
  dataSource = new MatTableDataSource<ProductViewModel>([]);

  loading = signal(false);

  ngOnInit(): void {
    this.refreshProducts();
  }

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator ?? null;
    this.cdr.detectChanges();
  }

  private refreshProducts(): void {
    this.loading.set(true);
    this.apiService.getProducts().subscribe({
      next: response => {
        this.dataSource.data = response ?? [];
        this.dataSource.paginator = this.paginator ?? null;
        this.cdr.detectChanges();
        this.loading.set(false);
      },
      error: err => {
        console.error('refreshProducts failed', err);
        this.loading.set(false);
      }
    });
  }

  create(): void {
    const dialogRef = this.dialog.open(CreateProductDialog, {
      width: '450px'
    });

    dialogRef.afterClosed().pipe(
      filter(result => result === true),
      tap(() => {
        this.refreshProducts();
        this.snackBar.open('Product created successfully', 'Close', {
          duration: 5000,
        });
      })
    ).subscribe();
  }

  edit(product: ProductViewModel) {
    const dialogRef = this.dialog.open(UpdateProductDialog, {
      width: '450px',
      data: {product}
    });

    dialogRef.afterClosed().pipe(
      filter(result => result === true),
      tap(() => this.refreshProducts())
    ).subscribe();
  }

  stockChange(product: ProductViewModel) {
    const dialogRef = this.dialog.open(StockChangeDialog, {
      width: '450px',
      data: {product}
    });
    
    dialogRef.afterClosed().pipe(
      filter(result => result === true),
      tap(() => this.refreshProducts())
    ).subscribe();
  }

  delete(product: ProductViewModel) {
    const dialogRef = this.dialog.open(ConfirmDialog, {
      width: '380px',
      data: {
        title: 'Delete product',
        message: `You are about to delete a product, including ALL its items. This action cannot be undone!`,
        infoItems: [
          `Name: ${product.name}`,
          `Identifier: ${product.productId}`
        ],
        confirmText: 'Delete',
        cancelText: 'Cancel'
      }
    });

    dialogRef.afterClosed().pipe(
      filter(result => result === true),
      tap(() => this.loading.set(true)),
      switchMap(() => this.apiService.deleteProduct(product.id)),
    ).subscribe({
      next: () => this.refreshProducts(),
      error: err => console.error('deleteProduct failed', err)
    });
  }
}


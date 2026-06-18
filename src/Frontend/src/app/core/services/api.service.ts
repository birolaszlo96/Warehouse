import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CreateProductDto, ProductStatsViewModel, ProductViewModel, StockChangeDto, UpdateProductDto } from '../models/api.models';



@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private apiUrl = 'http://localhost:5108/api/product';

  constructor(private http: HttpClient) { }

  // Products CRUD operations
  getProducts(): Observable<ProductViewModel[]> {
    return this.http.get<ProductViewModel[]>(`${this.apiUrl}`);
  }

  getProduct(id: string): Observable<ProductViewModel> {
    return this.http.get<ProductViewModel>(`${this.apiUrl}/${id}`);
  }

  createProduct(product: CreateProductDto): Observable<void> {
    return this.http.post<void>(`${this.apiUrl}`, product);
  }

  updateProduct(id: string, product: UpdateProductDto): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${id}`, product);
  }

  stockChange(id: string, dto: StockChangeDto): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${id}/stock-change`, dto);
  }

  deleteProduct(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  // Stats
  getStats(): Observable<ProductStatsViewModel> {
    return this.http.get<ProductStatsViewModel>(`${this.apiUrl}/stats`);
  }
}

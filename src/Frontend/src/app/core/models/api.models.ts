export interface ProductViewModel {
  id: string;
  productId: string;
  name: string;
  unitPrice: number;
  unitPriceEur?: number;
  description: string;
  weight: number;
  quantity: number;
}

export interface CreateProductDto {
  productId: string;
  name: string;
  unitPrice: number;
  description: string;
  weight: number;
  quantity: number;
}

export interface UpdateProductDto {
  productId: string;
  name: string;
  unitPrice: number;
  description: string;
  weight: number;
  quantity: number;
}

export interface StockChangeDto {
    insertCount: number;
    removeCount: number;
}

export interface ProductStatsViewModel {
  weightSum: number;
  priceSum: number;
  productsWithMaxQuantity: ProductViewModel[];
  heaviestProducts: ProductViewModel[];
}
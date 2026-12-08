import { Injectable } from '@angular/core';
import { Product } from '../models/product.model';
import { PhysicalProduct } from '../models/physical-product.model';
import { ProductStoragePort } from '../ports/product-storage.port';
import { HttpClient } from '@angular/common/http';
import { Observable, firstValueFrom } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductStorageAdapter implements ProductStoragePort {
  private readonly API_URL = 'api/products';

  constructor(private http: HttpClient) {}

  async saveProduct(product: Product): Promise<void> {
    const response$ = this.http.post<void>(this.API_URL, this.mapProductToDto(product));
    await firstValueFrom(response$);
  }

  async getProductById(id: string): Promise<Product | null> {
    const response$ = this.http.get<Product>(`${this.API_URL}/${id}`);
    const productDto = await firstValueFrom(response$);
    return productDto ? this.mapDtoToProduct(productDto) : null;
  }

  async getAllProducts(): Promise<Product[]> {
    const response$ = this.http.get<Product[]>(this.API_URL);
    const productsDto = await firstValueFrom(response$);
    return productsDto.map(dto => this.mapDtoToProduct(dto));
  }

  async deleteProduct(id: string): Promise<void> {
    const response$ = this.http.delete<void>(`${this.API_URL}/${id}`);
    await firstValueFrom(response$);
  }

  async updateProductStock(id: string, newStock: number): Promise<void> {
    const response$ = this.http.patch<void>(`${this.API_URL}/${id}/stock`, { stock: newStock });
    await firstValueFrom(response$);
  }

  private mapProductToDto(product: Product): any {
    const dto: any = {
      id: product.id,
      name: product.name,
      basePrice: product.basePrice,
      description: product.description,
      stock: product.stock
    };

    if (product instanceof PhysicalProduct) {
      dto.weight = product.weight;
      dto.length = product.length;
      dto.width = product.width;
      dto.height = product.height;
    }

    return dto;
  }

  private mapDtoToProduct(dto: any): Product {
    if (dto.weight !== undefined && dto.length !== undefined && 
        dto.width !== undefined && dto.height !== undefined) {
      return new PhysicalProduct(
        dto.id,
        dto.name,
        dto.basePrice,
        dto.description,
        dto.stock,
        dto.weight,
        dto.length,
        dto.width,
        dto.height
      );
    } else {
      throw new Error('Tipo de producto no soportado en este adaptador');
    }
  }
}
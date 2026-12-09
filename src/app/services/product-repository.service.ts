// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Injectable, Inject } from '@angular/core';
import { Product } from '../models/product.model';
import { PhysicalProduct } from '../models/physical-product.model';
import { ProductStoragePort } from '../ports/product-storage.port';
import { PRODUCT_STORAGE } from '../ports/product-storage.token';

@Injectable({
  providedIn: 'root'
})
export class ProductRepository {
  constructor(
    @Inject(PRODUCT_STORAGE) private storage: ProductStoragePort
  ) {}

  async save(product: Product): Promise<boolean> {
    throw new Error('TODO(reto): save');
  }

  async findById(id: string): Promise<PhysicalProduct | null> {
    throw new Error('TODO(reto): findById');
  }
}
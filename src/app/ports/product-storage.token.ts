import { InjectionToken } from '@angular/core';
import { ProductStoragePort } from './product-storage.port';

export const PRODUCT_STORAGE = new InjectionToken<ProductStoragePort>('ProductStoragePort');

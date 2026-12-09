import { ApplicationConfig } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { provideIonicAngular } from '@ionic/angular/standalone';
import { PRODUCT_STORAGE } from './ports/product-storage.token';
import { ProductStorageAdapter } from './adapters/product-storage.adapter';

export const appConfig: ApplicationConfig = {
  providers: [
    provideHttpClient(),
    provideRouter([]),
    provideIonicAngular(),
    { provide: PRODUCT_STORAGE, useExisting: ProductStorageAdapter },
  ],
};

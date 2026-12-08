import { Injectable } from '@angular/core';
import { PhysicalProduct } from '../models/physical-product.model';
import { ProductRepository } from './product-repository.service';

export interface ShippingQuote {
  productId: string;
  productName: string;
  weight: number;
  volume: number;
  shippingCost: number;
  deliveryType: DeliveryType;
  estimatedDays: number;
}

export type DeliveryType = 'standard' | 'express' | 'overnight';

@Injectable({
  providedIn: 'root'
})
export class ShippingCalculatorService {
  private readonly BASE_RATE_PER_KG = 2.5;
  private readonly VOLUMETRIC_DIVISOR = 5000;
  private readonly EXPRESS_MULTIPLIER = 1.75;
  private readonly OVERNIGHT_MULTIPLIER = 2.5;

  constructor(private productRepository: ProductRepository) {}

  async calculateShippingForProduct(
    productId: string,
    deliveryType: DeliveryType = 'standard'
  ): Promise<ShippingQuote | null> {
    const product = await this.productRepository.findById(productId);
    
    if (!product || !(product instanceof PhysicalProduct)) {
      return null;
    }

    return this.calculateQuote(product, deliveryType);
  }

  calculateQuote(product: PhysicalProduct, deliveryType: DeliveryType): ShippingQuote {
    const weightInKg = product.weight / 1000;
    const volume = product.getVolume();
    const volumetricWeight = volume / this.VOLUMETRIC_DIVISOR;
    const billableWeight = Math.max(weightInKg, volumetricWeight);
    
    const baseCost = billableWeight * this.BASE_RATE_PER_KG;
    const multiplier = this.getDeliveryMultiplier(deliveryType);
    const shippingCost = baseCost * multiplier;
    const estimatedDays = this.getEstimatedDays(deliveryType);

    return {
      productId: product.id,
      productName: product.name,
      weight: product.weight,
      volume: volume,
      shippingCost: Math.round(shippingCost * 100) / 100,
      deliveryType: deliveryType,
      estimatedDays: estimatedDays
    };
  }

  calculateBulkShipping(products: PhysicalProduct[], deliveryType: DeliveryType = 'standard'): ShippingQuote[] {
    return products.map(product => this.calculateQuote(product, deliveryType));
  }

  getTotalShippingCost(quotes: ShippingQuote[]): number {
    return quotes.reduce((total, quote) => total + quote.shippingCost, 0);
  }

  private getDeliveryMultiplier(deliveryType: DeliveryType): number {
    switch (deliveryType) {
      case 'express':
        return this.EXPRESS_MULTIPLIER;
      case 'overnight':
        return this.OVERNIGHT_MULTIPLIER;
      case 'standard':
      default:
        return 1.0;
    }
  }

  private getEstimatedDays(deliveryType: DeliveryType): number {
    switch (deliveryType) {
      case 'overnight':
        return 1;
      case 'express':
        return 2;
      case 'standard':
      default:
        return 5;
    }
  }

  isShippingViable(product: PhysicalProduct, maxCost?: number): boolean {
    const quote = this.calculateQuote(product, 'standard');
    if (!maxCost) {
      return quote.shippingCost > 0;
    }
    return quote.shippingCost <= maxCost;
  }
}
import { Product } from './product.model';

/**
 * Modelo que representa un producto físico en el sistema.
 * Extiende la clase Product añadiendo propiedades específicas de productos físicos
 * como peso y dimensiones.
 */
export class PhysicalProduct extends Product {
  private _weight: number; // en gramos
  private _length: number; // en cm
  private _width: number; // en cm
  private _height: number; // en cm

  constructor(
    id: string,
    name: string,
    basePrice: number,
    description: string,
    stock: number,
    weight: number,
    length: number,
    width: number,
    height: number
  ) {
    super(id, name, basePrice, description, stock);
    this._weight = weight;
    this._length = length;
    this._width = width;
    this._height = height;
  }

  // Getters con validación
  get weight(): number {
    return this._weight;
  }

  get length(): number {
    return this._length;
  }

  get width(): number {
    return this._width;
  }

  get height(): number {
    return this._height;
  }

  // Setters con validación
  set weight(value: number) {
    if (value <= 0) {
      throw new Error('El peso debe ser mayor que cero');
    }
    this._weight = value;
  }

  set length(value: number) {
    if (value <= 0) {
      throw new Error('La longitud debe ser mayor que cero');
    }
    this._length = value;
  }

  set width(value: number) {
    if (value <= 0) {
      throw new Error('El ancho debe ser mayor que cero');
    }
    this._width = value;
  }

  set height(value: number) {
    if (value <= 0) {
      throw new Error('La altura debe ser mayor que cero');
    }
    this._height = value;
  }

  /**
   * Calcula el precio final del producto físico aplicando impuestos y costos de envío.
   * @returns Precio final calculado
   */
  calculateFinalPrice(): number {
    const taxRate = 0.19; // IVA del 19%
    const shippingCost = this.calculateShippingCost();
    return this.basePrice * (1 + taxRate) + shippingCost;
  }

  /**
   * Calcula el costo de envío basado en el peso y dimensiones del producto.
   * @returns Costo de envío en la misma moneda que el precio base
   */
  private calculateShippingCost(): number {
    const volumetricWeight = (this._length * this._width * this._height) / 5000;
    const weightToUse = Math.max(this._weight / 1000, volumetricWeight);
    return weightToUse * 2.5; // $2.5 por kg
  }

  /**
   * Calcula el volumen del producto en cm³.
   * @returns Volumen del producto
   */
  getVolume(): number {
    return this._length * this._width * this._height;
  }
}
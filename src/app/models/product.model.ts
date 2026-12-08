/**
 * Modelo base que representa un producto genérico en el sistema.
 * Define las propiedades comunes y comportamientos esperados para todos los productos.
 */
export abstract class Product {
  private _id: string;
  private _name: string;
  private _basePrice: number;
  private _description: string;
  private _stock: number;

  constructor(id: string, name: string, basePrice: number, description: string, stock: number) {
    this._id = id;
    this._name = name;
    this._basePrice = basePrice;
    this._description = description;
    this._stock = stock;
  }

  // Getters con validación básica
  get id(): string {
    return this._id;
  }

  get name(): string {
    return this._name;
  }

  get basePrice(): number {
    return this._basePrice;
  }

  get description(): string {
    return this._description;
  }

  get stock(): number {
    return this._stock;
  }

  // Setters con validación
  set name(value: string) {
    if (!value || value.trim().length === 0) {
      throw new Error('El nombre del producto no puede estar vacío');
    }
    this._name = value;
  }

  set basePrice(value: number) {
    if (value <= 0) {
      throw new Error('El precio base debe ser mayor que cero');
    }
    this._basePrice = value;
  }

  set description(value: string) {
    this._description = value || '';
  }

  set stock(value: number) {
    if (value < 0) {
      throw new Error('El stock no puede ser negativo');
    }
    this._stock = value;
  }

  /**
   * Calcula el precio final del producto aplicando impuestos y descuentos específicos.
   * Este método debe ser implementado por las clases concretas.
   */
  abstract calculateFinalPrice(): number;

  /**
   * Verifica si el producto está disponible para la venta.
   * @returns true si hay stock disponible, false en caso contrario
   */
  isAvailable(): boolean {
    return this._stock > 0;
  }

  /**
   * Reduce el stock del producto después de una venta.
   * @param quantity Cantidad a reducir del stock
   * @throws Error si la cantidad es mayor que el stock disponible
   */
  reduceStock(quantity: number): void {
    if (quantity > this._stock) {
      throw new Error('No hay suficiente stock disponible');
    }
    this._stock -= quantity;
  }
}
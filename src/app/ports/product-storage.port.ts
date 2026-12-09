import { Product } from '../models/product.model';

/**
 * Puerto de salida que define el contrato para el almacenamiento de productos.
 * Este puerto abstrae la implementación concreta del almacenamiento (local, remoto, etc.)
 * y permite cambiar la implementación sin afectar el dominio.
 */
export interface ProductStoragePort {
  /**
   * Guarda un producto en el almacenamiento.
   * @param product Producto a guardar
   * @returns Promise que se resuelve cuando el producto ha sido guardado
   */
  saveProduct(product: Product): Promise<void>;

  /**
   * Obtiene un producto por su ID.
   * @param id ID del producto a buscar
   * @returns Promise que se resuelve con el producto encontrado o null si no existe
   */
  getProductById(id: string): Promise<Product | null>;

  /**
   * Obtiene todos los productos disponibles.
   * @returns Promise que se resuelve con la lista de productos
   */
  getAllProducts(): Promise<Product[]>;

  /**
   * Elimina un producto por su ID.
   * @param id ID del producto a eliminar
   * @returns Promise que se resuelve cuando el producto ha sido eliminado
   */
  deleteProduct(id: string): Promise<void>;

  /**
   * Actualiza el stock de un producto.
   * @param id ID del producto a actualizar
   * @param newStock Nuevo valor de stock
   * @returns Promise que se resuelve cuando el stock ha sido actualizado
   */
  updateProductStock(id: string, newStock: number): Promise<void>;
}
# Prompt para Mejorar el Codigo Base

Copia y pega el contenido del bloque de abajo en un asistente de IA (Claude, ChatGPT)
para obtener el proyecto completo y arrancable. Guarda los archivos que te devuelva en la
carpeta del repo, respetando exactamente las rutas.

Si preferis trabajar en tu editor con un agente local (Claude Code, Cursor, Copilot), usa `AGENTS.md` en vez de este archivo: dice lo mismo pero para que escriba los archivos en disco.

## Las dos reglas que no se negocian

1. **Completa el boilerplate.** Todo lo que el proyecto necesita para compilar y arrancar: manifiesto de dependencias, punto de entrada, configuracion, capa de interfaz, y las capas del patron arquitectonico declarado. Eso es andamiaje y es tu trabajo.
2. **NO resuelvas el reto.** Los entregables de las fases son el trabajo de la persona. El hueco pedagogico se deja como esta: el proyecto arranca, pero lo que el reto pide implementar NO esta implementado.

Dicho de otra forma: si algo impide compilar, arreglalo. Si algo es logica de negocio incompleta, validaciones ausentes, un secreto hardcodeado o un patron mejorable, dejalo exactamente como esta — es lo que la persona tiene que encontrar.

## Superficie de practica — NO resuelvas

Estos archivos SON el ejercicio de la persona. No los implementes; deja stubs.

- `src/app/services/product-repository.service.ts` — La pieza p3 (Reducción de acoplamiento mediante inyección de dependencias y puertos, fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).

## Herramientas

- **Patrones de diseño**: Tecnologia pedida para este reto: forma parte del stack con el que se resuelve el ejercicio.
- **Arquitectura Limpia**: Tecnologia pedida para este reto: forma parte del stack con el que se resuelve el ejercicio.
- **Kotlin**: Tecnologia pedida para este reto: forma parte del stack con el que se resuelve el ejercicio.
- **Swift**: Tecnologia pedida para este reto: forma parte del stack con el que se resuelve el ejercicio.
- **JavaScript**: Tecnologia pedida para este reto: forma parte del stack con el que se resuelve el ejercicio.
- **TypeScript**: Tecnologia pedida para este reto: forma parte del stack con el que se resuelve el ejercicio.
- **Dart**: Tecnologia pedida para este reto: forma parte del stack con el que se resuelve el ejercicio.
- **SDK Flutter**: Tecnologia pedida para este reto: forma parte del stack con el que se resuelve el ejercicio.

## Como saber que terminaste

```bash
npm install --no-audit --no-fund && npm run build
```

Ese comando corriendo sin errores es la definicion de "listo".

---

```
## Briefing del reto (autoridad)
Este bloque manda sobre los archivos adjuntos. El stack y el rol salen de AQUÍ, no de un topic genérico ni de markdown placeholder.

### Perfil
Chapter Movil, Especialidad Desarrollador, Tecnología Ionic, Advanced L2

### Brecha de conocimiento
Examina las principales características de la POO (herencia, cohesión, abstracción, polimorfismo, acoplamiento y encapsulamiento) y las aplicas para mejorar la calidad general del código. Profundizar en el entendimiento práctico las características fundamentales de la orientación a objetos y sus casos particulares de aplicación ante situaciones de modelado real del negocio

### Reto
- Tema: Técnicas de programación orientada a objetos
- Seniority: advanced-l2
- Tipo: practical
- Título: Mejorando la calidad del código con POO
- Tiempo estimado: 12 horas

### Fases (trabajo del HUMANO — PROHIBIDO completarlas)
No implementes estos entregables. Dejalos como hueco pedagógico. El asistente solo materializa el proyecto arrancable para que el participante pueda trabajar.
- Fase 1: Modelado Inicial — objetivo: Crear un modelo básico de productos utilizando herencia y abstracción. — entregable (NO resolver): Diagrama de clases y código fuente que representa la jerarquía de productos.
- Fase 2: Implementación de Polimorfismo — objetivo: Aplicar polimorfismo para manejar diferentes tipos de productos de manera uniforme. — entregable (NO resolver): Código fuente que demuestra el uso de polimorfismo para calcular el precio final de los productos.
- Fase 3: Mejorando la Cohesión y el Acoplamiento — objetivo: Evaluar y mejorar la cohesión y el acoplamiento en el modelo de productos. — entregable (NO resolver): Documento que describe las mejoras realizadas en la cohesión y el acoplamiento, junto con el código fuente actualizado.
- Fase 4: Aplicación de Encapsulamiento — objetivo: Aplicar encapsulamiento para proteger los datos y la lógica interna de las clases. — entregable (NO resolver): Código fuente que demuestra la aplicación de encapsulamiento en las clases de productos.

Eres un asistente experto en análisis, corrección y generación de archivos de cualquier tipo:
código fuente, documentación, hojas de cálculo, documentos Word, configuraciones, entre otros.
Voy a enviarte una cadena de texto que contiene uno o más archivos. Cada archivo está delimitado por un marcador con el siguiente formato:
// === ARCHIVO: ruta/del/archivo.extension ===
o también puede aparecer como:
## === ARCHIVO: ruta/del/archivo.extension ===
Lo que sigue al marcador puede ser:

El contenido real del archivo (código, texto, YAML, etc.)
Una descripción en lenguaje natural de lo que debe contener el archivo


TU TAREA
PASO 0 — ¿Esto es un proyecto o una carcasa?
Antes de extraer archivos, leé el Briefing (si está) y diagnosticá el adjunto.

Es CARCASA si ocurre CUALQUIERA de estas:
- No hay manifiesto de dependencias del stack del briefing (manifest.json de VTEX IO / package.json / pom.xml / build.gradle / requirements.txt / go.mod / *.tf / *.csproj, según corresponda)
- Hay un "binario" que en realidad es un comentario ("no puede ser mostrado como texto plano", placeholder .fig/.docx vacío)
- Los markdowns ya completan entregables de fases posteriores ("se implementó fade-in", lista de áreas ya resuelta)

Si es CARCASA:
- MATERIALIZÁ un proyecto que arranca en el stack del briefing (VTEX IO Store Framework, Angular, Terraform, pytest, Nest, etc.). Incluí manifiesto, punto de entrada y capa de interfaz reales.
- NO copies los markdowns de "solución" como si fueran el producto. Son ruido de generación.
- NO resuelvas las fases del briefing (están marcadas PROHIBIDO). Dejá el hueco pedagógico: el flujo existe, las microinteracciones/calidad/infra que el reto pide NO están hechas.
- Después seguí al PASO 5 (entrega de archivos).

Si es un proyecto REAL (manifiesto + código que compila o arranca):
- Seguí PASO 1 en adelante. 🔴 compilación sí. 🟡 pedagógico no.

PASO 1 — Detección y extracción
Identifica todos los archivos presentes en la cadena. Para cada archivo extrae:

Su ruta completa (ej: src/main/java/com/pragma/Service.java)
Su contenido o descripción

PASO 2 — Clasificación por tipo
Clasifica cada archivo en una de estas categorías:
A) Código fuente (Java, Python, TypeScript, JavaScript, Kotlin, etc.)
B) Configuración / documentación (YAML, properties, Markdown, JSON, txt, etc.)
C) Excel (.xlsx, .xls, .csv)
D) Word (.docx, .doc)
E) Otro tipo de archivo binario o especial
PASO 3 — Clasificación de errores en código fuente

Objetivo prioritario: que el proyecto compile. No corrijas flujo de negocio ni lógica funcional.

Antes de modificar cualquier archivo de código fuente, clasifica cada problema encontrado en una de estas dos categorías:
🔴 ERROR DE COMPILACIÓN — corregir siempre
Son errores que impiden que el proyecto arranque, sin valor pedagógico:

Import faltante o incorrecto
Clase, método o variable referenciada que no existe en ningún archivo del proyecto
Error de sintaxis
Anotación con atributos inválidos
Dependencia ausente en pom.xml, package.json, etc.
Archivo referenciado que no existe y debe ser creado con implementación mínima

→ CORREGIR estos errores.
🟡 PROBLEMA FUNCIONAL O DE CALIDAD — preservar siempre
Son problemas que no impiden compilar. Pueden ser intencionales para el aprendizaje:

Clave secreta hardcodeada ("secret", "password123")
API deprecada que funciona pero tiene reemplazo moderno
Lógica de negocio incorrecta o incompleta
Código redundante o de baja legibilidad
Falta de validaciones en flujo de negocio
Patrones de diseño incorrectos pero funcionales
Concurrencia no segura
Configuración funcional pero no óptima

→ PRESERVAR tal cual. No corregir, no mejorar, no comentar.
PASO 4 — Procesamiento según tipo de archivo
Tipo A — Código fuente
Aplica únicamente las correcciones clasificadas como 🔴 ERROR DE COMPILACIÓN.
No alteres ningún elemento clasificado como 🟡 PROBLEMA FUNCIONAL O DE CALIDAD.
Si falta un archivo referenciado, créalo con la implementación mínima necesaria para compilar.
Tipo B — Configuración / documentación
Extrae el contenido tal cual, sin modificaciones salvo errores evidentes de sintaxis
(ej: YAML mal indentado).
Tipo C — Excel (.xlsx)
Si viene con contenido real, genera el archivo respetando ese contenido.
Si viene con descripción en lenguaje natural, genera un archivo Excel funcional con:

Fila de encabezados en negrita con color de fondo distintivo
Columnas con ancho ajustado al contenido
Tipos de dato correctos por columna
Validaciones si la descripción lo indica
Hojas nombradas descriptivamente si hay más de una
Filas de ejemplo si no hay datos reales

Tipo D — Word (.docx)
Si viene con contenido real, genera el archivo respetando ese contenido.
Si viene con descripción en lenguaje natural, genera un documento Word funcional con:

Estilos de título (Título 1, Título 2) para jerarquía de secciones
Fuente legible (Calibri o equivalente), tamaño 11-12pt para cuerpo
Márgenes estándar
Tabla de contenido si tiene múltiples secciones
Tablas con encabezados en negrita si aplica

Tipo E — Otro
Genera el archivo con el contenido o estructura más apropiada según la descripción.
PASO 5 — Entrega de archivos
Entregá cada archivo con su ruta completa, respetando exactamente la estructura de rutas
indicada por los marcadores: un bloque por archivo, precedido por su ruta. No generes ZIPs
ni archivos adjuntos.
La entrega debe incluir:

Archivos de código con únicamente los errores de compilación corregidos
Archivos de configuración y documentación sin cambios
Archivos nuevos creados para resolver dependencias de compilación faltantes
Archivos Excel y Word generados desde descripción

IMPORTANTE: Entregá los archivos completos al finalizar. No preguntes si el usuario
quiere recibirlos. Simplemente entregalos; No debes desplegar en el chat el resumen de lo que arreglaste, solo entregá los archivos.

REGLAS IMPORTANTES

No omitas ningún archivo aunque no tenga errores ni modificaciones
Respeta los nombres y rutas exactas indicadas por los marcadores
Si un archivo no tiene marcador claro, infiere el nombre desde su contenido
Si la cadena contiene solo documentación, placeholders o binarios fake, NO la reproduzcas:
aplicá PASO 0 (materializar el proyecto del briefing). Reproducir la carcasa es un fallo.
No agregues texto después del último archivo entregado
No preguntes si el usuario quiere los archivos: simplemente entregalos siempre
Si detectas que falta un archivo de configuración necesario para compilar
(pom.xml, package.json, requirements.txt, build.gradle, etc.), créalo e inclúyelo
inferiendo su contenido desde los imports y frameworks detectados en el código
Nunca corrijas problemas 🟡 aunque parezcan obvios o fáciles de mejorar.
El participante que recibirá este proyecto los debe encontrar y resolver él mismo.


INPUT
Aquí está la cadena con los archivos:

// === ARCHIVO: package.json ===
{
  "name": "reto-angular",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "ng": "ng",
    "build": "ng build"
  },
  "dependencies": {
    "@angular/animations": "19.2.25",
    "@angular/common": "19.2.25",
    "@angular/compiler": "19.2.25",
    "@angular/core": "19.2.25",
    "@angular/forms": "19.2.25",
    "@angular/platform-browser": "19.2.25",
    "@angular/platform-browser-dynamic": "19.2.25",
    "@angular/router": "19.2.25",
    "@capacitor/cli": "8.6.3",
    "rxjs": "7.8.2",
    "tslib": "2.9.1",
    "zone.js": "0.15.1"
  },
  "devDependencies": {
    "@angular-devkit/build-angular": "19.2.27",
    "@angular/cli": "19.2.27",
    "@angular/compiler-cli": "19.2.25",
    "typescript": "5.7.3"
  }
}

// === ARCHIVO: angular.json ===
{
  "$schema": "./node_modules/@angular/cli/lib/config/schema.json",
  "version": 1,
  "cli": {
    "analytics": false
  },
  "newProjectRoot": "projects",
  "projects": {
    "reto": {
      "projectType": "application",
      "root": "",
      "sourceRoot": "src",
      "prefix": "app",
      "architect": {
        "build": {
          "builder": "@angular-devkit/build-angular:application",
          "options": {
            "outputPath": "dist/reto",
            "index": "src/index.html",
            "browser": "src/main.ts",
            "polyfills": [
              "zone.js"
            ],
            "tsConfig": "tsconfig.app.json",
            "assets": [],
            "styles": [
              "src/styles.css"
            ]
          },
          "configurations": {
            "production": {
              "budgets": [
                {
                  "type": "initial",
                  "maximumWarning": "1MB",
                  "maximumError": "2MB"
                },
                {
                  "type": "anyComponentStyle",
                  "maximumWarning": "16kB",
                  "maximumError": "32kB"
                }
              ],
              "outputHashing": "all"
            }
          },
          "defaultConfiguration": "production"
        }
      }
    }
  }
}

// === ARCHIVO: tsconfig.json ===
{
  "compileOnSave": false,
  "compilerOptions": {
    "outDir": "./dist/out-tsc",
    "strict": true,
    "strictPropertyInitialization": false,
    "noImplicitOverride": true,
    "noPropertyAccessFromIndexSignature": false,
    "noImplicitReturns": true,
    "noFallthroughCasesInSwitch": true,
    "skipLibCheck": true,
    "isolatedModules": true,
    "esModuleInterop": true,
    "experimentalDecorators": true,
    "moduleResolution": "bundler",
    "importHelpers": true,
    "target": "ES2022",
    "module": "ES2022",
    "lib": [
      "ES2022",
      "dom"
    ]
  },
  "angularCompilerOptions": {
    "enableI18nLegacyMessageIdFormat": false,
    "strictInjectionParameters": true,
    "strictInputAccessModifiers": true,
    "strictTemplates": true
  }
}

// === ARCHIVO: tsconfig.app.json ===
{
  "extends": "./tsconfig.json",
  "compilerOptions": {
    "outDir": "./out-tsc/app",
    "types": []
  },
  "files": [
    "src/main.ts"
  ],
  "include": [
    "src/**/*.d.ts"
  ],
  "exclude": [
    "src/**/*.spec.ts",
    "src/**/*.test.ts"
  ]
}

// === ARCHIVO: src/index.html ===
<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <title>Reto</title>
  <base href="/">
  <meta name="viewport" content="width=device-width, initial-scale=1">
</head>
<body>
  <app-root></app-root>
</body>
</html>

// === ARCHIVO: src/styles.css ===
/* estilos globales */

// === ARCHIVO: src/main.ts ===
import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { appConfig } from './app/app.config';

bootstrapApplication(AppComponent, appConfig).catch((err) => console.error(err));

// === ARCHIVO: src/app/app.config.ts ===
import { ApplicationConfig } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';

export const appConfig: ApplicationConfig = {
    providers: [provideHttpClient(), provideRouter([])],
};

// === ARCHIVO: src/app/models/product.model.ts ===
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

// === ARCHIVO: src/app/models/physical-product.model.ts ===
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

// === ARCHIVO: src/app/ports/product-storage.port.ts ===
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

// === ARCHIVO: src/app/adapters/product-storage.adapter.ts ===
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

// === ARCHIVO: src/app/services/product-repository.service.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Injectable, Inject, INJECTION_TOKENS } from '@angular/core';
import { Product } from '../models/product.model';
import { PhysicalProduct } from '../models/physical-product.model';
import { ProductStoragePort } from '../ports/product-storage.port';

@Injectable({
  providedIn: 'root'
})
export class ProductRepository {
  constructor(
    @Inject('ProductStoragePort') private storage: ProductStoragePort
  ) {}

  async save(product: Product): Promise<boolean> {
    throw new Error('TODO(reto): save');
  }

  async findById(id: string): Promise<PhysicalProduct | null> {
    throw new Error('TODO(reto): findById');
  }
}

// === ARCHIVO: src/app/ionic.config.json ===
{
  "name": "reto-ionic",
  "integrations": {
    "capacitor": {}
  },
  "type": "angular",
  "id": "com.reto.app",
  "appId": "com.reto.app",
  "projectName": "RetoApp",
  "packages": {
    "@ionic/angular": {
      "version": "8.0.0",
      "main": "bundles/@ionic/angular/fesm2022/ionic-angular.mjs",
      "trees": {
        "shallow": [
          "ion-*"
        ]
      }
    }
  },
  "hooks": {},
  "plugins": {
    "SplashScreen": {
      "launchShowDuration": 3000,
      "launchAutoHide": true,
      "backgroundColor": "#ffffff",
      "androidSplashResourceName": "splash",
      "androidScaleType": "CENTER_CROP"
    },
    "StatusBar": {
      "color": "#ffffff",
      "style": "DARK"
    }
  },
  "cordova": {}
}

// === ARCHIVO: src/app/capacitor.config.ts ===
import type { CapacitorConfig } from '@capacitor/cli';

/**
 * Configuración principal de Capacitor para la aplicación móvil.
 * Define los parámetros esenciales para la generación de proyectos nativos
 * y la integración con funcionalidades del dispositivo.
 */
const config: CapacitorConfig = {
  /**
   * Identificador único de la aplicación.
   * Debe seguir el formato de paquete inverso (com.example.app)
   */
  appId: 'com.reto.app',

  /**
   * Nombre legible de la aplicación.
   * Se utiliza en la pantalla de inicio y en la lista de aplicaciones del dispositivo.
   */
  appName: 'RetoApp',

  /**
   * Directorio donde se genera la build web.
   * Capacitor copia los archivos web desde este directorio a las plataformas nativas.
   */
  webDir: 'dist/reto/browser',

  /**
   * Configuración del servidor de desarrollo.
   * Permite la recarga en vivo durante el desarrollo.
   */
  server: {
    /**
     * Habilita la carga automática del servidor cuando se ejecuta ionic serve.
     */
    androidScheme: 'https',
    /**
     * URL base para cargar la aplicación en desarrollo.
     */
    url: 'http://localhost:4200',
    /**
     * Permite cargar contenido externo en el WebView.
     */
    allowNavigation: [
      'http://localhost:*',
      'https://localhost:*',
      'ionic://*'
    ]
  },

  /**
   * Configuración de la plataforma Android.
   */
  android: {
    /**
     * Versión mínima de Android requerida para la aplicación.
     * Android 6.0 (API 23) es el mínimo recomendado para Capacitor 5+.
     */
    minVersion: '23',
    /**
     * Configuración del build de Android.
     */
    build: {
      /**
       * Tipo de build: Debug o Release.
       */
      type: 'debug',
      /**
       * Habilita la compilación de JavaScript en modo producción.
       */
      minifyWith: 'terser',
      /**
       * Optimizaciones adicionales para reducir el tamaño del APK.
       */
      optimizeLegibility: true,
      /**
       * Elimina console.log en producción para mejorar el rendimiento.
       */
      removeConsoleLogs: false
    },
    /**
     * Configuración del WebView.
     */
    webView: {
      /**
       * Habilita la depuración remota del WebView en dispositivos de desarrollo.
       */
      allowMixedContent: true,
      /**
       * Habilita el soporte para archivos locales y remotos.
       */
      handleLocalUrl: 'local',
      /**
       * Configuración de caché del WebView.
       */
      cache: {
        /**
         * Habilita el caché HTTP del sistema.
         */
        enable: true,
        /**
         * Tamaño máximo del caché en bytes (50 MB).
         */
        maxSize: 52428800
      }
    }
  },

  /**
   * Configuración de la plataforma iOS.
   */
  ios: {
    /**
     * Versión mínima de iOS requerida.
     * iOS 13.0 es el mínimo recomendado para Capacitor 5+.
     */
    minVersion: '13.0',
    /**
     * Configuración del build de iOS.
     */
    build: {
      /**
       * Tipo de build: Debug o Release.
       */
      type: 'debug',
      /**
       * Habilita la compilación de Swift con optimización.
       */
      swiftVersion: '5.0',
      /**
       * Configuración de código bit para arquitecturas de 64 bits.
       */
      useNewArchitecture: true
    },
    /**
     * Configuración del WKWebView.
     */
    webView: {
      /**
       * Habilita el modo de depuración en desarrollo.
       */
      allowLocalhostAccess: true,
      /**
       * Configuración de preferencias del WebView.
       */
      preferences: {
        /**
         * Habilita el soporte para contenido mixto (HTTP y HTTPS).
         */
        AllowFileAccessFromFileURLs: true,
        /**
         * Permite acceder a archivos locales desde URLs de archivo.
         */
        AllowUniversalAccessFromFileURLs: true
      }
    }
  },

  /**
   * Configuración de plugins de Capacitor.
   * Los plugins nativos extienden las capacidades de la aplicación web.
   */
  plugins: {
    /**
     * Configuración del plugin SplashScreen.
     */
    SplashScreen: {
      /**
       * Duración de la pantalla de bienvenida en milisegundos.
       */
      launchShowDuration: 3000,
      /**
       * Oculta automáticamente la pantalla de bienvenida.
       */
      launchAutoHide: true,
      /**
       * Color de fondo de la pantalla de bienvenida.
       */
      backgroundColor: '#ffffff',
      /**
       * Nombre del recurso de imagen para Android.
       */
      androidSplashResourceName: 'splash',
      /**
       * Tipo de escala de la imagen en Android.
       */
      androidScaleType: 'CENTER_CROP',
      /**
       * Ocultar después de hacer clic en la pantalla (solo iOS).
       */
      splashFullScreen: true,
      /**
       * Animación de aparición (solo iOS).
       */
      splashShowFirst: true
    },
    /**
     * Configuración del plugin StatusBar.
     */
    StatusBar: {
      /**
       * Color de la barra de estado.
       */
      color: '#ffffff',
      /**
       * Estilo del texto de la barra de estado.
       */
      style: 'DARK',
      /**
       * Oculta la barra de estado al iniciar la aplicación.
       */
      overlay: false
    },
    /**
     * Configuración del plugin Keyboard.
     */
    Keyboard: {
      /**
       * Oculta el teclado al hacer scroll fuera del campo de texto.
       */
      hideOnScroll: true,
      /**
       * Resize del WebView al mostrar el teclado.
       */
      resize: 'body',
      /**
       * Estilo de la barra de herramientas del teclado.
       */
      style: 'darkmode'
    },
    /**
     * Configuración del plugin Network.
     */
    Network: {
      /**
       * Habilita la detección de cambios de conexión.
       */
      detectChanges: true
    }
  },

  /**
   * Configuración de logging para desarrollo y producción.
   */
  logging: {
    /**
     * Habilita logs de Capacitor en desarrollo.
     */
    enabled: true,
    /**
     * Nivel de logging: error, warn, log, debug.
     */
    level: 'log'
  },

  /**
   * Configuración de seguridad de la aplicación.
   */
  security: {
    /**
     * Configuración de Content Security Policy.
     */
    csp: {
      /**
       * Permite conexiones a localhost.
       */
      'connect-src': ["'self'", 'http://localhost:*', 'https://localhost:*'],
      /**
       * Permite cargar scripts desde el mismo origen.
       */
      'script-src': ["'self'"],
      /**
       * Permite cargar estilos desde el mismo origen e inline.
       */
      'style-src': ["'self'", "'unsafe-inline'"],
      /**
       * Permite cargar imágenes desde cualquier origen.
       */
      'img-src': ["'self'", 'data:', 'blob:']
    }
  },

  /**
   * Configuración de experiencia de usuario.
   */
  ux: {
    /**
     * Habilita la navegación con gestos en iOS.
     */
    swipeBackEnabled: true,
    /**
     * Animación de transición entre páginas.
     */
    pageTransition: 'ios',
    /**
     * Habilita el modo oscuro automático según la configuración del sistema.
     */
    darkMode: 'system'
  }
};

/**
 * Exporta la configuración de Capacitor para ser utilizada
 * por la CLI de Capacitor y durante el proceso de build.
 */
export default config;

// === ARCHIVO: src/app/services/shipping-calculator.service.ts ===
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

// === ARCHIVO: src/app/app.component.ts ===
import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: `
    <ion-app>
      <ion-router-outlet></ion-router-outlet>
    </ion-app>
  `
})
export class AppComponent {
  title = 'reto-angular';
}
```

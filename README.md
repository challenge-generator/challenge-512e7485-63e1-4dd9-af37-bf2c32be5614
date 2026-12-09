# Mejorando la calidad del código con POO

Reto de nivel advanced-l2 (Pragma, chapter Móvil, Ionic). Sobre un sistema de gestión de productos para una tienda en línea se aplican las características principales de la programación orientada a objetos: herencia, abstracción, polimorfismo, cohesión, acoplamiento y encapsulamiento. Tiempo estimado: 12 horas.

## Requisitos

- Node.js 18 o superior y npm.
- Google Chrome, solo para correr las pruebas.

Stack: TypeScript, Angular 19 e Ionic 8 (componentes standalone).

## Instalación, build y pruebas

```bash
npm install --no-audit --no-fund && npm run build
```

Ese comando es el criterio de la Fase 0. El resultado queda en `dist/reto`.

| Comando | Qué hace |
|---------|----------|
| `npm start` | Servidor de desarrollo en `http://localhost:4200` |
| `npm run build` | Compilación de producción |
| `npm test` | Pruebas con Karma en modo watch |
| `npm run test:ci` | Pruebas una sola vez con ChromeHeadless |

## Estructura

Las dependencias van en una sola dirección: los modelos no conocen a nadie, los puertos dependen de los modelos, los servicios dependen de los puertos y los adaptadores implementan los puertos.

```
src/app
├── models/      Dominio: Product (abstracta) y PhysicalProduct
├── ports/       Contratos de salida (ProductStoragePort) y su token de inyección
├── services/    Lógica de aplicación: ProductRepository, ShippingCalculatorService
├── adapters/    Implementaciones de los puertos (ProductStorageAdapter, sobre HTTP)
└── app.component.ts
```

Los archivos de práctica son los que contienen `TODO(reto)`. El resto del repositorio ya está resuelto. Las pruebas de aceptación son de solo lectura: no se editan, no se borran y no se marcan con `skip`.

## Ramas

Cada fase se trabaja en su propia rama, con este formato:

```
{anio}/{rama-origen}/feature/hu-{detalle-corto-en-ingles}
```

Ramas previstas, partiendo de `main` en 2026:

| Fase | Rama |
|------|------|
| 0 | `2026/main/feature/hu-configuration` |
| 1 | `2026/main/feature/hu-initial-modeling` |
| 2 | `2026/main/feature/hu-polymorphism` |
| 3 | `2026/main/feature/hu-cohesion-coupling` |
| 4 | `2026/main/feature/hu-encapsulation` |

## Fases

### Fase 0: Configuración del proyecto (15 a 30 minutos)

Clonar el repositorio, instalar dependencias y comprobar que el proyecto compila y sus pruebas corren.

Entregable: el proyecto compila sin errores con `npm install --no-audit --no-fund && npm run build`.

### Fase 1: Modelado inicial (3 horas)

Identificar las características comunes y únicas de los productos, crear una jerarquía con herencia y aplicar abstracción mediante clases base e interfaces.

Entregable: diagrama de clases y código fuente que representa la jerarquía de productos.

Criterios:
- Al menos una clase abstracta con las propiedades y comportamientos comunes.
- Al menos una subclase concreta con propiedades y comportamientos propios.
- Pruebas de aceptación que validen la inicialización y el comportamiento de las clases.

### Fase 2: Implementación de polimorfismo (3 horas)

Implementar métodos polimórficos para calcular el precio final y tratar los distintos tipos de producto de manera uniforme.

Entregable: código fuente que demuestra el uso de polimorfismo para calcular el precio final.

Criterios:
- Un método polimórfico que calcule el precio final de cualquier producto.
- Invocación uniforme, sin conocer el tipo concreto.
- Pruebas de aceptación por tipo de producto, incluyendo casos de error y de borde.

### Fase 3: Mejorando la cohesión y el acoplamiento (3 horas)

Analizar la cohesión de clases y métodos, reducir el acoplamiento entre clases y documentar ejemplos de la mejora. Archivo de práctica: `src/app/services/product-repository.service.ts` (`ProductRepository`).

Entregable: documento que describe las mejoras en cohesión y acoplamiento, junto con el código fuente actualizado.

Criterios:
- Una clase dedicada exclusivamente a la persistencia de productos, separada del dominio.
- La persistencia interactúa con el dominio a través de interfaces (puertos).
- Pruebas de aceptación que validen que cumple su responsabilidad sin exponer detalles internos.

### Fase 4: Aplicación de encapsulamiento (3 horas)

Identificar qué atributos y métodos deben encapsularse, protegerlos y mostrar cómo esto mejora la seguridad y la mantenibilidad.

Entregable: código fuente que demuestra la aplicación de encapsulamiento en las clases de productos.

Criterios:
- Atributos privados, accesibles solo mediante métodos públicos.
- Métodos de modificación que validen las reglas de negocio antes de aplicar cambios.
- Pruebas de aceptación que validen que los atributos no se modifican directamente y que las reglas se aplican.

## Criterios de evaluación

- Herencia y abstracción correctas en el modelo de productos.
- Uso efectivo de polimorfismo para manejar distintos tipos de producto.
- Mejora de la cohesión y reducción del acoplamiento.
- Encapsulamiento correcto de los datos y la lógica interna.

Preguntas que se evalúan: qué es la herencia y cómo se aplica aquí, para qué sirve el polimorfismo, cómo se usa la abstracción para mejorar la calidad, qué errores comunes aparecen con el acoplamiento y qué decisiones implica el encapsulamiento.

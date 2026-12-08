# Mejorando la calidad del código con POO

En este reto, examinarás y aplicarás las principales características de la programación orientada a objetos (POO) para mejorar la calidad del código en un sistema de gestión de productos para una tienda en línea. Las características a considerar son herencia, cohesión, abstracción, polimorfismo, acoplamiento y encapsulamiento. El objetivo es aplicar estos conceptos en el modelado del negocio para una interfaz de usuario más robusta y mantenible.

## Informacion General

| Campo | Valor |
|-------|-------|
| **Tema** | Técnicas de programación orientada a objetos |
| **Nivel** | advanced-l2 |
| **Tipo** | practical |
| **Tiempo estimado** | 12 horas |

## Stack

- **Lenguaje:** TypeScript
- **Framework:** Angular 19 con Ionic 8
- **Version:** TypeScript 5.4, Angular 19.1, Ionic 8.2

## Fases del Reto

### Fase 0: Configuración del Proyecto

**Objetivo:** Tener el proyecto base del reto funcionando en tu máquina: clonar el repositorio, instalar las herramientas y verificar que compila y arranca antes de empezar a practicar.

**Tiempo estimado:** 15-30 minutos

**Instrucciones:**

- Instala las herramientas para ejecutar el proyecto: Node.js 18+ y npm.
- Clona el repositorio del reto (el enlace viene en la entrega del reto y en la sección "Repositorio del Proyecto" del PDF) y ábrelo en tu IDE.
- Instala las dependencias y compila ejecutando `npm install --no-audit --no-fund && npm run build` en la raíz del repositorio.
- Confirma que el comando termina sin errores: el proyecto arranca y sus pruebas corren.
- Ubica los archivos de práctica: son los que contienen `TODO(reto)` (búscalos en el repositorio). Lee el README.md y el AGENTS.md antes de empezar.

**Entregable:** El proyecto compila/arranca sin errores con `npm install --no-audit --no-fund && npm run build`.

<details>
<summary>Pistas de conocimiento</summary>

- Los archivos con `TODO(reto)` son el ejercicio: el resto del repositorio ya está resuelto y no hace falta tocarlo.
- Si el comando de verificación falla, revisa la versión de las herramientas instaladas antes de modificar código.
- AGENTS.md describe el reto, el comando de verificación y las reglas del repositorio.

</details>

### Fase 1: Modelado Inicial

**Objetivo:** Crear un modelo básico de productos utilizando herencia y abstracción.

**Tiempo estimado:** 3 horas

**Instrucciones:**

- Identifica las características comunes y únicas de los productos en la tienda en línea.
- Crea una jerarquía de clases que represente estos productos utilizando herencia.
- Aplica abstracción para definir interfaces y clases base.

**Entregable:** Diagrama de clases y código fuente que representa la jerarquía de productos.

<details>
<summary>Pistas de conocimiento</summary>

- Considera la reutilización de código y la extensión de funcionalidades.
- Piensa en cómo las interfaces pueden facilitar la implementación de nuevos productos.

</details>

### Fase 2: Implementación de Polimorfismo

**Objetivo:** Aplicar polimorfismo para manejar diferentes tipos de productos de manera uniforme.

**Tiempo estimado:** 3 horas

**Instrucciones:**

- Implementa métodos polimórficos para calcular el precio final de los productos.
- Asegura que diferentes tipos de productos puedan ser tratados de manera uniforme a través de interfaces.

**Entregable:** Código fuente que demuestra el uso de polimorfismo para calcular el precio final de los productos.

<details>
<summary>Pistas de conocimiento</summary>

- Reflexiona sobre cómo el polimorfismo puede simplificar el manejo de diferentes tipos de productos.
- Considera los beneficios de usar interfaces para lograr polimorfismo.

</details>

### Fase 3: Mejorando la Cohesión y el Acoplamiento

**Objetivo:** Evaluar y mejorar la cohesión y el acoplamiento en el modelo de productos.

**Tiempo estimado:** 3 horas

**Instrucciones:**

- Analiza la cohesión de las clases y métodos en tu modelo.
- Identifica y reduce el acoplamiento entre las clases.
- Proporciona ejemplos de cómo mejorar la cohesión y reducir el acoplamiento.

**Entregable:** Documento que describe las mejoras realizadas en la cohesión y el acoplamiento, junto con el código fuente actualizado.

<details>
<summary>Pistas de conocimiento</summary>

- Considera cómo las responsabilidades de las clases pueden ser reasignadas para mejorar la cohesión.
- Piensa en cómo las dependencias entre clases pueden ser minimizadas para reducir el acoplamiento.

</details>

### Fase 4: Aplicación de Encapsulamiento

**Objetivo:** Aplicar encapsulamiento para proteger los datos y la lógica interna de las clases.

**Tiempo estimado:** 3 horas

**Instrucciones:**

- Identifica los atributos y métodos que deben ser encapsulados.
- Aplica encapsulamiento para proteger los datos y la lógica interna de las clases.
- Proporciona ejemplos de cómo el encapsulamiento mejora la seguridad y la mantenibilidad del código.

**Entregable:** Código fuente que demuestra la aplicación de encapsulamiento en las clases de productos.

<details>
<summary>Pistas de conocimiento</summary>

- Considera cómo el encapsulamiento puede prevenir la modificación no autorizada de datos.
- Piensa en cómo el encapsulamiento puede facilitar la evolución del código.

</details>

## Dimensiones Evaluadas

- **queEs**: ¿Qué es la herencia en POO y cómo se aplica en este reto?
- **paraQueSirve**: ¿Para qué sirve el polimorfismo y cómo se usa en este reto?
- **comoSeUsa**: ¿Cómo se usa la abstracción para mejorar la calidad del código en este reto?
- **erroresComunes**: ¿Cuáles son los errores comunes al aplicar acoplamiento y cómo se evitan en este reto?
- **queDecisionesImplica**: ¿Qué decisiones implica el encapsulamiento y cómo se aplican en este reto?

## Criterios de Evaluacion

- Implementación correcta de herencia y abstracción en el modelo de productos.
- Uso efectivo de polimorfismo para manejar diferentes tipos de productos.
- Mejora de la cohesión y reducción del acoplamiento en el modelo de productos.
- Aplicación correcta de encapsulamiento para proteger los datos y la lógica interna de las clases.

## Mapa de fases

La **Fase 0** es clonar el repositorio, instalar dependencias y correr las pruebas de aceptacion: todas fallan porque la logica de cada pieza esta pendiente.

| Fase | Pieza (skill) | Archivo:simbolo | Criterios | Prueba | Comando |
|------|---------------|-----------------|-----------|--------|---------|
| f1 — Modelado Inicial | Definición de jerarquías de clases con herencia y abstracción | — | El modelo debe incluir al menos una clase abstracta que defina propiedades y comportamientos comunes para todos los productos.; Debe existir al menos una subclase concreta que implemente la clase abstracta con propiedades y comportamientos específicos.; El modelo debe ser probado con casos de aceptación que validen la correcta inicialización y comportamiento de las clases. | — | — |
| f2 — Implementación de Polimorfismo | Implementación de polimorfismo mediante sobrescritura de métodos | — | Debe existir un método polimórfico que permita calcular el precio final de cualquier tipo de producto.; El método debe ser invocado de manera uniforme sin conocer el tipo concreto del producto.; Deben existir casos de aceptación que validen el cálculo correcto del precio final para cada tipo de producto, incluyendo casos de error o borde. | — | — |
| f3 — Mejorando la Cohesión y el Acoplamiento | Reducción de acoplamiento mediante inyección de dependencias y puertos | `src/app/services/product-repository.service.ts:ProductRepository` | Debe existir una clase dedicada exclusivamente a la gestión de la persistencia de productos, separando esta responsabilidad de las clases de dominio.; La clase de persistencia debe interactuar con las clases de dominio a través de interfaces (puertos) para reducir el acoplamiento.; Deben existir casos de aceptación que validen que la clase de persistencia cumple su responsabilidad sin exponer detalles internos. | — | — |
| f4 — Aplicación de Encapsulamiento | Protección de datos mediante encapsulamiento y validación de reglas de negocio | — | Los atributos de las clases de dominio deben ser privados y accesibles solo a través de métodos públicos.; Deben existir métodos para modificar los atributos que validen las reglas de negocio antes de aplicar cambios.; Deben existir casos de aceptación que validen que los atributos no pueden ser modificados directamente y que las reglas de negocio se aplican correctamente. | — | — |

## Pruebas de aceptacion

Las pruebas de aceptacion (columna "Prueba" de la tabla) son de **solo lectura**: definen que significa "listo". No las edites, no las borres y no les agregues `skip`; lo que se resuelve es el codigo de cada pieza.

## Restricciones del pedido

| Restriccion | Donde se cumple | Estado |
|-------------|-----------------|--------|
| Profundizar en el entendimiento práctico las características fundamentales de la orientación a objetos y sus casos particulares de aplicación ante situaciones de modelado real del negocio | sin ubicar | Verificada |
| Profundizar en el entendimiento práctico las características fundamentales de la orientación a objetos y sus casos particulares de aplicación ante situaciones de modelado real del negocio | sin ubicar | Restriccion no verificada en sin ubicar |
| Profundizar en el entendimiento práctico las características fundamentales de la orientación a objetos y sus casos particulares de aplicación ante situaciones de modelado real del negocio | sin ubicar | Restriccion no verificada en sin ubicar |
| Profundizar en el entendimiento práctico las características fundamentales de la orientación a objetos y sus casos particulares de aplicación ante situaciones de modelado real del negocio | sin ubicar | Restriccion no verificada en sin ubicar |

## Herramientas

- **Patrones de diseño**: Tecnologia pedida para este reto: forma parte del stack con el que se resuelve el ejercicio.
- **Arquitectura Limpia**: Tecnologia pedida para este reto: forma parte del stack con el que se resuelve el ejercicio.
- **Kotlin**: Tecnologia pedida para este reto: forma parte del stack con el que se resuelve el ejercicio.
- **Swift**: Tecnologia pedida para este reto: forma parte del stack con el que se resuelve el ejercicio.
- **JavaScript**: Tecnologia pedida para este reto: forma parte del stack con el que se resuelve el ejercicio.
- **TypeScript**: Tecnologia pedida para este reto: forma parte del stack con el que se resuelve el ejercicio.
- **Dart**: Tecnologia pedida para este reto: forma parte del stack con el que se resuelve el ejercicio.
- **SDK Flutter**: Tecnologia pedida para este reto: forma parte del stack con el que se resuelve el ejercicio.

## Verificacion

El proyecto esta listo para trabajar cuando este comando corre sin errores:

```bash
npm install --no-audit --no-fund && npm run build
```

---

*Reto generado automaticamente por Challenge Generator - Pragma*

# AGENTS.md

Instrucciones para el agente de IA que abra este repositorio (Claude Code, Cursor, Codex, Copilot, Gemini). Se cargan solas: no hay que pegar nada en ningun chat.

## Que es este repositorio

Es el codigo base de un reto de aprendizaje de Pragma: **Mejorando la calidad del código con POO**.

| | |
|---|---|
| Tema | Técnicas de programación orientada a objetos |
| Nivel | advanced-l2 |
| Chapter | Móvil |
| Especialidad | Ionic |
| Stack | TypeScript / Angular 19 con Ionic 8 |
| Patron arquitectonico | capas estándar (modelo-servicio-componente) |
| Tiempo estimado | 12 horas |

## Herramientas

- **Patrones de diseño**: Tecnologia pedida para este reto: forma parte del stack con el que se resuelve el ejercicio.
- **Arquitectura Limpia**: Tecnologia pedida para este reto: forma parte del stack con el que se resuelve el ejercicio.
- **Kotlin**: Tecnologia pedida para este reto: forma parte del stack con el que se resuelve el ejercicio.
- **Swift**: Tecnologia pedida para este reto: forma parte del stack con el que se resuelve el ejercicio.
- **JavaScript**: Tecnologia pedida para este reto: forma parte del stack con el que se resuelve el ejercicio.
- **TypeScript**: Tecnologia pedida para este reto: forma parte del stack con el que se resuelve el ejercicio.
- **Dart**: Tecnologia pedida para este reto: forma parte del stack con el que se resuelve el ejercicio.
- **SDK Flutter**: Tecnologia pedida para este reto: forma parte del stack con el que se resuelve el ejercicio.

## Receta del stack

Esqueleto obligatorio:

- `package.json, ionic.config.json y capacitor.config.ts en la raiz`
- `src/main.ts como bootstrap`
- `src/app con las rutas y paginas`
- `src/services con los clientes HTTP`
- `src/models del dominio`

Dependencias:

- @angular/animations 19.2.25
- @angular/common 19.2.25
- @angular/compiler 19.2.25
- @angular/core 19.2.25
- @angular/forms 19.2.25
- @angular/platform-browser 19.2.25
- @angular/platform-browser-dynamic 19.2.25
- @angular/router 19.2.25
- @capacitor/cli 8.6.3
- rxjs 7.8.2
- tslib 2.9.1
- zone.js 0.15.1
- @angular-devkit/build-angular 19.2.27
- @angular/cli 19.2.27
- @angular/compiler-cli 19.2.25
- typescript 5.7.3

## Tu tarea

Dejar este proyecto en estado **verificable**: que el comando de verificacion corra sin errores. Escribi los archivos en disco, en este repositorio. No generes ZIPs ni archivos adjuntos.

En orden:

1. Corre `npm install --no-audit --no-fund && npm run build` y mira que falla.
2. Completa lo que falte de la lista de abajo: manifiesto de dependencias, punto de entrada, capa de interfaz y las capas del patron declarado.
3. Arregla SOLO los errores que impiden compilar o arrancar.
4. Volve a correr `npm install --no-audit --no-fund && npm run build` hasta que pase.
5. Pará ahí.

## Regla dura: las fases son trabajo del humano

**PROHIBIDO implementar los entregables de las fases.** El valor del reto esta en que la persona los resuelva. Tu trabajo es que tenga un proyecto que arranca; el hueco pedagogico se queda como esta.

No resuelvas nada de esto:

- **Fase 1 — Modelado Inicial**: Diagrama de clases y código fuente que representa la jerarquía de productos.
- **Fase 2 — Implementación de Polimorfismo**: Código fuente que demuestra el uso de polimorfismo para calcular el precio final de los productos.
- **Fase 3 — Mejorando la Cohesión y el Acoplamiento**: Documento que describe las mejoras realizadas en la cohesión y el acoplamiento, junto con el código fuente actualizado.
- **Fase 4 — Aplicación de Encapsulamiento**: Código fuente que demuestra la aplicación de encapsulamiento en las clases de productos.

Distincion operativa:

- **Arreglar** (si): import faltante, tipo que no existe, dependencia sin declarar, error de sintaxis, archivo referenciado que no existe.
- **No tocar** (no): logica de negocio incompleta, validaciones ausentes, secretos hardcodeados, APIs deprecadas que funcionan, concurrencia insegura, patrones mejorables. Eso es lo que la persona tiene que encontrar.

## Superficie de practica (NO completes)

Estos archivos SON el ejercicio de la persona. No los implementes; deja stubs. No toques la logica que el reto pide completar.

- [ ] `src/app/services/product-repository.service.ts` — La pieza p3 (Reducción de acoplamiento mediante inyección de dependencias y puertos, fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).

## Mapa de fases

La **Fase 0** es clonar el repositorio, instalar dependencias y correr las pruebas de aceptacion: todas fallan porque la logica de cada pieza esta pendiente.

| Fase | Pieza (skill) | Archivo:simbolo | Criterios | Prueba | Comando |
|------|---------------|-----------------|-----------|--------|---------|
| f1 — Modelado Inicial | Definición de jerarquías de clases con herencia y abstracción | — | El modelo debe incluir al menos una clase abstracta que defina propiedades y comportamientos comunes para todos los productos.; Debe existir al menos una subclase concreta que implemente la clase abstracta con propiedades y comportamientos específicos.; El modelo debe ser probado con casos de aceptación que validen la correcta inicialización y comportamiento de las clases. | — | — |
| f2 — Implementación de Polimorfismo | Implementación de polimorfismo mediante sobrescritura de métodos | — | Debe existir un método polimórfico que permita calcular el precio final de cualquier tipo de producto.; El método debe ser invocado de manera uniforme sin conocer el tipo concreto del producto.; Deben existir casos de aceptación que validen el cálculo correcto del precio final para cada tipo de producto, incluyendo casos de error o borde. | — | — |
| f3 — Mejorando la Cohesión y el Acoplamiento | Reducción de acoplamiento mediante inyección de dependencias y puertos | `src/app/services/product-repository.service.ts:ProductRepository` | Debe existir una clase dedicada exclusivamente a la gestión de la persistencia de productos, separando esta responsabilidad de las clases de dominio.; La clase de persistencia debe interactuar con las clases de dominio a través de interfaces (puertos) para reducir el acoplamiento.; Deben existir casos de aceptación que validen que la clase de persistencia cumple su responsabilidad sin exponer detalles internos. | — | — |
| f4 — Aplicación de Encapsulamiento | Protección de datos mediante encapsulamiento y validación de reglas de negocio | — | Los atributos de las clases de dominio deben ser privados y accesibles solo a través de métodos públicos.; Deben existir métodos para modificar los atributos que validen las reglas de negocio antes de aplicar cambios.; Deben existir casos de aceptación que validen que los atributos no pueden ser modificados directamente y que las reglas de negocio se aplican correctamente. | — | — |

## Pruebas de aceptacion y ubicacion de la logica

Las pruebas de aceptacion (columna "Prueba" de la tabla) son de **solo lectura**: definen que significa "listo". No las edites, no las borres y no les agregues `skip`; lo que se resuelve es el codigo de cada pieza.

La logica de cada pieza va en su archivo; no la muevas a otro.

## Restricciones del pedido

| Restriccion | Donde se cumple | Estado |
|-------------|-----------------|--------|
| Profundizar en el entendimiento práctico las características fundamentales de la orientación a objetos y sus casos particulares de aplicación ante situaciones de modelado real del negocio | sin ubicar | Verificada |
| Profundizar en el entendimiento práctico las características fundamentales de la orientación a objetos y sus casos particulares de aplicación ante situaciones de modelado real del negocio | sin ubicar | Restriccion no verificada en sin ubicar |
| Profundizar en el entendimiento práctico las características fundamentales de la orientación a objetos y sus casos particulares de aplicación ante situaciones de modelado real del negocio | sin ubicar | Restriccion no verificada en sin ubicar |
| Profundizar en el entendimiento práctico las características fundamentales de la orientación a objetos y sus casos particulares de aplicación ante situaciones de modelado real del negocio | sin ubicar | Restriccion no verificada en sin ubicar |

## Lo que falta y tenes que completar

No se detectaron huecos: estan los archivos declarados, el boilerplate del stack y ninguna referencia quedo colgando. Igual corre el comando de verificacion — que los archivos existan no garantiza que compilen.

### Presentes (17)

- `package.json`
- `angular.json`
- `tsconfig.json`
- `tsconfig.app.json`
- `src/index.html`
- `src/styles.css`
- `src/main.ts`
- `src/app/app.config.ts`
- `src/app/models/product.model.ts`
- `src/app/models/physical-product.model.ts`
- `src/app/ports/product-storage.port.ts`
- `src/app/adapters/product-storage.adapter.ts`
- `src/app/services/product-repository.service.ts`
- `src/app/ionic.config.json`
- `src/app/capacitor.config.ts`
- `src/app/services/shipping-calculator.service.ts`
- `src/app/app.component.ts`

### Capas del patron declarado

Son las capas que la propuesta arquitectonica plantea, marcadas segun existan hoy en el repo. Orientan donde poner el codigo nuevo; no son una condicion para compilar.

- `src/app/models` (presente)
- `src/app/services` (presente)
- `src/app/pages` (ausente)
- `src/app/ports` (presente)

## Verificacion

```bash
npm install --no-audit --no-fund && npm run build
```

El comando tiene que pasar SIN implementar los archivos de la superficie de practica: solo andamiaje.

Ese comando pasando es la definicion de "terminado" para vos.

## Convenciones que tenes que respetar

- Un solo ecosistema: no declares librerias de otro lenguaje ni mezcles gestores de paquetes.
- Toda libreria que uses tiene que estar declarada en el manifiesto de dependencias.
- Todo import declarado tiene que usarse; todo tipo usado tiene que existir o venir de una dependencia declarada.
- El patron es **capas estándar (modelo-servicio-componente)**: los contratos (interfaces, puertos) los define la capa interna y los implementa la externa, nunca al revés.
- Los archivos que crees llevan implementacion real, no stubs: sin `TODO`, sin cuerpos vacios, sin `// getters y setters`.

## Contexto del candidato

Sirve para calibrar el nivel del codigo, no para resolver las fases.

- Perfil: Chapter Movil, Especialidad Desarrollador, Tecnología Ionic, Advanced L2
- Brecha que el reto ataca: Examina las principales características de la POO (herencia, cohesión, abstracción, polimorfismo, acoplamiento y encapsulamiento) y las aplicas para mejorar la calidad general del código. Profundizar en el entendimiento práctico las características fundamentales de la orientación a objetos y sus casos particulares de aplicación ante situaciones de modelado real del negocio

---

*Generado por Challenge Generator — Pragma. `README.md` tiene el enunciado completo del reto para la persona. `PROMPT_MEJORA.md` es la variante para pegar en un chat, si se prefiere ese flujo.*

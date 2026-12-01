# Práctica Expo + Maestro: calculadora de descuentos

App pequeña de React Native con Expo para aprender pruebas móviles end-to-end con Maestro. El starter trae un defecto intencional y un flujo Maestro listo para inspeccionar y ejecutar.

## Criterio de aceptación

Con un precio de **$250.00 MXN** y un descuento de **10%**, la app debe mostrar **$225.00 MXN**.

La primera ejecución está diseñada para fallar: el cálculo inicial resta `10` pesos al precio y muestra `$240.00`. La aserción de Maestro conserva el criterio de `$225.00`; el ejercicio es corregir la app, no cambiar el resultado esperado.

## Requisitos

- Node.js LTS y npm.
- **Maestro CLI 2.12 o posterior**, Java 17 o posterior y `JAVA_HOME` configurado.
- Un simulador iOS con Xcode en macOS, o un emulador Android con Android Studio y Android SDK.
- Para iOS local: Xcode y sus Command Line Tools. Para Android: `adb` disponible en el `PATH`.

Comprueba el entorno:

```sh
node --version
npm --version
java -version
maestro --version
```

### Instalar Maestro

En macOS con Homebrew:

```sh
brew tap mobile-dev-inc/tap
brew install mobile-dev-inc/tap/maestro
```

En Windows, Linux u otro método de macOS, sigue el instalador oficial de [Maestro CLI](https://docs.maestro.dev/maestro-cli/how-to-install-maestro-cli).

## Preparar y ejecutar

Clona el repositorio, instala dependencias y abre un emulador/simulador:

```sh
git clone https://github.com/iChema/practica-expo-maestro-descuentos.git
cd practica-expo-maestro-descuentos
npm ci
```

Construye e instala la app de desarrollo. Usa **una** plataforma:

```sh
npm run ios
# o
npm run android
```

Expo genera el proyecto nativo e instala la app con el identificador `com.ichema.practicaexpomaestro`. Deja activo el servidor Metro que abre Expo. En otra terminal, ejecuta el flujo:

```sh
maestro test .maestro/discount-calculator.yaml
```

La primera corrida debe fallar: Maestro busca `Total a pagar: $225.00 MXN` y la app muestra `$240.00`. El flujo termina con una captura si alcanza la aserción final.

## ¿Dónde se expresa el requisito?

En `.maestro/discount-calculator.yaml`:

```yaml
- assertVisible: 'Total a pagar: \$225\.00 MXN'
```

Los controles de la app tienen `testID` (`price-input`, `discount-input`, `calculate-button`). Maestro usa esos IDs para operar la interfaz nativa; la expectativa de `$225.00` viene del criterio de aceptación. El runner no inventa la regla.

## Resolver el defecto

1. Abre `App.tsx` y localiza `calculateDiscount()`.
2. La fórmula inicial resta el porcentaje como si fueran pesos. Cámbiala por el descuento porcentual sobre el precio.
3. Conserva la aserción en el flujo Maestro.
4. Con la app instalada y Metro activo, vuelve a ejecutar `maestro test .maestro/discount-calculator.yaml`.
5. Comprueba que Maestro marque el flujo como exitoso y que la app muestre `$225.00 MXN`.

La corrección esperada para el cálculo es:

```ts
const calculatedTotal = priceAmount - (priceAmount * discountPercent) / 100;
```

## Prompt para asistencia con IA

```text
Lee el criterio de aceptación y el flujo .maestro/discount-calculator.yaml.
La app debe mostrar $225.00 MXN al ingresar un precio de $250.00 y un
10% de descuento. Inspecciona App.tsx, conserva intacta la aserción
assertVisible y corrige solo el cálculo de la app. Indica cómo ejecutar
la app en un simulador, ejecuta el flujo Maestro si hay un dispositivo
conectado y reporta la salida real. No inventes resultados si no pudiste
construir o ejecutar la app.
```

## Qué comprueba el flujo

- Abre la app con estado limpio.
- Captura precio y porcentaje mediante IDs estables.
- Toca el título para cerrar el teclado, pulsa el botón y compara el texto visible con la expectativa.
- Guarda una captura al final del flujo exitoso.

Es una prueba end-to-end de interfaz móvil. No usa Laravel, backend, base de datos, Expo Go ni servicios externos.

## Referencias oficiales

- [Crear un proyecto Expo](https://docs.expo.dev/get-started/create-a-project/)
- [Compilar y ejecutar Expo localmente](https://docs.expo.dev/build-reference/local-builds/)
- [Instalar Maestro CLI](https://docs.maestro.dev/maestro-cli/how-to-install-maestro-cli)
- [Maestro en React Native y Expo](https://docs.maestro.dev/get-started/supported-platform/react-native)
- [Selectores de Maestro](https://docs.maestro.dev/reference/selectors/core-selectors)

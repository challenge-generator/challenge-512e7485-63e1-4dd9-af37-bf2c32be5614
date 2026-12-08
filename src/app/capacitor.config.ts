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
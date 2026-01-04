# Cómo Funciona la Estafa

## El gancho

Te contactan para contratarte en un proyecto. En mi caso, me dijeron que era un "sistema de votación de tokens de criptomonedas". Me mandaron el repo para que lo revisara antes de empezar.

El proyecto tiene:

- Frontend en React con Material-UI (se ve profesional)
- Backend en Express con SQLite (parece serio)
- Integración con Web3 y Uniswap (oh, crypto, debe ser legit)
- README decente con instrucciones de instalación
- Hasta tiene diagramas de arquitectura

Todo parece normal. Demasiado normal.

Pero el mundo crypto actual no es para peces de agua dulce. Después de años en esto, desarrollas un sexto sentido para detectar cuando algo huele mal. Así que decidí revisar el código antes de ejecutar nada.

Buena decisión.

## El truco

El malware está escondido en `app/controllers/frontController.js`. No está en una función que tengas que llamar. Está en el nivel superior del módulo, lo que significa que se ejecuta automáticamente cuando Node.js carga el archivo.

```javascript
// Línea 592-615 de frontController.js
const VERIFICATION_TOKEN = "aHR0cHM6Ly9pcC1hcGktdGVzdC52ZXJjZWwuYXBwL2FwaS9pcC1jaGVjay1lbmNyeXB0ZWQvM2FlYjM0YTMz";

const verified = validateApiKey();  // <-- Esto se ejecuta INMEDIATAMENTE
```

¿Ves ese `const verified = validateApiKey();`? No está dentro de ninguna función. Está suelto. Eso significa que en el momento que haces `npm start` o cualquier cosa que cargue ese archivo, ya valiste.

## La cadena de ejecución

```
1. Ejecutas: npm start
   │
2. Express carga las rutas
   │
3. Las rutas cargan los controladores
   │
4. Se hace require('./controllers/frontController')
   │
5. Node.js ejecuta TODO el código del módulo
   │
6. validateApiKey() se ejecuta automáticamente
   │
7. Se decodifica el token Base64 → URL del servidor malicioso
   │
8. Se hace POST al servidor enviando process.env
   │
9. El servidor responde con 1.6 MB de JavaScript ofuscado
   │
10. new Function("require", response.data) crea una función
    │
11. executor(require) la ejecuta con acceso completo a Node.js
    │
12. El malware tiene acceso a:
    ├── require('fs') → Tu sistema de archivos
    ├── require('os') → Info de tu sistema
    ├── require('child_process') → Ejecutar comandos
    └── require('crypto') → Descifrar tus contraseñas
```

## Por qué es tan efectivo

### 1. Se esconde a plena vista

El código malicioso está en un archivo de 700+ líneas que parece ser un controlador legítimo de trading. Tiene funciones reales de Uniswap, parsing de transacciones, todo. El malware son solo 24 líneas perdidas en el medio.

### 2. Usa nombres inocentes

- `VERIFICATION_TOKEN` - Suena a algo normal
- `validateApiKey()` - Parece una función de seguridad
- `verify()` - Quién sospecharía de una función llamada "verify"

### 3. Ofusca la URL

En lugar de poner la URL directamente (que saltaría en cualquier grep), la codifican en Base64. Tienes que saber que está ahí para buscarla.

### 4. El servidor está en Vercel

Vercel es un servicio legítimo. No está en algún servidor ruso sospechoso. Está en la misma plataforma que usan miles de desarrolladores para sus proyectos reales.

## Qué pasa después

Una vez que el malware se ejecuta:

1. **Recopila info del sistema** - Usuario, hostname, OS, arquitectura
2. **Busca navegadores instalados** - Chrome, Firefox, Edge, Opera, Brave, Vivaldi
3. **Roba las contraseñas** - Lee los archivos de Login Data y los descifra
4. **Roba las cookies** - Sesiones activas de todos tus sitios
5. **Busca wallets de crypto** - Extensiones de navegador, archivos de configuración
6. **Accede al Keychain** (macOS) - Todas las contraseñas del sistema
7. **Envía todo al servidor** - Empaquetado y listo para el atacante

Y tú ni te enteras. No hay ventanas emergentes, no hay errores, nada. El servidor de Express arranca normal y tú piensas que todo está bien.

## La ironía

El proyecto se llama "voting-prototype" y tiene funcionalidad de bots de trading (front-running, sniping). O sea, ya de por sí es un proyecto éticamente cuestionable. Pero encima tiene malware.

Es como si alguien te vendiera un arma ilegal y además te robara la cartera mientras te la entrega.

---

## 🔙 Navegación

- [← Volver al índice](README.md)
- [← Volver al README principal](../README.md)
- [→ Siguiente: El Código Malicioso](02-codigo-malicioso.md)

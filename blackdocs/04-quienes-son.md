# Quiénes Están Involucrados

## Disclaimer

Voy a presentar los hechos que encontré. No tengo acceso a información privada de estas cuentas, solo a lo que es público. Algunas personas podrían ser víctimas (les robaron código, les hackearon la cuenta, las engañaron) o podrían ser los atacantes. Presento lo que sé, ustedes saquen sus conclusiones.

---

## La reclutadora

### Raysa Abreu

**LinkedIn:** `linkedin.com/in/raysaabreu/`

Esta es la persona que me contactó para el proyecto. Los hechos:

- Me contactó ofreciendo trabajo en un proyecto de crypto
- Me envió el repositorio para que lo revisara
- El repositorio contiene malware

**¿Está involucrada?** No lo sé. Podría ser:
1. Una reclutadora legítima que fue engañada por los atacantes
2. Alguien cuya cuenta de LinkedIn fue comprometida
3. Parte de la operación de distribución del malware
4. Una intermediaria inocente que no revisó el código

**Mi posición:** No tengo evidencia de que sea la autora del malware. Podría ser otra víctima. Si eres Raysa y fuiste engañada, te recomiendo:
1. Revisar si tu cuenta fue comprometida
2. Verificar quién te dio este proyecto para distribuir
3. Alertar a otras personas a las que contactaste
4. Reportar el incidente

---

## El repositorio malicioso

### wilsonwen-2145

**Repositorio:** `github.com/wilsonwen-2145/voting-prototype`

Este es el repositorio que contiene el malware. Los hechos:

- El repo existe (o existía al momento de mi análisis)
- Contiene el código malicioso documentado en este análisis
- El código de "verificación" apunta a un servidor en Vercel
- El servidor responde con código de infostealer

**¿Es el atacante o una cuenta robada?** No lo sé. Podría ser:
1. El atacante real usando una cuenta falsa
2. Una cuenta legítima que fue comprometida
3. Una cuenta creada específicamente para distribuir malware

---

## Cuenta relacionada

### zhongeric

**GitHub:** `github.com/zhongeric`

Esta cuenta aparece relacionada con el proyecto. Los hechos:

- Hay conexión con el repositorio (commits, forks, o referencias)
- No tengo evidencia directa de que sea el autor del malware
- Podría ser una víctima cuyo código fue robado y modificado
- Podría ser un colaborador inocente
- Podría estar involucrado

**Mi posición:** No tengo suficiente información para acusar a nadie. Si eres zhongeric y eres víctima de esto, te recomiendo:
1. Revisar si tu cuenta fue comprometida
2. Verificar si tu código fue robado
3. Reportar el repositorio malicioso
4. Contactarme si quieres aclarar la situación

---

## El servidor C&C

### ip-api-test.vercel.app

**URL completa:** `https://ip-api-test.vercel.app/api/ip-check-encrypted/3aeb34a33`

Los hechos:
- Está hospedado en Vercel (servicio legítimo)
- Responde a peticiones POST con código JavaScript ofuscado
- El código que devuelve es un infostealer
- Al momento de mi análisis, el servidor estaba activo

**Sobre Vercel:**
- Vercel es un servicio legítimo de hosting
- Los atacantes lo usan porque es gratis y fácil de configurar
- Vercel tiene políticas contra el uso malicioso
- Se puede reportar el endpoint

---

## Cómo reportar

### A GitHub

1. Ve al repositorio `github.com/wilsonwen-2145/voting-prototype`
2. Click en "..." (menú) > "Report repository"
3. Selecciona "Malware" como razón
4. Incluye enlace a este análisis si quieres

### A Vercel

1. Ve a vercel.com/abuse
2. Reporta el dominio `ip-api-test.vercel.app`
3. Explica que está sirviendo malware
4. Incluye la URL completa del endpoint

### A la comunidad

- Comparte este análisis
- Alerta en foros de desarrollo
- Publica en redes sociales
- Avisa a comunidades de crypto (son el objetivo principal)

---

## Patrones de estafa comunes

Este tipo de estafa sigue un patrón conocido:

1. **El gancho:** Un proyecto que parece útil (trading bots, herramientas de crypto)
2. **La distribución:** GitHub, npm, o contacto directo
3. **El disfraz:** Código legítimo mezclado con malware
4. **La ejecución:** Se activa al instalar/ejecutar
5. **El robo:** Credenciales, wallets, cookies
6. **La exfiltración:** Envío a servidor controlado por el atacante

Si ves un proyecto que:
- Promete ganancias fáciles en crypto
- Tiene bots de trading "gratis"
- Te contactan directamente para que lo pruebes
- Tiene código ofuscado sin razón aparente

...probablemente es una estafa.

---

## Timeline de mi investigación

1. **Me contactan para un proyecto** - Raysa Abreu me ofrece trabajo en un "proyecto de votación de tokens"
2. **Me envían el repositorio** - Para que lo revise antes de empezar
3. **Primera revisión** - Parece legítimo, tiene frontend y backend profesional
4. **Algo huele mal** - El mundo crypto no es para peces de agua dulce, decido revisar a fondo
5. **Encuentro el código sospechoso** - `new Function("require", response.data)`
6. **Decodifico el token** - Descubro la URL del servidor C&C
7. **Analizo settingController.js** - Veo que envía `process.env`
8. **Hago petición al servidor** - Recibo 1.6 MB de código ofuscado
9. **Desofusco el código** - Confirmo que es un infostealer
10. **Documento todo** - Este repositorio

---

## Conclusión

Hay un repositorio en GitHub distribuyendo malware. El malware roba contraseñas, cookies y wallets. El servidor que recibe los datos robados está en Vercel.

Me contactaron para trabajar en este proyecto. No sé si la reclutadora está involucrada o si también fue engañada. No sé quién está detrás del código malicioso - podría ser wilsonwen-2145, podría ser alguien más usando cuentas robadas.

Lo que sí sé es que el código es malicioso y hay que reportarlo.

Si tienes información adicional sobre quién está detrás de esto, puedes:
1. Reportar a las autoridades correspondientes
2. Compartir en comunidades de seguridad
3. Ayudar a identificar a las víctimas

Pero por favor, no hagas justicia por mano propia. Reporta y deja que las plataformas y autoridades actúen.

---

## 👤 Contacto

**Juan Carlos Rodriguez**
- LinkedIn: [linkedin.com/in/juan-carlos-rodriguez-d](https://www.linkedin.com/in/juan-carlos-rodriguez-d/)

Si tienes información adicional sobre esta estafa, encuentras código similar, o eres víctima de esto, puedes contactarme.

---

## 🔙 Navegación

- [← Anterior: Proceso de Desofuscación](03-desofuscacion.md)
- [← Volver al índice](README.md)
- [← Volver al README principal](../README.md)

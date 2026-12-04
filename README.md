# Newsletter sign-up with success message

[English version](./README-en.md)

Solución del reto [Newsletter sign-up form with success message de Frontend Mentor](https://www.frontendmentor.io/challenges/newsletter-signup-form-with-success-message-3FC1AZbNrv), desarrollada con HTML, CSS y JavaScript.

El formulario valida un correo, muestra un agradecimiento con la dirección introducida y permite volver a empezar. **Es una simulación de interfaz: no registra suscripciones ni envía correos**, aunque el texto de la referencia mencione un mensaje de confirmación.

## Enlaces

- [Sitio publicado](https://jesusaid.github.io/Newsletter-sign-up-with-success-message/)
- [Repositorio](https://github.com/JesuSaid/Newsletter-sign-up-with-success-message)
- [Guía de estilos del reto](./style-guide.md)
- [Penpot · Referencias](https://design.penpot.app/?screen=workspace&team-id=2f1be954-9d1b-812a-8008-e7176a4d30b3&file-id=e7ca6b81-c0d3-8029-8009-05ea125f0959&page-id=e7ca6b81-c0d3-8029-8009-05ea125f095a)
- [Penpot · Guía de estilos](https://design.penpot.app/?screen=workspace&team-id=2f1be954-9d1b-812a-8008-e7176a4d30b3&file-id=e7ca6b81-c0d3-8029-8009-05ea125f0959&page-id=aa5d57a0-c754-804d-8009-05ee9b528fbc)

## Tecnologías utilizadas

- HTML semántico y controles de formulario nativos.
- CSS con propiedades personalizadas, BEM, Flexbox y propiedades lógicas.
- Diseño mobile-first con media queries y medidas en `rem`.
- Imágenes responsive mediante `picture` y recursos SVG.
- Fuentes locales Roboto 400/700 mediante `@font-face`.
- JavaScript sin frameworks: DOM, eventos y validación con `ValidityState`.
- Atributos ARIA y gestión del foco para comunicar estados y cambios de vista.

## Funcionalidades

- Envío mediante el botón o Enter, sin recargar la página.
- Mensajes diferentes para campo vacío y formato de correo inválido.
- Actualización del error mientras se escribe, después del primer intento de envío.
- Confirmación únicamente tras enviar un correo válido, con la dirección insertada como texto.
- Botón «Dismiss message» que reinicia el formulario y permite repetir el flujo.
- Ilustraciones y distribución adaptadas a móvil, tablet y escritorio.
- Estados de hover, foco y error, con gestión del foco entre las dos vistas.

## Capturas

Las nueve capturas muestran la implementación en registro, error y agradecimiento. Pulsa una imagen para verla a su tamaño original.

| Dispositivo | Registro | Error | Agradecimiento |
| --- | --- | --- | --- |
| Escritorio | [![Formulario en escritorio](./assets/images/Desktop.png)](./assets/images/Desktop.png) | [![Error de correo en escritorio](./assets/images/Desktop-error.png)](./assets/images/Desktop-error.png) | [![Agradecimiento en escritorio](./assets/images/Desktop-gratitude.png)](./assets/images/Desktop-gratitude.png) |
| Tablet | [![Formulario en tablet](./assets/images/Tablet.png)](./assets/images/Tablet.png) | [![Error de correo en tablet](./assets/images/Tablet-error.png)](./assets/images/Tablet-error.png) | [![Agradecimiento en tablet](./assets/images/Tablet-gratitude.png)](./assets/images/Tablet-gratitude.png) |
| Móvil | [![Formulario en móvil](./assets/images/Mobile.png)](./assets/images/Mobile.png) | [![Error de correo en móvil](./assets/images/Mobile-error.png)](./assets/images/Mobile-error.png) | [![Agradecimiento en móvil](./assets/images/Mobile-gratitude.png)](./assets/images/Mobile-gratitude.png) |

## Ejecutar localmente

Clona el repositorio y abre `index.html` en un navegador moderno. También puedes usar un servidor estático local. No hay paquetes que instalar ni proceso de compilación. JavaScript debe estar habilitado para validar y cambiar de vista.

| Archivo | Responsabilidad |
| --- | --- |
| `index.html` | Estructura, formulario, imágenes responsive y confirmación |
| `fonts.css` | Carga local de Roboto 400 y 700 |
| `styles.css` | Tokens, componentes, estados y media queries |
| `script.js` | Validación, cambio de vistas, reinicio y foco |
| `assets/fonts/` | Fuentes y licencia |
| `assets/images/` | Ilustraciones SVG, iconos, favicon y capturas |

## Proceso e implementación

El desarrollo se organizó en hitos y commits en inglés: estructura semántica y BEM, fuentes y estilos base, registro móvil, apariencia de error, confirmación móvil, tablet, escritorio, coherencia de unidades, validación, corrección mientras se escribe y flujo de agradecimiento y regreso.

### HTML y accesibilidad

Se utilizó un formulario nativo dentro de `main`, una lista para los beneficios y una etiqueta asociada al campo mediante `for` e `id`. El input incluye `type="email"`, `required`, `name` y `autocomplete="email"`.

El mensaje tiene un identificador único y el campo lo referencia con `aria-describedby`. `aria-invalid` cambia junto al estado visual. La vista inactiva usa `hidden`; los selectores `:not([hidden])` evitan que `display: flex` haga reaparecer contenido oculto. Las imágenes decorativas llevan `alt=""` y los botones conservan sus funciones nativas.

El título de agradecimiento recibe foco mediante `focus()` y `tabindex="-1"`. Al cerrar, el foco vuelve al input. El contorno nativo se conserva y los estilos contemplan `:focus-visible`.

### CSS y diseño responsive

Se aplicaron BEM, `box-sizing: border-box`, Flexbox y propiedades lógicas para márgenes y padding. Los colores se centralizan por función en `:root`. Roboto se carga localmente en pesos 400/700 con `font-display: swap`; campos y botones heredan la tipografía.

| Vista | Distribución |
| --- | --- |
| Base móvil | Ilustración superior a todo el ancho y contenido con `1.5rem` de padding lateral |
| Desde `40rem` | Tarjeta vertical centrada, con ancho máximo de `38rem` e ilustración tablet |
| Desde `64rem` | Registro en dos columnas mediante `row-reverse`, contenido a la izquierda e ilustración a la derecha; tarjeta de hasta `58rem` |
| Agradecimiento desde `40rem` | Tarjeta de hasta `31.5rem`, con padding lateral de `4rem`, superior de `3rem` e inferior de `4rem` |

`picture` selecciona primero la imagen de escritorio, después la de tablet y finalmente la móvil del `img`. Sus condiciones coinciden con las media queries. El tamaño de la imagen se controla con CSS, conservando su proporción.

Las medidas y breakpoints usan `rem`; se mantienen porcentajes y unidades de viewport para proporciones y altura mínima, y un interlineado sin unidad donde es proporcional. El selector `main:has(.gratitude:not([hidden]))` ajusta la tarjeta exterior según la vista activa, sin alterar las medidas del registro.

La paleta base procede de `style-guide.md`. Para el hover se adoptó un degradado horizontal `#FF527B` → `#FF6A3A` como aproximación visual; esos tonos no estaban incluidos en la paleta básica. El fondo del campo inválido usa el acento HSL con 15 % de opacidad, sin volver transparentes el texto o el borde.

### JavaScript y validación

El script se carga con `defer`. El listener de `submit` cancela la navegación con `preventDefault()`. `novalidate` permite gestionar los mensajes propios, mientras `input.validity.valueMissing` y `input.validity.typeMismatch` consultan las restricciones del campo.

`validateEmail()` comparte la decisión entre envío y edición, actualiza la presentación mediante funciones pequeñas y devuelve `true` o `false`. La variable `sendEmail` registra si se intentó enviar; no significa que se haya enviado un correo real.

| Momento | Resultado |
| --- | --- |
| Escritura antes del primer envío | No se muestran errores anticipados |
| Envío vacío | «Email address is required» y estado inválido |
| Formato incorrecto | «Valid email required» y estado inválido |
| Corrección tras intentar enviar | Se actualiza o retira el error mientras se escribe |
| Envío válido | Se inserta el correo con `textContent`, cambia la vista y se enfoca el título |
| Cierre del agradecimiento | `form.reset()`, limpieza del error, reinicio de la variable y foco en el input |

La validación comprueba el formato que admite `type="email"`; no verifica que la dirección exista ni que pueda recibir mensajes.

## Aprendizajes

- Distinguir una colección de elementos de una referencia individual al usar los selectores del DOM.
- Diferenciar `click` de `submit` y cancelar el envío en el evento adecuado.
- Usar `getAttribute()` para leer y `setAttribute()` para modificar; establecer el error explícitamente, sin alternarlo en cada envío.
- Elegir `let` para un estado que cambia y devolver booleanos para coordinar funciones.
- Separar la validación de la navegación: corregir el correo debe limpiar el error, pero solo enviarlo debe mostrar el agradecimiento.
- Entender que `tabindex` permite recibir foco y `focus()` lo mueve realmente.
- Reconocer que `height: auto` no cancela `min-height` y que una altura mínima puede prevalecer sobre un máximo.
- Controlar el padding en un solo nivel y limitar `:has()` al contenedor deseado.
- Comparar las proporciones con la referencia, además de comprobar que no haya recortes; mantener las unidades coherentes ayudó a revisar medidas.
- Reutilizar la cascada y las funciones sin copiar reglas o lógica innecesarias, y cerrar cada avance con un commit revisable.

## Pruebas realizadas

El autor completó la revisión manual final el **3 de diciembre de 2026** y reportó un funcionamiento correcto, sin anomalías en los ciclos repetidos.

| Área | Comprobación reportada |
| --- | --- |
| Flujo | Vacío, inválido, corrección, envío válido, regreso y segundo correo diferente |
| Teclado | Tab, Shift+Tab, Enter y foco al confirmar y al volver |
| Responsive | Registro, error y agradecimiento a 320, 375, 768, 1024 y 1440px; revisión alrededor de los breakpoints |
| Zoom | Contenido y controles revisados al 200 % y 400 % |
| Recursos y consola | Fuentes e imágenes cargan; no se reportaron errores de consola |

Las pruebas del flujo fueron manuales; el proyecto no incorpora una suite automatizada. Durante las revisiones también se utilizó `git diff --check` para detectar espacios sobrantes.

## Próximos aprendizajes

Seguir practicando pruebas automatizadas del DOM, comprobaciones con lectores de pantalla y medición del contraste de todos los estados. Profundizar en la validación de formularios y en una futura integración con servidor como proyecto separado.

## Recursos de consulta

- [MDN · picture](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/picture): selección de variantes de imagen.
- [MDN · ValidityState](https://developer.mozilla.org/en-US/docs/Web/API/ValidityState): estados nativos de validez.
- [MDN · Evento submit](https://developer.mozilla.org/en-US/docs/Web/API/HTMLFormElement/submit_event): manejo del envío.
- [MDN · :has()](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:has): selección del contenedor según sus descendientes.

## Colaboración con IA y autoría

Desarrollado por [JesuSaid](https://github.com/JesuSaid). Frontend Mentor proporcionó el reto y sus recursos visuales; las páginas de Penpot ayudaron a contrastar la composición.

ChatGPT/Codex se utilizó como apoyo para planificar hitos, revisar los avances, explicar errores de HTML/CSS/JavaScript, proponer commits y redactar la documentación. La implementación se trabajó progresivamente por el autor, con revisiones guiadas; Codex también realizó la conversión solicitada a `rem` y preparó los README y su commit final. Las comprobaciones manuales del flujo y las capturas fueron realizadas por el autor.

# Introducción a Claude Code

## Paso 0: Requisitos

- Claude Code configurado.
- Node.js actualizado.

## Paso 1: Configuración de Claude.md

Descargar el repositorio y hacer correr `/init` en claude para conseguir el CLAUDE.md inicial.

## Paso 2: Instalar dependencias y .next

Instalar dependencias con npm install. Podemos hacer `npm run dev` para que automáticamente se genere .next/ y para ver que es un proyecto vació de next.js.

## Paso 3: Empezamos con los primeros pasos

Inicializamos claude y le pedimos que crea una carpeta componentes en el raiz del proyecto. Para ello vemos que quiere usar bash mkdir, el cual no tiene permiso y nos lo pedirá. ESC para cortar proceso

Activamos el modo _accept edits on_ y se lo volvemos a pedir. La carpeta aparece sin pedirnos permiso. Quitamos el modo auto edit on.

Borramos y le pedimos lo siguiente: "Create me a .claude/settings.json file where you give yourself permission to run the bash command mkdir". Podemos ver como nos pide permiso de creación de fichero y de escriptura.

## Paso 4: Nuestra primera feature

Le pedimos a claude que corra el prompt1.md utilizando `@prompt1.md`. Veremos que nos diseña el componente React descrito en el prompt, aceptamos los cambios.

## Paso 5: Mejoramos la app

Le pedimos que corra el prompt2.md en modo plan. Nos mostrará una serie de cambios necesarios para la mejora. 

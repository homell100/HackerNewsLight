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

## Paso 6:

Añadimos trazabilidad y automatización con GitHub. Para ello primero necesitamos eta autenticados con github. `gh auth status` para comprobar nuestra cuenta. Hacemos `gh auth login` y escogemos la forma de autentificarnos.

Tenemos una nueva funcionalidad en prompt4.md que describe un sistema de login. La descripción es un poco pobre, como la mejorarías?

Una vez hayamos modificado el prompt4.md podemos crear automaticamente un issue en github usando el siguiente comando `/create_github_issue @prompt4.md` (Que es custom, al estar definido en .claude/commands/create_github_issue.md).

Hasta ahora hemos hecho los cambios pero ha habido nula verificación que los cambios son correctos más que la comprobación manual. Vamos a mejorar eso, pidiendole a Claud que modifique el issue con la siguiente petición:
`Quiero añadir un test con Playwright sobre este issue donde vaya a /login, entre con unas credenciales por defecto y compruebe que hemos vuelto a /posts y que estamos logeados. Muestrame el plan antes de hacer ningún cambio.` 

Una vez nos guste el plan le podemos decir como opción custom que modifique el issue 1 para añadir todos estos pasos como una sección mas llamada testing.

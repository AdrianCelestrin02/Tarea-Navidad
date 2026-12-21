# 🎄 Árbol de Navidad Pixel Art (React)

Aplicación hecha con **React** que muestra un árbol de Navidad formado por cuadraditos (estilo pixel art). Al pulsar el botón **MAGIA** se encienden las luces del árbol, que cambian de color y parpadean. Al pulsarlo otra vez, se apagan.

Repositorio: <https://github.com/AdrianCelestrin02/Tarea-Navidad>

---

## Cómo funciona

| Componente | Qué hace |
|---|---|
| `App` | Guarda el estado `encendido` (true/false) y junta todos los componentes. |
| `Copa` | Dibuja las hojas del árbol: filas de 1, 2, 3... cuadrados, con luces dentro. |
| `Tronco` | Dibuja el tronco: 4 filas de 2 cuadrados. |
| `Maceta` | Dibuja la maceta: 2 filas de 4 cuadrados negros. |
| `Cuadrado` | Cuadradito base con borde y esquinas redondeadas. Lo usan Copa, Tronco y Maceta. |
| `Boton` | Botón **MAGIA** que enciende y apaga las luces. |

---

## Requisitos

Solo necesitas dos programas instalados:

1. **Node.js** (versión 18 o superior, se recomienda la LTS). Incluye `npm`.
2. **Git** (opcional: se puede descargar el proyecto en ZIP).

### Comprobar si ya los tienes

Abre una terminal y escribe:

```bash
node -v
npm -v
git --version
```

Si cada comando muestra un número de versión, ya lo tienes. Si da error o dice que no se reconoce el comando, sigue el apartado de instalación.

### Instalar Node.js y Git

**Windows**

1. Descarga Node.js (LTS) desde <https://nodejs.org> y ejecuta el instalador (siguiente, siguiente...).
2. Descarga Git desde <https://git-scm.com/downloads> e instálalo.
3. Cierra y vuelve a abrir la terminal (PowerShell o CMD).

**macOS**

1. Descarga Node.js (LTS) desde <https://nodejs.org> e instálalo, o con Homebrew: `brew install node`.
2. Git: escribe `git --version` en la terminal. Si no lo tienes, macOS te ofrecerá instalarlo.

**Linux (Ubuntu / Debian)**

```bash
sudo apt update
sudo apt install -y git nodejs npm
```

> Si la versión de Node que instala `apt` es antigua (menor que 18), instala la LTS desde <https://nodejs.org> o con `nvm`.

---

## Pasos para ejecutar el proyecto

### 1. Descargar el proyecto

**Opción A: con Git**

```bash
git clone https://github.com/AdrianCelestrin02/Tarea-Navidad.git
cd Tarea-Navidad
```

**Opción B: sin Git**

1. Entra en <https://github.com/AdrianCelestrin02/Tarea-Navidad>.
2. Pulsa el botón verde **Code** y luego **Download ZIP**.
3. Descomprime el ZIP y abre una terminal dentro de la carpeta del proyecto (la que contiene el archivo `package.json`).

### 2. Instalar las dependencias

```bash
npm install
```

Esto descarga las librerías necesarias y crea la carpeta `node_modules`. Tarda uno o dos minutos la primera vez.

### 3. Arrancar la aplicación

```bash
npm run dev
```

En la terminal aparecerá algo parecido a:

```
  VITE v5.x  ready in 300 ms

  ➜  Local:   http://localhost:5173/
```

### 4. Abrirla en el navegador

Abre la dirección que te muestra la terminal (normalmente <http://localhost:5173>) y pulsa el botón **MAGIA**.

### 5. Parar la aplicación

En la terminal, pulsa `Ctrl + C`.

---

## Otros comandos útiles

| Comando | Para qué sirve |
|---|---|
| `npm run build` | Genera la versión final del proyecto en la carpeta `dist`. |
| `npm run preview` | Prueba en local la versión generada con `build`. |

---

## Problemas frecuentes

| Problema | Solución |
|---|---|
| `node` o `npm` no se reconoce como comando | Instala Node.js y reinicia la terminal. |
| `npm install` da error de permisos (Linux/macOS) | No uses `sudo`; ejecuta el comando dentro de una carpeta de tu usuario. |
| `Could not read package.json` | Estás en la carpeta equivocada. Entra en la carpeta que contiene `package.json`. |
| El puerto 5173 está ocupado | Vite usará otro puerto automáticamente; abre la dirección que indique la terminal. |
| La página sale en blanco | Abre la consola del navegador (F12) para ver el error y comprueba que `npm install` terminó bien. |
| El comando `npm run dev` no existe | Mira la sección `scripts` de `package.json`; si el proyecto usa otro nombre, ejecuta `npm start`. |

---

## Estructura del proyecto

```
Tarea-Navidad/
├── src/
│   ├── App.jsx        # Estado y composición de componentes
│   ├── App.css        # Estilos
│   ├── Copa.jsx       # Hojas del árbol y luces
│   ├── Tronco.jsx     # Tronco
│   ├── Maceta.jsx     # Maceta
│   ├── Cuadrado.jsx   # Cuadradito base
│   └── Boton.jsx      # Botón MAGIA
├── package.json
└── README.md
```

---

## Personalizar el árbol

- **Más filas en la copa:** en `App.jsx`, cambia `<Copa filas={6} ... />` por otro número.
- **Más o menos luces:** en `Copa.jsx`, cambia el `3` de `% 3`. Un número menor da más luces.
- **Cuadrados más grandes:** en `App.css`, cambia `36px` en la regla `.cuadrado`.

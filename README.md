# Fumiko Assistant Client

Frontend de asistente virtual con chat en tiempo real, autenticación y comandos de voz.

## Tecnologías

- **Backend:** Node.js + Express
- **Real-time:** Socket.io
- **Base de datos:** MongoDB + Mongoose
- **Autenticación:** Passport.js (local strategy)
- **Vistas:** EJS + ejs-mate
- **Estilos:** SCSS/SASS
- **ES6+:** Babel

## Funcionalidades

- 🔐 Registro e inicio de sesión de usuarios
- 💬 Chat en tiempo real con WebSockets
- 🌤️ Consulta del clima por ubicación
- 📰 Noticias mediante web scraping
- 😄 Generador de chistes aleatorios
- 🔊 Text-to-Speech con Google TTS
- 🎨 Avatar SVG generado dinámicamente

## Instalación

```bash
# Clonar el repositorio
git clone https://github.com/Gui-Tora/fumiko-assistant-client.git

# Instalar dependencias
npm install

# Configurar variables de entorno
cp .env.example .env
# Editar .env con tus valores

# Ejecutar en desarrollo
npm run dev
```

## Variables de Entorno

Crea un archivo `.env` basándote en `.env.example`:

```env
SESSION_SECRET=tu_secreto_de_sesion
MONGODB_URI=mongodb://localhost:27017/node-login
PORT=1000
API_EMAIL=tu_email
API_PASSWORD=tu_password
API_URL=http://localhost:300/api/auth/signin
```

## Estructura del Proyecto

```
src/
├── app.js              # Configuración de Express
├── index.js            # Punto de entrada
├── dataBase.js         # Conexión a MongoDB
├── middlewares.js      # Middleware de autenticación
├── libs/
│   ├── InitServer.js   # Inicialización
│   ├── textToPath.js   # Generador de SVG
│   └── Tss.js          # Text-to-Speech
├── model/
│   └── user.model.js   # Modelo de usuario
├── passport/
│   └── passport.js     # Estrategias de autenticación
├── public/
│   ├── javascripts/    # Scripts del cliente
│   └── styles/         # SCSS/CSS
├── router/
│   └── init.route.js   # Rutas principales
├── sockets/
│   ├── conection.js    # Conexión WebSocket
│   ├── data.js         # Handler de comandos
│   └── logIn.js        # Socket de login
└── views/
    ├── index.ejs       # Página principal
    ├── login.ejs       # Inicio de sesión
    ├── register.ejs    # Registro
    ├── fumiko.ejs      # Chat del asistente
    └── layouts/        # Componentes compartidos
```

## Comandos del Asistente

| Palabra clave | Acción |
|---------------|--------|
| `clima` | Muestra el clima de tu ubicación |
| `noticias` | Muestra noticias recientes |
| `chiste` | Cuenta un chiste aleatorio |

## Backend API

Este cliente se conecta con [rest-Api-Fumi](https://github.com/Gui-Tora/rest-Api-Fumi) para obtener datos.

## Scripts

```bash
npm run dev   # Desarrollo con hot reload (nodemon + babel)
```

## Licencia

ISC

# Configuración de Google OAuth para MoniFly Frontend

## Pasos para configurar Google OAuth:

### 1. **Crear un proyecto en Google Cloud Console**
- Ve a [Google Cloud Console](https://console.cloud.google.com/)
- Crea un nuevo proyecto o selecciona uno existente
- Anota el Project ID

### 2. **Habilitar APIs necesarias**
- Ve a "APIs y servicios" > "Biblioteca"
- Busca y habilita "Google+ API" o "Google Identity API"

### 3. **Crear credenciales OAuth 2.0**
- Ve a "APIs y servicios" > "Credenciales"
- Haz clic en "Crear credenciales" > "ID de cliente de OAuth 2.0"
- Tipo de aplicación: "Aplicación web"
- Nombre: "MoniFly Frontend"

### 4. **Configurar orígenes autorizados**
Agrega estas URLs en "Orígenes de JavaScript autorizados":
```
http://localhost:3000
http://localhost:3001
http://localhost:3002
http://localhost:3003
http://localhost:3004
```

### 5. **Configurar URIs de redirección autorizados**
Agrega estas URLs (si usas redirección):
```
http://localhost:3000/auth/callback
http://localhost:3001/auth/callback
```

### 6. **Actualizar archivo .env**
Copia tu CLIENT_ID y actualiza el archivo `.env`:
```env
REACT_APP_GOOGLE_CLIENT_ID=tu_client_id_real.apps.googleusercontent.com
REACT_APP_API_URL=http://127.0.0.1:8000/api
```

### 7. **Reiniciar el servidor**
```bash
npm start
```

## Flujo de autenticación implementado:

1. **Usuario hace clic en "Continuar con Google"**
2. **Se abre popup de Google OAuth**
3. **Usuario autoriza la aplicación**
4. **Frontend obtiene access_token de Google**
5. **Frontend obtiene información del usuario de Google**
6. **Frontend envía datos al backend Django**
7. **Backend valida y crea/obtiene usuario**
8. **Backend devuelve JWT tokens**
9. **Frontend almacena tokens y navega según corresponda**

## Archivos modificados:
- `src/App.js` - GoogleOAuthProvider configurado
- `src/components/LoginPage.js` - useGoogleLogin implementado
- `.env` - Variables de entorno configuradas

## Componentes disponibles:
- ✅ LoginPage - Login tradicional + Google OAuth
- ✅ SignupPage - Registro de nuevos usuarios
- ✅ LoadingScreen - Pantalla de carga inicial
- ✅ SecurityQuestionsPage - Recuperación de contraseña
- ✅ SetupSecurityQuestionsPage - Configuración inicial de seguridad

## Testing:
Para probar sin configurar Google OAuth, el login tradicional seguirá funcionando normalmente.

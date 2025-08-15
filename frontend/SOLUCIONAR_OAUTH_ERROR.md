# CONFIGURACIÓN GOOGLE OAUTH - PASO A PASO

## ⚠️ ERROR ACTUAL: invalid_client
El error "OAuth client was not found" indica que el CLIENT_ID de Google no es válido o no está configurado correctamente.

## 🔧 SOLUCIÓN - CONFIGURAR GOOGLE OAUTH

### PASO 1: Ir a Google Cloud Console
1. Ve a https://console.cloud.google.com/
2. Inicia sesión con tu cuenta de Google
3. Crea un nuevo proyecto o selecciona uno existente

### PASO 2: Habilitar Google+ API
1. En el menú lateral, ve a "APIs y servicios" → "Biblioteca"
2. Busca "Google+ API" y habilítala
3. También habilita "Google Identity API"

### PASO 3: Crear credenciales OAuth
1. Ve a "APIs y servicios" → "Credenciales"
2. Haz clic en "Crear credenciales" → "ID de cliente de OAuth 2.0"
3. Selecciona "Aplicación web"
4. Configura los orígenes autorizados:
   - **Orígenes de JavaScript autorizados:**
     - http://localhost:3000
     - http://127.0.0.1:3000
     - https://tu-dominio.com (si tienes uno)
   
   - **URI de redirección autorizados:**
     - http://localhost:3000
     - http://127.0.0.1:3000
     - https://tu-dominio.com (si tienes uno)

### PASO 4: Copiar el CLIENT_ID
1. Una vez creado, copia el "Client ID" (algo como: 123456789-abc123xyz.apps.googleusercontent.com)
2. NO copies el "Client Secret" (no lo necesitamos para frontend)

### PASO 5: Actualizar .env
Reemplaza el CLIENT_ID en tu archivo .env:

```
REACT_APP_GOOGLE_CLIENT_ID=TU_CLIENT_ID_REAL_AQUI.apps.googleusercontent.com
REACT_APP_API_URL=http://127.0.0.1:8000/api
```

### PASO 6: Reiniciar el servidor
```bash
npm start
```

## 🔍 VERIFICAR LA CONFIGURACIÓN

### Comprobar variables de entorno:
```javascript
// En la consola del navegador (F12)
console.log('CLIENT_ID:', process.env.REACT_APP_GOOGLE_CLIENT_ID);
```

### Si sigue sin funcionar:
1. Verifica que el CLIENT_ID no tenga espacios extra
2. Asegúrate de que el archivo .env esté en la raíz del proyecto frontend
3. Reinicia completamente el servidor (Ctrl+C y npm start)
4. Verifica que los dominios en Google Cloud Console coincidan exactamente

## 📝 NOTAS IMPORTANTES
- El CLIENT_ID debe terminar en .apps.googleusercontent.com
- NO incluyas el Client Secret en el frontend
- Los dominios deben coincidir exactamente (localhost vs 127.0.0.1)
- El archivo .env debe estar en la raíz del proyecto (no en src/)

## 🆘 SI AÚN NO FUNCIONA
1. Revisa la consola del navegador (F12) para más detalles del error
2. Verifica que Google Cloud Console tenga bien configurados los dominios
3. Intenta con un nuevo CLIENT_ID desde cero

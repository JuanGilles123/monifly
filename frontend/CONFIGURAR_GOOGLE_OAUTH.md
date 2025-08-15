# 🔧 Configuración de Google OAuth - Guía Rápida

## ⚠️ Error actual: "OAuth client was not found"

Este error ocurre porque necesitas configurar tu Google Client ID real. Aquí te explico cómo hacerlo:

## 🚀 Pasos para configurar Google OAuth (5 minutos):

### 1. **Ve a Google Cloud Console**
```
https://console.cloud.google.com/
```

### 2. **Crea un proyecto nuevo**
- Haz clic en "Nuevo proyecto"
- Nombre: "MoniFly" (o el que prefieras)
- Haz clic en "Crear"

### 3. **Habilita Google Identity API**
- Ve a "APIs y servicios" > "Biblioteca"
- Busca "Google Identity"
- Haz clic en "Google Identity API"
- Haz clic en "Habilitar"

### 4. **Crea credenciales OAuth**
- Ve a "APIs y servicios" > "Credenciales"
- Haz clic en "+ CREAR CREDENCIALES"
- Selecciona "ID de cliente de OAuth 2.0"

### 5. **Configura la pantalla de consentimiento OAuth**
Si es la primera vez:
- Selecciona "Externo"
- Nombre de la aplicación: "MoniFly"
- Correo de soporte: tu email
- Dominios autorizados: (dejar vacío por ahora)
- Correo de contacto del desarrollador: tu email
- Haz clic en "Guardar y continuar"

### 6. **Crear el ID de cliente**
- Tipo de aplicación: "Aplicación web"
- Nombre: "MoniFly Frontend"
- **Orígenes de JavaScript autorizados:**
  ```
  http://localhost:3000
  http://localhost:3001
  http://localhost:3002
  http://localhost:3003
  http://localhost:3004
  ```
- Haz clic en "Crear"

### 7. **Copia tu Client ID**
- Aparecerá una ventana con tu Client ID
- Se ve así: `123456789-abcdefg.apps.googleusercontent.com`
- **¡CÓPIALO!**

### 8. **Actualiza tu archivo .env**
Abre el archivo `.env` en la carpeta frontend y reemplaza:
```env
REACT_APP_GOOGLE_CLIENT_ID=tu_client_id_real_aqui.apps.googleusercontent.com
```

### 9. **Reinicia el servidor**
```bash
npm start
```

## ✅ ¡Listo! 
Ahora el botón de Google OAuth funcionará correctamente.

## 🔍 Para verificar si está funcionando:
- El botón dirá "Continuar con Google" (en lugar de "Google OAuth (No configurado)")
- Al hacer clic se abrirá una ventana de Google para autenticarse

## 🆘 Si tienes problemas:
1. Verifica que el Client ID esté copiado correctamente
2. Asegúrate de que no tenga espacios al inicio o final
3. Verifica que termine en `.apps.googleusercontent.com`
4. Reinicia el servidor después de cambiar el .env

## 📝 Nota importante:
- Por ahora solo funciona en localhost
- Para producción necesitarás agregar tu dominio real a los orígenes autorizados

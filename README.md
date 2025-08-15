# MoniFly - Aplicación de Gestión Financiera Personal

## Descripción
MoniFly es una aplicación web completa para la gestión de finanzas personales que permite a los usuarios registrar ingresos, gastos, establecer metas de ahorro y gestionar deudas.

## Estructura del Proyecto
```
monifly-project/
├── backend/          # API Django REST Framework
├── frontend/         # Aplicación React
├── .env.example      # Variables de entorno de ejemplo
└── .gitignore        # Archivos ignorados por Git
```

## Configuración del Backend (Django)

### Prerrequisitos
- Python 3.8+
- PostgreSQL
- Cuenta SendGrid (para emails)
- Credenciales Google OAuth (para login social)

### Instalación
1. **Clonar el repositorio**
   ```bash
   git clone <tu-repositorio>
   cd monifly-project
   ```

2. **Crear entorno virtual**
   ```bash
   python -m venv venv
   source venv/Scripts/activate  # En Windows
   source venv/bin/activate      # En macOS/Linux
   ```

3. **Instalar dependencias**
   ```bash
   cd backend
   pip install -r requirements.txt
   ```

4. **Configurar variables de entorno**
   ```bash
   cp ../.env.example .env
   # Edita el archivo .env con tus credenciales reales
   ```

5. **Ejecutar migraciones**
   ```bash
   python manage.py migrate
   ```

6. **Crear superusuario**
   ```bash
   python manage.py createsuperuser
   ```

7. **Ejecutar servidor**
   ```bash
   python manage.py runserver
   ```

## Configuración del Frontend (React)

### Prerrequisitos
- Node.js 16+
- npm o yarn

### Instalación
1. **Navegar al directorio frontend**
   ```bash
   cd frontend
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Configurar variables de entorno**
   - Crear archivo `.env` en la carpeta frontend
   - Agregar las URLs del backend y credenciales necesarias

4. **Ejecutar aplicación**
   ```bash
   npm start
   ```

## APIs Disponibles

### Autenticación
- `POST /api/register/` - Registro de usuarios
- `POST /api/token/` - Login JWT
- `POST /api/token/refresh/` - Refresh token
- `POST /api/auth/google/` - Login con Google

### Gestión de Usuario
- `GET /api/profile/` - Perfil del usuario
- `POST /api/set-security-questions/` - Configurar preguntas de seguridad

### Transacciones
- `GET /api/transactions/` - Listar transacciones
- `POST /api/transactions/` - Crear transacción
- `PUT /api/transactions/{id}/` - Actualizar transacción
- `DELETE /api/transactions/{id}/` - Eliminar transacción

### Recuperación de Contraseña
- `POST /api/password-reset/` - Solicitar reset de contraseña
- `POST /api/get-user-questions/` - Obtener preguntas de seguridad
- `POST /api/verify-answers/` - Verificar respuestas de seguridad
- `POST /api/reset-password/` - Restablecer contraseña

## Tecnologías Utilizadas

### Backend
- Django 5.2.5
- Django REST Framework
- PostgreSQL
- JWT Authentication
- SendGrid (emails)
- Google OAuth

### Frontend
- React 18
- TailwindCSS
- Axios
- React Router

## Variables de Entorno Requeridas

Ver archivo `.env.example` para la lista completa de variables necesarias.

## Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## Licencia

Este proyecto está bajo la Licencia MIT. Ver `LICENSE` para más detalles.

## Contacto

Juan José Gil Arbeláez - juanjosegilarbelaez@gmail.com

Enlace del Proyecto: [https://github.com/tu-usuario/monifly-project](https://github.com/tu-usuario/monifly-project)

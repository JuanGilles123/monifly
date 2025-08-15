"""
Archivo de configuración de ejemplo para monifly_backend

Copia este archivo como 'local_settings.py' y configura tus propias credenciales.
NUNCA subas tus credenciales reales a GitHub.
"""

# Configuración de base de datos
DATABASE_CONFIG = {
    'ENGINE': 'django.db.backends.postgresql',
    'NAME': 'tu_nombre_db',
    'USER': 'tu_usuario_db',
    'PASSWORD': 'tu_password_db',
    'HOST': 'tu_host_db',
    'PORT': 25060,
    'OPTIONS': {
        'sslmode': 'require',
    },
}

# Configuración de SendGrid
SENDGRID_API_KEY = 'tu_sendgrid_api_key_aqui'
DEFAULT_FROM_EMAIL = 'tu_email@ejemplo.com'

# Configuración de Google OAuth
GOOGLE_CLIENT_ID = 'tu_google_client_id_aqui'
GOOGLE_CLIENT_SECRET = 'tu_google_client_secret_aqui'

# Secret Key de Django (genera una nueva)
SECRET_KEY = 'tu_secret_key_super_segura_aqui'

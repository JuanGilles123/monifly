from django.utils.deprecation import MiddlewareMixin

class CrossOriginOpenerPolicyMiddleware(MiddlewareMixin):
    """
    Middleware para manejar Cross-Origin-Opener-Policy y resolver problemas con Google OAuth
    """
    def process_response(self, request, response):
        # Permitir ventanas popup para OAuth
        response['Cross-Origin-Opener-Policy'] = 'same-origin-allow-popups'
        response['Cross-Origin-Embedder-Policy'] = 'unsafe-none'
        return response

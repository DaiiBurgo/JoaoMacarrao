"""
Uma pequena função para gerar URLs absolutas para imagens.
João Macarrão - Utilitários
"""
from django.conf import settings


def get_media_url(relative_path):
    """
    Retorna URL absoluta para arquivo de mídia.
    """
    if not relative_path:
        return None
    
    if relative_path.startswith('http://') or relative_path.startswith('https://'):
        return relative_path
    
    return f"{settings.MEDIA_URL}{relative_path}"
import os

DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.postgresql',
        'NAME': os.getenv("POSTGRES_DB", "devdb"),
        'USER': os.getenv("POSTGRES_USER", "devuser"),
        'PASSWORD': os.getenv("POSTGRES_PASSWORD", "devpass"),
        'HOST': os.getenv("DB_HOST", "localhost"),
        'PORT': "5432",
    }
}

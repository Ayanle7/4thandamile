from django.contrib.auth.models import AbstractBaseUser, BaseUserManager, PermissionsMixin
from django.core.exceptions import ObjectDoesNotExist
from django.db import models 
from django.http import Http404
import uuid


class UserManager(BaseUserManager):
    def get_object_by_public_id(self, public_id):
        try:
            instance = self.get(public_id=public_id)
            return instance
        except (ObjectDoesNotExist, ValueError, TypeError):
            raise Http404
        
    
    def create_user(self, email, password=None, **kwargs):
        """Create and return a `User` with an email, phone
        number, username and password."""

        if email is None: 
            raise TypeError('User must have an Email')
        
        if password is None:
            raise TypeError('User must have a password')
        
    
        user = self.model(email=self.normalize_email(email), **kwargs)
        user.set_password(password)
        user.save(using=self._db)
        return user


    def create_superuser(self, email, password, **kwargs):
        """
        Create and return a `User` with superuser (admin)
        permissions.
        """
    
        if email is None:
            raise TypeError('Superusers must have an Email.')
    
        if password is None:
            raise TypeError('Superusers must have a Password.')
        
        user = self.create_user(email, password, **kwargs)
        user.is_superuser = True 
        user.is_staff = True
        user.save(using=self._db)

        return user 


class User(AbstractBaseUser, PermissionsMixin):
    public_id = models.UUIDField(db_index=True, unique=True, default=uuid.uuid4, editable=False)
    email = models.EmailField(db_index=True, max_length=255, unique=True)
    first_name = models.CharField(max_length=255)
    last_name = models.CharField(max_length=255)
    is_active = models.BooleanField(default=True)
    created = models.DateTimeField(auto_now_add=True)
    updated = models.DateTimeField(auto_now=True)
    is_staff = models.BooleanField(default=False)
    is_verified = models.BooleanField(default=False)

    USERNAME_FIELD = 'email' 
    REQUIRED_FIELDS = ['first_name', 'last_name']
    objects = UserManager()

    def __str__(self):
        return f"{self.email}"
    
    @property
    def name(self):
        return f"{self.first_name} {self.last_name}"




    

        
    












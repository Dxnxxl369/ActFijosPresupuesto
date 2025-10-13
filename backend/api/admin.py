# backend/api/admin.py
from django.contrib import admin
from .models import Empresa, Departamento, Permisos, Roles, Cargo, Empleado

# Registra los modelos para que el Superusuario pueda gestionarlos

# El modelo más importante para el Superusuario
admin.site.register(Empresa)

# Registra los demás para depuración (opcional)
admin.site.register(Departamento)
admin.site.register(Permisos)
admin.site.register(Roles)
admin.site.register(Cargo)
admin.site.register(Empleado)

# ... puedes registrar los demás modelos si lo necesitas
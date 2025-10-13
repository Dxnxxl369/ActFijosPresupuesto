# backend/api/serializers.py

from rest_framework import serializers
from django.contrib.auth.models import User
from django.db import transaction

from .models import (
    Empresa, Departamento, Permisos, Roles, Cargo, Empleado, Proveedor,
    Estado, CategoriaActivo, Ubicacion, ActivoFijo, Inventario,
    MovimientosInventario, Presupuesto, DetallePresupuesto,
    ContratosProveedores, Auditoria, Reporte, RevalorizacionActivos,
    TipoDepreciacion, DepreciacionActivos, Divisas, DisposicionActivos, Impuestos
)

# ===================================================================
# SERIALIZERS BASE Y GLOBALES
# ===================================================================

class UsuarioSerializer(serializers.ModelSerializer):
    """Serializer para el modelo User de Django (solo lectura)."""
    class Meta:
        model = User
        fields = ['id', 'username', 'first_name', 'last_name', 'email']

class EmpresaSerializer(serializers.ModelSerializer):
    """Serializer para el modelo Tenant (Empresa)."""
    class Meta:
        model = Empresa
        fields = '__all__'

class PermisosSerializer(serializers.ModelSerializer):
    """Serializer para los Permisos (globales y de solo lectura)."""
    class Meta:
        model = Permisos
        fields = '__all__'

# ===================================================================
# SERIALIZERS PARA GESTIÓN DE USUARIOS (POR EMPRESA)
# ===================================================================

class DepartamentoSerializer(serializers.ModelSerializer):
    class Meta:
        model = Departamento
        fields = '__all__'
        read_only_fields = ('empresa',)

class RolesSerializer(serializers.ModelSerializer):
    permisos = PermisosSerializer(many=True, read_only=True)
    permisos_ids = serializers.PrimaryKeyRelatedField(
        many=True, write_only=True, queryset=Permisos.objects.all(), source='permisos'
    )
    class Meta:
        model = Roles
        fields = '__all__'
        read_only_fields = ('empresa',)

class CargoSerializer(serializers.ModelSerializer):
    class Meta:
        model = Cargo
        fields = '__all__'
        read_only_fields = ('empresa',)

# --- Serializers de Lectura/Escritura para Empleado ---

class EmpleadoWriteSerializer(serializers.ModelSerializer):
    """Serializer para CREAR y ACTUALIZAR empleados. Acepta IDs."""
    usuario_username = serializers.CharField(write_only=True, source='usuario.username')
    usuario_password = serializers.CharField(write_only=True, required=False, style={'input_type': 'password'})
    usuario_first_name = serializers.CharField(write_only=True, source='usuario.first_name')
    usuario_email = serializers.EmailField(write_only=True, source='usuario.email')

    class Meta:
        model = Empleado
        fields = (
            'id', 'ci', 'apellido_p', 'apellido_m', 'direccion', 'telefono', 'sueldo',
            'id_cargo', 'id_departamento', 'roles',
            'usuario_username', 'usuario_password', 'usuario_first_name', 'usuario_email'
        )
        read_only_fields = ('empresa',)

    def create(self, validated_data):
        user_data = validated_data.pop('usuario')
        roles_data = validated_data.pop('roles')
        
        user = User.objects.create_user(
            username=user_data['username'],
            email=user_data['email'],
            first_name=user_data['first_name'],
            password=user_data.get('password') # Password es opcional aquí, pero create_user lo necesita
        )
        user.last_name = validated_data.get('apellido_p', '')
        user.save()
        
        empleado = Empleado.objects.create(usuario=user, **validated_data)
        empleado.roles.set(roles_data)
        return empleado

    def update(self, instance, validated_data):
        # Actualiza datos del usuario si se proporcionan
        if 'usuario' in validated_data:
            user_data = validated_data.pop('usuario')
            user = instance.usuario
            user.first_name = user_data.get('first_name', user.first_name)
            user.email = user_data.get('email', user.email)
            if user_data.get('password'):
                user.set_password(user_data['password'])
            user.save()

        # Actualiza el resto de los campos del empleado
        return super().update(instance, validated_data)

class EmpleadoReadSerializer(serializers.ModelSerializer):
    """Serializer para LEER empleados. Muestra objetos anidados."""
    usuario = UsuarioSerializer(read_only=True)
    class Meta:
        model = Empleado
        fields = '__all__'
        depth = 1 # Muestra detalles completos de objetos relacionados

# ===================================================================
# SERIALIZERS PARA ACTIVOS FIJOS Y PRESUPUESTO (POR EMPRESA)
# ===================================================================

class ProveedorSerializer(serializers.ModelSerializer):
    class Meta:
        model = Proveedor
        fields = '__all__'
        read_only_fields = ('empresa',)

class EstadoSerializer(serializers.ModelSerializer):
    class Meta:
        model = Estado
        fields = '__all__'
        read_only_fields = ('empresa',)

class CategoriaActivoSerializer(serializers.ModelSerializer):
    class Meta:
        model = CategoriaActivo
        fields = '__all__'
        read_only_fields = ('empresa',)

class UbicacionSerializer(serializers.ModelSerializer):
    class Meta:
        model = Ubicacion
        fields = '__all__'
        read_only_fields = ('empresa',)

class ActivoFijoWriteSerializer(serializers.ModelSerializer):
    class Meta:
        model = ActivoFijo
        fields = '__all__'
        read_only_fields = ('empresa',)

class ActivoFijoReadSerializer(serializers.ModelSerializer):
    class Meta:
        model = ActivoFijo
        fields = '__all__'
        depth = 1
        read_only_fields = ('empresa',)

class PresupuestoSerializer(serializers.ModelSerializer):
    class Meta:
        model = Presupuesto
        fields = '__all__'
        depth = 1
        read_only_fields = ('empresa',)

class DetallePresupuestoWriteSerializer(serializers.ModelSerializer):
    class Meta:
        model = DetallePresupuesto
        fields = '__all__'
        read_only_fields = ('empresa',)

class DetallePresupuestoReadSerializer(serializers.ModelSerializer):
    class Meta:
        model = DetallePresupuesto
        fields = '__all__'
        depth = 1
        read_only_fields = ('empresa',)

class RevalorizacionActivosWriteSerializer(serializers.ModelSerializer):
    class Meta:
        model = RevalorizacionActivos
        fields = '__all__'
        read_only_fields = ('empresa',)

class RevalorizacionActivosReadSerializer(serializers.ModelSerializer):
    class Meta:
        model = RevalorizacionActivos
        fields = '__all__'
        depth = 1
        read_only_fields = ('empresa',)

# --- Serializers Simples para el resto de modelos ---

class InventarioSerializer(serializers.ModelSerializer):
    class Meta:
        model = Inventario
        fields = '__all__'
        depth = 1
        read_only_fields = ('empresa',)

class MovimientosInventarioSerializer(serializers.ModelSerializer):
    class Meta:
        model = MovimientosInventario
        fields = '__all__'
        depth = 1
        read_only_fields = ('empresa',)

class ContratosProveedoresSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContratosProveedores
        fields = '__all__'
        depth = 1
        read_only_fields = ('empresa',)

class AuditoriaSerializer(serializers.ModelSerializer):
    class Meta:
        model = Auditoria
        fields = '__all__'
        depth = 1
        read_only_fields = ('empresa',)

class ReporteSerializer(serializers.ModelSerializer):
    class Meta:
        model = Reporte
        fields = '__all__'
        depth = 1
        read_only_fields = ('empresa',)

class TipoDepreciacionSerializer(serializers.ModelSerializer):
    class Meta:
        model = TipoDepreciacion
        fields = '__all__'
        read_only_fields = ('empresa',)

class DepreciacionActivosSerializer(serializers.ModelSerializer):
    class Meta:
        model = DepreciacionActivos
        fields = '__all__'
        depth = 1
        read_only_fields = ('empresa',)

class DivisasSerializer(serializers.ModelSerializer):
    class Meta:
        model = Divisas
        fields = '__all__'
        read_only_fields = ('empresa',)

class DisposicionActivosSerializer(serializers.ModelSerializer):
    class Meta:
        model = DisposicionActivos
        fields = '__all__'
        depth = 1
        read_only_fields = ('empresa',)

class ImpuestosSerializer(serializers.ModelSerializer):
    class Meta:
        model = Impuestos
        fields = '__all__'
        read_only_fields = ('empresa',)
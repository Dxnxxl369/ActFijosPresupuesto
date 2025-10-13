# backend/api/views.py
from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, BasePermission

from django.db import transaction
from django.db.models import Q

# Importa tus modelos
from .models import (
    Empresa, Departamento, Permisos, Roles, Cargo, Empleado, Proveedor,
    Estado, CategoriaActivo, Ubicacion, ActivoFijo, Inventario,
    MovimientosInventario, Presupuesto, DetallePresupuesto,
    ContratosProveedores, Auditoria, Reporte, RevalorizacionActivos,
    TipoDepreciacion, DepreciacionActivos, Divisas, DisposicionActivos, Impuestos
)

# Importa tus serializadores
from .serializers import (
    EmpresaSerializer, DepartamentoSerializer, PermisosSerializer, RolesSerializer,
    CargoSerializer, ProveedorSerializer, DivisasSerializer,
    EstadoSerializer, CategoriaActivoSerializer, UbicacionSerializer,
    InventarioSerializer, MovimientosInventarioSerializer, PresupuestoSerializer,
    ContratosProveedoresSerializer, AuditoriaSerializer,
    ReporteSerializer, TipoDepreciacionSerializer,
    DepreciacionActivosSerializer, DisposicionActivosSerializer, ImpuestosSerializer,
    EmpleadoReadSerializer, EmpleadoWriteSerializer,
    ActivoFijoReadSerializer, ActivoFijoWriteSerializer,
    DetallePresupuestoReadSerializer, DetallePresupuestoWriteSerializer,
    RevalorizacionActivosReadSerializer, RevalorizacionActivosWriteSerializer
)

# --- Permiso Personalizado para verificar que el usuario pertenece a una empresa ---
class IsInSameEmpresa(BasePermission):
    """
    Permiso para permitir el acceso solo a usuarios que pertenecen a una empresa.
    Los superusuarios no tienen perfil de empleado, por lo que no pueden acceder a estas vistas.
    """
    def has_permission(self, request, view):
        # hasattr verifica si el usuario tiene el atributo 'empleado'
        return hasattr(request.user, 'empleado')

# ===================================================================
# BASE VIEWSET PARA MULTITENANCY
# ===================================================================
class TenantAwareViewSet(viewsets.ModelViewSet):
    """
    Un ViewSet base que automáticamente filtra los querysets por la empresa
    del usuario logueado y asigna la empresa al crear objetos.
    """
    permission_classes = [IsAuthenticated, IsInSameEmpresa] # Asegura que el usuario esté logueado y tenga una empresa asignada

    def get_queryset(self):
        # Filtra el queryset base para devolver solo objetos de la empresa del usuario
        empresa_usuario = self.request.user.empleado.empresa
        return self.queryset.filter(empresa=empresa_usuario)

    def perform_create(self, serializer):
        # Asigna automáticamente la empresa del usuario al crear un nuevo objeto
        empresa_usuario = self.request.user.empleado.empresa
        serializer.save(empresa=empresa_usuario)

# ===================================================================
# VIEWSETS DE LA APLICACIÓN
# ===================================================================

# Empresa no debe ser gestionado por usuarios normales, solo por el Superusuario en /admin/
# Por eso no creamos un ViewSet para él.

class DepartamentoViewSet(TenantAwareViewSet):
    queryset = Departamento.objects.all()
    serializer_class = DepartamentoSerializer

class RolesViewSet(TenantAwareViewSet):
    queryset = Roles.objects.all()
    serializer_class = RolesSerializer

class CargoViewSet(TenantAwareViewSet):
    queryset = Cargo.objects.all()
    serializer_class = CargoSerializer
    
class EmpleadoViewSet(TenantAwareViewSet):
    queryset = Empleado.objects.all()

    def get_serializer_class(self):
        if self.action in ['create', 'update', 'partial_update']:
            return EmpleadoWriteSerializer
        return EmpleadoReadSerializer

# Permisos es global, no necesita ser TenantAware
class PermisosViewSet(viewsets.ReadOnlyModelViewSet):
    """
    Los permisos son de solo lectura para todos, gestionados por el superusuario.
    """
    permission_classes = [IsAuthenticated]
    queryset = Permisos.objects.all()
    serializer_class = PermisosSerializer

class ProveedorViewSet(TenantAwareViewSet):
    queryset = Proveedor.objects.all()
    serializer_class = ProveedorSerializer
    
    # La lógica para filtrar por activos/inactivos ya funciona con el get_queryset base
    def get_queryset(self):
        # Llamamos al método del padre para obtener el queryset filtrado por empresa
        queryset = super().get_queryset()
        
        # Filtramos adicionalmente por estado activo
        return queryset.filter(estado='activo')

    def perform_destroy(self, instance):
        instance.estado = 'inactivo'
        instance.save()

    @action(detail=False, methods=['get'])
    def inactivos(self, request):
        empresa_usuario = request.user.empleado.empresa
        proveedores_inactivos = Proveedor.objects.filter(empresa=empresa_usuario, estado='inactivo')
        serializer = self.get_serializer(proveedores_inactivos, many=True)
        return Response(serializer.data)

    @action(detail=True, methods=['post'])
    def reactivar(self, request, pk=None):
        proveedor = self.get_object()
        if proveedor.estado == 'inactivo':
            proveedor.estado = 'activo'
            proveedor.save()
            return Response({'status': 'proveedor reactivado'}, status=status.HTTP_200_OK)
        else:
            return Response({'status': 'el proveedor ya estaba activo'}, status=status.HTTP_400_BAD_REQUEST)


# Y así sucesivamente para todos los ViewSets...
# Heredas de TenantAwareViewSet y Django REST Framework se encarga del resto.

class EstadoViewSet(TenantAwareViewSet):
    queryset = Estado.objects.all()
    serializer_class = EstadoSerializer

class CategoriaActivoViewSet(TenantAwareViewSet):
    queryset = CategoriaActivo.objects.all()
    serializer_class = CategoriaActivoSerializer

class UbicacionViewSet(TenantAwareViewSet):
    queryset = Ubicacion.objects.all()
    serializer_class = UbicacionSerializer

class ActivoFijoViewSet(TenantAwareViewSet):
    queryset = ActivoFijo.objects.all()
    def get_serializer_class(self):
        if self.action in ['create', 'update', 'partial_update']:
            return ActivoFijoWriteSerializer
        return ActivoFijoReadSerializer

class PresupuestoViewSet(TenantAwareViewSet):
    queryset = Presupuesto.objects.all()
    serializer_class = PresupuestoSerializer

class DetallePresupuestoViewSet(TenantAwareViewSet):
    queryset = DetallePresupuesto.objects.all()
    def get_serializer_class(self):
        if self.action in ['create', 'update', 'partial_update']:
            return DetallePresupuestoWriteSerializer
        return DetallePresupuestoReadSerializer

class InventarioViewSet(TenantAwareViewSet):
    queryset = Inventario.objects.all()
    serializer_class = InventarioSerializer

class MovimientosInventarioViewSet(TenantAwareViewSet):
    queryset = MovimientosInventario.objects.all()
    serializer_class = MovimientosInventarioSerializer

class ContratosProveedoresViewSet(TenantAwareViewSet):
    queryset = ContratosProveedores.objects.all()
    serializer_class = ContratosProveedoresSerializer

class AuditoriaViewSet(TenantAwareViewSet):
    """
    Las auditorías son sensibles. Por ahora, se filtran por empresa.
    En el futuro, podrías añadir permisos más específicos.
    """
    queryset = Auditoria.objects.all()
    serializer_class = AuditoriaSerializer

class ReporteViewSet(TenantAwareViewSet):
    queryset = Reporte.objects.all()
    serializer_class = ReporteSerializer

class RevalorizacionActivosViewSet(TenantAwareViewSet):
    queryset = RevalorizacionActivos.objects.all()

    def get_serializer_class(self):
        if self.action in ['create', 'update', 'partial_update']:
            return RevalorizacionActivosWriteSerializer
        return RevalorizacionActivosReadSerializer

    def perform_create(self, serializer):
        """
        Sobrescribe el método de creación para realizar una transacción atómica.
        Primero, se asigna la empresa usando la lógica del padre.
        """
        try:
            with transaction.atomic():
                # Llama al perform_create del padre (TenantAwareViewSet)
                # Esto guarda el objeto y le asigna la empresa correcta.
                super().perform_create(serializer)
                
                # 'serializer.instance' ahora es el objeto RevalorizacionActivos recién creado
                revalorizacion = serializer.instance
                activo = revalorizacion.activo_fijo

                # Actualizamos el valor del activo
                activo.valor_actual = revalorizacion.nuevo_valor
                activo.save()

        except Exception as e:
            # Si algo falla, la transacción se revierte.
            print(f"Error en la transacción de revalorización: {e}")
            raise

class TipoDepreciacionViewSet(TenantAwareViewSet):
    queryset = TipoDepreciacion.objects.all()
    serializer_class = TipoDepreciacionSerializer

class DepreciacionActivosViewSet(TenantAwareViewSet):
    queryset = DepreciacionActivos.objects.all()
    serializer_class = DepreciacionActivosSerializer

class DivisasViewSet(TenantAwareViewSet):
    queryset = Divisas.objects.all()
    serializer_class = DivisasSerializer

class DisposicionActivosViewSet(TenantAwareViewSet):
    queryset = DisposicionActivos.objects.all()
    serializer_class = DisposicionActivosSerializer

class ImpuestosViewSet(TenantAwareViewSet):
    queryset = Impuestos.objects.all()
    serializer_class = ImpuestosSerializer

# backend/api/models.py
import uuid
from django.db import models
from django.contrib.auth.models import User

# ===================================================================
# MODELO TENANT (CLIENTE SAAS)
# ===================================================================
class Empresa(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    nombre = models.CharField(max_length=100, unique=True)
    nit = models.CharField(max_length=20, unique=True)
    direccion = models.CharField(max_length=255)
    telefono = models.CharField(max_length=20)
    email = models.EmailField(max_length=100)
    fecha_creacion = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.nombre

# ===================================================================
# MODELOS DE GESTIÓN DE USUARIOS Y ROLES (POR EMPRESA)
# ===================================================================
class Departamento(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    empresa = models.ForeignKey(Empresa, on_delete=models.CASCADE, related_name='departamentos')
    nombre = models.CharField(max_length=100)
    descripcion = models.TextField(blank=True, null=True)

    class Meta:
        unique_together = ('empresa', 'nombre')

    def __str__(self):
        return f"{self.nombre} ({self.empresa.nombre})"

class Permisos(models.Model):
    # Los permisos son globales para el sistema, no por empresa.
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    nombre = models.CharField(max_length=100, unique=True) # ej: 'gestionar_activos'
    descripcion = models.TextField()

    def __str__(self):
        return self.nombre

class Roles(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    empresa = models.ForeignKey(Empresa, on_delete=models.CASCADE, related_name='roles')
    nombre = models.CharField(max_length=100)
    permisos = models.ManyToManyField(Permisos)

    class Meta:
        unique_together = ('empresa', 'nombre')

    def __str__(self):
        return f"{self.nombre} ({self.empresa.nombre})"

class Cargo(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    empresa = models.ForeignKey(Empresa, on_delete=models.CASCADE, related_name='cargos')
    nombre = models.CharField(max_length=100)
    descripcion = models.TextField(blank=True, null=True)

    class Meta:
        unique_together = ('empresa', 'nombre')

    def __str__(self):
        return f"{self.nombre} ({self.empresa.nombre})"

class Empleado(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    usuario = models.OneToOneField(User, on_delete=models.CASCADE)
    empresa = models.ForeignKey(Empresa, on_delete=models.CASCADE, related_name='empleados')
    ci = models.CharField(max_length=20)
    apellido_p = models.CharField(max_length=100)
    apellido_m = models.CharField(max_length=100)
    direccion = models.CharField(max_length=255)
    telefono = models.CharField(max_length=20)
    sueldo = models.DecimalField(max_digits=10, decimal_places=2)
    id_cargo = models.ForeignKey(Cargo, on_delete=models.SET_NULL, null=True, blank=True)
    id_departamento = models.ForeignKey(Departamento, on_delete=models.SET_NULL, null=True, blank=True)
    roles = models.ManyToManyField(Roles)

    def __str__(self):
        return f"{self.usuario.first_name} {self.apellido_p} ({self.empresa.nombre})"

# ===================================================================
# MODELOS DE ACTIVOS FIJOS (POR EMPRESA)
# ===================================================================
class Proveedor(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    empresa = models.ForeignKey(Empresa, on_delete=models.CASCADE, related_name='proveedores')
    nombre = models.CharField(max_length=100)
    nit = models.CharField(max_length=20)
    email = models.EmailField(max_length=100, blank=True, null=True)
    telefono = models.CharField(max_length=20, blank=True, null=True)
    pais = models.CharField(max_length=50)
    direccion = models.CharField(max_length=255, blank=True, null=True)
    estado = models.CharField(max_length=20, default='activo')

    def __str__(self):
        return f"{self.nombre} ({self.empresa.nombre})"

class Estado(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    empresa = models.ForeignKey(Empresa, on_delete=models.CASCADE, related_name='estados_activos')
    nombre = models.CharField(max_length=50)
    detalle = models.TextField(blank=True, null=True)

    def __str__(self):
        return self.nombre

class CategoriaActivo(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    empresa = models.ForeignKey(Empresa, on_delete=models.CASCADE, related_name='categorias_activos')
    nombre = models.CharField(max_length=100)
    descripcion = models.TextField(blank=True, null=True)

    def __str__(self):
        return self.nombre

class Ubicacion(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    empresa = models.ForeignKey(Empresa, on_delete=models.CASCADE, related_name='ubicaciones')
    nombre = models.CharField(max_length=100)
    direccion = models.CharField(max_length=255, blank=True, null=True)
    detalle = models.TextField(blank=True, null=True)

    def __str__(self):
        return self.nombre

class ActivoFijo(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    empresa = models.ForeignKey(Empresa, on_delete=models.CASCADE, related_name='activos_fijos')
    nombre = models.CharField(max_length=100)
    codigo_interno = models.CharField(max_length=50, unique=True)
    fecha_adquisicion = models.DateField()
    valor_actual = models.DecimalField(max_digits=12, decimal_places=2)
    vida_util = models.IntegerField() # En años
    id_cat = models.ForeignKey(CategoriaActivo, on_delete=models.PROTECT)
    id_estado = models.ForeignKey(Estado, on_delete=models.PROTECT)
    id_ubicacion = models.ForeignKey(Ubicacion, on_delete=models.PROTECT)
    id_proveedor = models.ForeignKey(Proveedor, on_delete=models.SET_NULL, null=True, blank=True)

    def __str__(self):
        return self.nombre

# ... (Resto de modelos con la misma lógica de UUID y empresa)

# ... (Aquí irían Inventario, MovimientosInventario, Presupuesto, etc., todos con UUID y ForeignKey a Empresa)

# Aquí te completo algunos modelos más como ejemplo, el resto siguen el mismo patrón:

class Presupuesto(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    empresa = models.ForeignKey(Empresa, on_delete=models.CASCADE, related_name='presupuestos')
    id_departamento = models.ForeignKey(Departamento, on_delete=models.CASCADE)
    monto = models.DecimalField(max_digits=15, decimal_places=2)
    fecha = models.DateField()
    descripcion = models.TextField(blank=True, null=True)

    def __str__(self):
        return f"Presupuesto {self.id_departamento.nombre} - {self.fecha}"

class DetallePresupuesto(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    empresa = models.ForeignKey(Empresa, on_delete=models.CASCADE)
    id_presupuesto = models.ForeignKey(Presupuesto, on_delete=models.CASCADE, related_name='detalles')
    monto = models.DecimalField(max_digits=12, decimal_places=2)
    detalle = models.TextField()

    def __str__(self):
        return f"Detalle de {self.id_presupuesto}"

class Divisas(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    empresa = models.ForeignKey(Empresa, on_delete=models.CASCADE, related_name='divisas')
    nombre = models.CharField(max_length=50)
    simbolo = models.CharField(max_length=5)
    tasa_cambio = models.DecimalField(max_digits=10, decimal_places=4)

    def __str__(self):
        return self.nombre

class Inventario(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    empresa = models.ForeignKey(Empresa, on_delete=models.CASCADE, related_name='inventarios')
    id_activo = models.OneToOneField(ActivoFijo, on_delete=models.CASCADE)
    cantidad = models.IntegerField()
    fecha_inventario = models.DateField(auto_now=True)
    detalle = models.TextField(blank=True, null=True)

    def __str__(self):
        return f"Inventario de {self.id_activo.nombre}"

class MovimientosInventario(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    empresa = models.ForeignKey(Empresa, on_delete=models.CASCADE, related_name='movimientos_inventario')
    id_inventario = models.ForeignKey(Inventario, on_delete=models.CASCADE)
    tipo_movimiento = models.CharField(max_length=50) # (Ej: 'entrada', 'salida', 'ajuste')
    cantidad = models.IntegerField()
    fecha = models.DateTimeField(auto_now_add=True)
    descripcion = models.TextField(blank=True, null=True)

    def __str__(self):
        return f"{self.tipo_movimiento} de {self.id_inventario.id_activo.nombre}"

class ContratosProveedores(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    empresa = models.ForeignKey(Empresa, on_delete=models.CASCADE, related_name='contratos')
    id_proveedor = models.ForeignKey(Proveedor, on_delete=models.CASCADE)
    fecha_inicio = models.DateField()
    fecha_fin = models.DateField()
    monto = models.DecimalField(max_digits=12, decimal_places=2)
    condiciones = models.TextField()
    estado = models.CharField(max_length=20, default='activo') # (Ej: 'activo', 'vencido', 'cancelado')

    def __str__(self):
        return f"Contrato con {self.id_proveedor.nombre}"

class Auditoria(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    empresa = models.ForeignKey(Empresa, on_delete=models.CASCADE, related_name='auditorias')
    id_empleado = models.ForeignKey(Empleado, on_delete=models.SET_NULL, null=True)
    fecha = models.DateTimeField(auto_now_add=True)
    accion = models.CharField(max_length=255) # (Ej: 'Creación de Activo Fijo ID: xxx')
    area_afectada = models.CharField(max_length=100)
    detalle = models.TextField()

    def __str__(self):
        return f"Auditoría: {self.accion} por {self.id_empleado}"

class Reporte(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    empresa = models.ForeignKey(Empresa, on_delete=models.CASCADE, related_name='reportes')
    id_empleado = models.ForeignKey(Empleado, on_delete=models.SET_NULL, null=True)
    nombre = models.CharField(max_length=100)
    tipo_reporte = models.CharField(max_length=50)
    fecha = models.DateTimeField(auto_now_add=True)
    detalle = models.TextField() # Podría ser un JSON con la configuración del reporte

    def __str__(self):
        return self.nombre

class RevalorizacionActivos(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    empresa = models.ForeignKey(Empresa, on_delete=models.CASCADE, related_name='revalorizaciones')
    activo_fijo = models.ForeignKey(ActivoFijo, on_delete=models.CASCADE)
    fecha = models.DateField()
    nuevo_valor = models.DecimalField(max_digits=12, decimal_places=2)
    detalle = models.TextField(blank=True, null=True)

    def __str__(self):
        return f"Revalorización de {self.activo_fijo.nombre}"

class TipoDepreciacion(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    empresa = models.ForeignKey(Empresa, on_delete=models.CASCADE, related_name='tipos_depreciacion')
    nombre = models.CharField(max_length=100) # (Ej: 'Lineal', 'Suma de dígitos')
    detalle = models.TextField(blank=True, null=True)

    def __str__(self):
        return self.nombre

class DepreciacionActivos(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    empresa = models.ForeignKey(Empresa, on_delete=models.CASCADE, related_name='depreciaciones')
    id_activo = models.ForeignKey(ActivoFijo, on_delete=models.CASCADE)
    id_tipo = models.ForeignKey(TipoDepreciacion, on_delete=models.PROTECT)
    fecha = models.DateField()
    monto = models.DecimalField(max_digits=12, decimal_places=2)
    detalle = models.TextField(blank=True, null=True)

    def __str__(self):
        return f"Depreciación de {self.id_activo.nombre} - {self.fecha}"

class DisposicionActivos(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    empresa = models.ForeignKey(Empresa, on_delete=models.CASCADE, related_name='disposiciones')
    id_activo = models.ForeignKey(ActivoFijo, on_delete=models.CASCADE)
    motivo = models.CharField(max_length=100) # (Ej: 'Venta', 'Baja por daño')
    fecha = models.DateField()
    valor_disposicion = models.DecimalField(max_digits=12, decimal_places=2)
    detalle = models.TextField(blank=True, null=True)

    def __str__(self):
        return f"Disposición de {self.id_activo.nombre}"

class Impuestos(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    empresa = models.ForeignKey(Empresa, on_delete=models.CASCADE, related_name='impuestos')
    nombre = models.CharField(max_length=100)
    cantidad = models.DecimalField(max_digits=5, decimal_places=2) # (Ej: 13.00 para 13%)
    detalle = models.TextField(blank=True, null=True)

    def __str__(self):
        return self.nombre


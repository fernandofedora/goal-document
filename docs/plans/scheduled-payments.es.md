# Pagos programados

Un pago programado es un gasto o un ingreso que se repite, como el alquiler, una suscripción o tu salario. En cada fecha, Goals registra la transacción por ti.

**Dónde:** **Pagos Programados** en el menú.

## Crea un pago programado

1. Abre **Pagos Programados** y selecciona **+ Nuevo Pago**.
2. Completa:
    - **Nombre**: por ejemplo, "Alquiler".
    - **Tipo**: **Gasto** o **Ingreso**.
    - **Monto**.
    - **Periodo**: **Diario**, **Semanal**, **Quincenal**, **Mensual**, **Trimestral** o **Anual**.
    - **Categoría**.
    - **Fecha de inicio**: la primera vez que se registra.
    - **Fecha de fin**, o deja **Sin fecha de fin** para uno que no termina.
    - **Descripción (opcional)**.
    - **Método de Pago**: **Efectivo**, **Tarjeta** (y eliges la tarjeta) o **Cuenta** (y eliges la cuenta).
3. Selecciona **Crear Pago**.

Cada tarjeta muestra el monto, el periodo, la categoría, cómo se paga y el **Próximo vencimiento**. Arriba ves cuántos están activos y, más o menos, cuánto suman al mes.

![Pagos Programados con tres pagos activos y uno pausado](../assets/screenshots/es/plans/scheduled-payments.png)

## Qué pasa en la fecha

- Cada día, temprano, Goals registra como transacción cada pago que vence, con su monto, su categoría y su método de pago. Lo encuentras en **Transacciones** como cualquier otra.
- Si se pasó una fecha (por ejemplo, porque el servicio estuvo caído), Goals se pone al día y registra cada una que faltó. Nunca registra dos veces la misma fecha.
- Un pago mensual que empieza el día 31 se registra el último día en los meses más cortos.
- Cuando pasa la **Fecha de fin**, el pago se detiene solo y aparece como **pausado**.

## Pausa o reanuda

- Selecciona **Pausar** para detener un pago por un tiempo. Mientras está pausado no se registra nada.
- Selecciona **Reanudar** para volver a empezar. Sigue desde la próxima fecha; las fechas que pasaron mientras estaba pausado se saltan, no se registran.

!!! note "Nota"
    Si Goals no puede registrar un pago (por ejemplo, porque su tarjeta o su cuenta ya no existe), lo pausa para que no siga fallando. Corrígelo con **Editar** y selecciona **Reanudar**: entonces se registran las fechas que faltaron.

## Cambia o elimina

- **Editar** abre el mismo formulario. Selecciona **Guardar Cambios** al terminar. Los cambios valen para las próximas fechas, no para las transacciones ya registradas.
- **Eliminar** borra el pago programado. Las transacciones que ya registró se quedan.

## Relacionado

- [Transacciones](../everyday-money/transactions.md)
- [Presupuestos](budgets.md)
- [Reglas de categorías](../save-time/rules.md)

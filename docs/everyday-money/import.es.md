# Importa transacciones desde un archivo

En lugar de escribir muchas transacciones una por una, llena nuestra plantilla de hoja de cálculo (puedes pegar los datos de tu banco) y súbela. Revisas cada fila antes de que se guarde nada.

**Dónde:** **Transacciones** → **Importar archivo**.

## 1. Descarga la plantilla

1. Abre **Transacciones** y selecciona **Importar archivo**.
2. Selecciona **Descargar plantilla** para un archivo vacío, o **Descargar ejemplo** para uno con filas de muestra. Los dos vienen en tu idioma, y la columna **Categoría** muestra tus propias categorías.

## 2. Llénala

Escribe una transacción por fila en la hoja **Transacciones**, desde la fila 2, sin cambiar los encabezados:

| Columna | ¿Obligatoria? | Qué escribir |
|---|---|---|
| **Fecha** | Sí | El día de la transacción, por ejemplo 2026-11-13. |
| **Descripción** | Sí | Hasta 255 caracteres. |
| **Monto** | Sí | Un número mayor que 0, con hasta 2 decimales y sin símbolo de moneda, signo ni separador de miles: escribe 1250.50, no $1,250.50. |
| **Tipo** | Sí | **Gasto** o **Ingreso**. El monto siempre es positivo; esta columna dice cuál es. |
| **Categoría** | No | Una de tus categorías. Déjala vacía y tus [reglas de categorías](../save-time/rules.md) la completan. |

!!! tip "Consejo"
    Usa un archivo por cuenta o tarjeta: eliges a dónde van las transacciones al subirlo. Si copias datos de tu banco, usa **Pegar valores** para que no se cuelen fórmulas.

Los archivos pueden ser **.xlsx** o **.csv**, de hasta **5 MB** y **5,000 filas**. Se rechazan los archivos con fórmulas, con macros (.xlsm) o en el formato viejo de Excel (.xls): guárdalos como .xlsx o .csv.

## 3. Súbela y revisa

1. En **Importar a**, elige la cuenta, la tarjeta o **Efectivo**.
2. En **Archivo**, elige tu archivo y selecciona **Revisar archivo**.

![Importar transacciones, con la cuenta y el archivo elegidos](../assets/screenshots/es/everyday-money/import-upload.png)

Goals muestra cada fila con su estado:

- **Nueva**: se va a importar. Las nuevas vienen marcadas.
- **Duplicada**: ya está registrada en esa cuenta con la misma fecha, monto y descripción. Las duplicadas vienen sin marcar; marca una solo si de verdad pasó dos veces.
- **Con error**: algo está mal en la fila, y el motivo aparece debajo. No se puede importar; corrígela en el archivo y vuelve a subirlo.

Usa **Todas**, **Nuevas**, **Duplicadas** y **Con errores** para ver cada grupo. Una fila que tomó su categoría de una regla dice cuál.

![La revisión, con una duplicada, dos filas nuevas y una con error](../assets/screenshots/es/everyday-money/import-review.png)

Cuando la selección esté bien, selecciona **Importar** (el botón dice cuántas transacciones se van a importar). Las filas con errores no impiden que se importe el resto.

## Deshaz una importación

Justo después de importar, selecciona **Deshacer esta importación**. Más tarde, vuelve a abrir **Importar archivo**: **Importaciones recientes** muestra tus últimas importaciones, cada una con un botón **Deshacer**. Deshacer elimina todas las transacciones de esa importación.

## Relacionado

- [Reglas de categorías](../save-time/rules.md)
- [Categoriza transacciones pendientes](../save-time/categorize.md)
- [Transacciones](transactions.md)

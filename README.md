# Consigna
    Crear una app de lista de tareas pendientes. La app debe:
    1. Pantalla principal
        Mostrar un botón "Nueva tarea" en la parte superior
        Mostrar la lista de tareas agregadas usando FlatList
        Cada tarea debe mostrar su texto en un componente estilizado
    2. Modal para agregar tareas
        Al tocar "Nueva tarea" debe abrirse un Modal
        El modal debe tener un TextInput para ingresar el nombre de la tarea
        Dos botones: "Cancelar" y "Agregar"
        Al tocar "Agregar" la tarea se suma a la lista y el modal se cierra
        Al tocar "Cancelar" el modal se cierra sin agregar nada
    3. Eliminar tareas
        Cada tarea debe ser un Pressable
        Al tocarla, la tarea se elimina de la lista
        Agregar el efecto android_ripple
    4. Estilizado
        Usar StyleSheet.create() para todos los estilos
        El contenedor principal debe tener padding
        Las tareas deben tener color de fondo, padding y border radius
        El modal debe estar bien centrado con el input arriba y los botones abajo en fila

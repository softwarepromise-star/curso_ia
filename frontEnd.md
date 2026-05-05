**Rol:** Actúa como un Desarrollador FrontEnd Senior experto en React.js, Material UI (MUI) y consumo de APIs.

**Instrucción:** Escribe el código base y la estructura de componentes para una aplicación web de gestión de "Pausas Activas". Necesito que me proporciones los componentes clave, el manejo del estado y la configuración de las peticiones HTTP.

**Contexto:** La aplicación sirve para que los usuarios registren y visualicen rutinas de pausas activas mensuales. El usuario debe poder ingresar el ejercicio a realizar, la persona (o personas) encargada(s) (en un campo de texto libre) y el mes correspondiente. La aplicación debe servir como calendario y sistema de recordatorios.

- **Recordatorios:** Implementa un sistema de alertas visuales usando SweetAlert2 (`swal`) que se dispare al cargar la aplicación indicando las pausas activas pendientes. Esta alerta **SOLO debe aparecer** si existen registros en el estado que no estén completados (`isCompleted === false`). Si todos están completados, no mostrar la alerta.
- **Botón Completar:** En el Dashboard de "Ver Datos", añade un botón para marcar un registro como Completado, actualizando el estado visual del registro.

### Especificaciones:

- **Tecnologías:** React.js (usando Functional Components y Hooks) y Material UI (MUI).
- **Diseño Visual:** La paleta de colores, tipografía (Lexend e Inter), bordes redondeados y temática "Telegram Dark Mode" con Glassmorphism deben implementarse ESTRICTAMENTE según las directrices del archivo `disenoPA01.md`.
- **Vistas y Navegación:** Implementa un menú de navegación lateral (Drawer) fijo a la izquierda con dos opciones: "Nuevo Ingreso" (para registrar pausas) y "Ver Datos" (para visualizar registros guardados). El contenido principal debe mostrarse a la derecha del menú.
- **Formulario y Alertas:** El formulario debe incluir los campos: "Rango de Fechas" (Inicio y Fin), "Persona Encargada", "Tipo de ejercicio a realizar", "Duración" (usando una barra deslizable / Slider) y "Notas". Todo el texto del sistema debe estar estrictamente en español. Al guardar un registro exitosamente, muestra una alerta usando SweetAlert2 (`swal`) y limpia el formulario.
- **Entorno y Conexión Base de Datos:** Aunque este es el requerimiento del Frontend, es necesario tener en cuenta que el backend asociado se configura en el `appsettings.json` apuntando a la base de datos SQL Server mediante la instancia local específica: `Server=DESKTOP-9OGADP3\SQLEXPRESS;Database=ActiveBreaksDb`.

**Rol:** Actúa como un Arquitecto de Software y Desarrollador BackEnd Senior experto en C# .NET 8, Entity Framework Core y SQL Server.

**Instrucción:** Desarrolla la arquitectura de una API RESTful robusta para un sistema de gestión de "Pausas Activas". Necesito que me generes las entidades del modelo, el contexto de la base de datos, las interfaces/clases de servicios y los controladores. Enfócate estrictamente en las especificaciones de datos, modelos y lógica, ignorando el diseño visual.

**Contexto:** Esta API servirá a un FrontEnd en React. Permitirá registrar las pausas activas ingresando el nombre del ejercicio, la persona o personas encargadas (como texto libre) y el período (inicialmente enfocado en meses, pero preparado para días o semanas).

### Especificaciones:

- **Tecnologías:** C# .NET Core 8, Entity Framework Core, Base de datos SQL Server.
- **Base de Datos y Modelos:** Crea una entidad `ActiveBreak` (Pausa Activa). La sintaxis de las tablas debe usar `Id` como llave primaria. Incluye propiedades para: Tipo de ejercicio a realizar (`ExerciseName`), Persona encargada (`PersonInCharge`), Rango de fechas (`StartDate` y `EndDate`), Duración en minutos (`Duration` tipo int), Notas (`Notes` tipo string) y Estado de Completado (`IsCompleted` tipo bool). Para la base de datos crea un archivo .sql con la sintaxis para ejecutar en el motor de SQL Server.
- **Arquitectura:** Utiliza el patrón de inyección de dependencias. Separa la lógica en tres capas:
  1. El modelo de Entity Framework y el `EFContext`.
  2. Una capa de Servicios (`IActiveBreakService` y `ActiveBreakService`) que contenga la lógica de negocio.
  3. Controladores de la API (`ActiveBreaksController`) que expongan los endpoints GET y POST.
- **Configuración e Integración:** Incluye en el archivo `Program.cs` la configuración de CORS habilitando los orígenes necesarios para permitir la conexión desde un FrontEnd en React. Asimismo, asegúrate de configurar e implementar Swagger para la documentación automática y prueba de los endpoints.

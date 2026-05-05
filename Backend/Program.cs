using ActiveBreaksApi.Data;
using ActiveBreaksApi.Services;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

// Configurar Entity Framework Core con SQL Server
// Por defecto se asigna una base de datos localdb, la cadena real se ajustaría en appsettings.json
builder.Services.AddDbContext<EFContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection") 
        ?? "Server=DESKTOP-9OGADP3\\SQLEXPRESS;Database=ActiveBreaksDb;Trusted_Connection=True;TrustServerCertificate=True;MultipleActiveResultSets=true"));

// Inyección de dependencias (Registro de Servicios)
builder.Services.AddScoped<IActiveBreakService, ActiveBreakService>();

// Controladores
builder.Services.AddControllers();

// Configuración de Swagger
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// Configuración de CORS para permitir la conexión desde React
builder.Services.AddCors(options =>
{
    options.AddPolicy("ReactAppPolicy", policy =>
    {
        // Se incluyen los puertos por defecto de Create React App (3000), Vite (5173) y el que indicaste en la sesión anterior (8085)
        policy.WithOrigins("http://localhost:3000", "http://localhost:5173", "http://localhost:8085") 
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});

var app = builder.Build();

// Configurar el pipeline de solicitudes HTTP
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();

// Aplicar CORS
app.UseCors("ReactAppPolicy");

app.UseAuthorization();

app.MapControllers();

app.Run();

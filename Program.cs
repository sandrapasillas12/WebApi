using Microsoft.EntityFrameworkCore;
using VeterinariaApi.Data;


var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// Base de datos
builder.Services.AddDbContext<ApplicationDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));

// CORS
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAll", b =>
        b.AllowAnyOrigin().AllowAnyMethod().AllowAnyHeader());
});

var app = builder.Build();

//  ORDEN CORRECTO
app.UseCors("AllowAll");


app.UseDefaultFiles();   // Busca index.html
app.UseStaticFiles();    // Permite HTML, CSS, JS

// Swagger (YA NO ES PRINCIPAL)
app.UseSwagger();
app.UseSwaggerUI(c =>
{
    c.SwaggerEndpoint("/swagger/v1/swagger.json", "Veterinaria API V1");
    c.RoutePrefix = "swagger"; //  ahora Swagger estará en /swagger
});

app.UseHttpsRedirection();
app.UseAuthorization();

app.MapControllers();


app.MapGet("/", context =>
{
    context.Response.Redirect("/index.html");
    return Task.CompletedTask;
});

app.Run();

app.UseDefaultFiles();
app.UseStaticFiles();
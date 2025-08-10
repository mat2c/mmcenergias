# MMC Energías - Sitio Web Corporativo

Sitio web profesional para MMC Energías, especializado en energías renovables y servicios IT para instalaciones domésticas en Alcoy, Alicante.

## 🏗️ Arquitectura del Proyecto

- **Frontend**: React 18 + TypeScript + Vite
- **Backend**: Node.js + Express + TypeScript
- **Base de Datos**: PostgreSQL con Drizzle ORM
- **UI**: Shadcn/UI + Tailwind CSS
- **Despliegue**: Docker + Nginx en Proxmox

## 🚀 Despliegue en Producción

### Opción 1: Despliegue con Docker (Recomendado)

```bash
# Clonar el repositorio
git clone <repo-url>
cd mmcenergias

# Configurar variables de entorno
cp .env.example .env
# Editar .env con tus configuraciones

# Construir y ejecutar con Docker Compose
docker-compose up -d

# Verificar estado
docker-compose ps
docker-compose logs -f
```

### Opción 2: Despliegue Directo en Proxmox

```bash
# Hacer ejecutable el script de despliegue
chmod +x deploy.sh

# Ejecutar despliegue
sudo ./deploy.sh
```

## 📋 Requisitos del Sistema

### Para Docker:
- Docker Engine 20.10+
- Docker Compose 2.0+
- 2GB RAM mínimo
- 10GB espacio en disco

### Para despliegue directo:
- Ubuntu/Debian 20.04+
- Node.js 18+
- Nginx
- PostgreSQL 13+ (opcional)
- Certificado SSL (se genera uno temporal automáticamente)

## ⚙️ Configuración

### Variables de Entorno

```env
# Aplicación
NODE_ENV=production
PORT=5000

# Base de datos (opcional para desarrollo)
DATABASE_URL=postgresql://user:password@localhost:5432/mmcenergias

# Configuración de correo (para formulario de contacto)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=info@mmcenergias.com
SMTP_PASS=your-app-password
```

### Configuración de Nginx

El archivo `nginx.conf` incluye:
- Redirección HTTP a HTTPS
- Compresión Gzip
- Rate limiting para APIs
- Headers de seguridad
- Cache de archivos estáticos

### SSL/TLS

Para producción, reemplaza los certificados auto-firmados:

```bash
# Usando Let's Encrypt (recomendado)
sudo certbot --nginx -d mmcenergias.com -d www.mmcenergias.com

# O coloca tus certificados en:
sudo cp tu-certificado.crt /etc/nginx/ssl/mmcenergias.com.crt
sudo cp tu-clave-privada.key /etc/nginx/ssl/mmcenergias.com.key
sudo systemctl reload nginx
```

## 🔧 Desarrollo Local

```bash
# Instalar dependencias
npm install

# Iniciar en modo desarrollo
npm run dev

# Construir para producción
npm run build

# Ejecutar en modo producción
npm start
```

## 📁 Estructura del Proyecto

```
mmcenergias/
├── client/                 # Frontend React
│   ├── src/
│   │   ├── components/     # Componentes UI
│   │   ├── pages/         # Páginas
│   │   ├── hooks/         # Custom hooks
│   │   └── lib/           # Utilidades
├── server/                # Backend Express
│   ├── index.ts          # Servidor principal
│   ├── routes.ts         # Rutas API
│   └── storage.ts        # Capa de datos
├── shared/               # Esquemas compartidos
├── Dockerfile           # Configuración Docker
├── docker-compose.yml   # Orquestación Docker
├── nginx.conf          # Configuración Nginx
└── deploy.sh           # Script de despliegue
```

## 🛠️ Mantenimiento

### Logs y Monitoreo

```bash
# Ver logs de la aplicación
sudo journalctl -u mmcenergias -f

# Ver logs de Nginx
sudo tail -f /var/log/nginx/access.log
sudo tail -f /var/log/nginx/error.log

# Ver logs de Docker
docker-compose logs -f mmcenergias-web
```

### Actualizaciones

```bash
# Descargar nueva versión
git pull origin main

# Redesplegar
sudo ./deploy.sh

# O con Docker
docker-compose down
docker-compose build --no-cache
docker-compose up -d
```

### Backup

```bash
# Los backups automáticos se crean en: /opt/backups/mmcenergias/
# Para backup manual:
sudo cp -r /opt/mmcenergias/current /opt/backups/mmcenergias/manual-$(date +%Y%m%d)
```

## 📞 Contacto y Soporte

- **Email**: info@mmcenergias.com
- **Teléfono**: +34 644 43 36 00
- **Ubicación**: Alcoy, Alicante (03803)

## 📄 Licencia

Copyright © 2025 MMC Energías. Todos los derechos reservados.
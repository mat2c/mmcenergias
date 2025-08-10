#!/bin/bash

# Script de despliegue rápido para MMC Energías en Proxmox
# Ejecutar como: sudo ./quick-deploy.sh

set -e

echo "🚀 Instalación automática de MMC Energías"
echo "=========================================="

# Variables
DOMAIN="mmcenergias.com"
APP_DIR="/opt/mmcenergias"
EMAIL="info@mmcenergias.com"

# Verificar que se ejecuta como root
if [[ $EUID -ne 0 ]]; then
   echo "Este script debe ejecutarse como root (usar sudo)" 
   exit 1
fi

# Actualizar sistema
echo "📦 Actualizando sistema..."
apt update && apt upgrade -y

# Instalar dependencias
echo "📦 Instalando dependencias..."
apt install -y curl wget git nginx nodejs npm openssl

# Verificar versión de Node.js
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo "📦 Instalando Node.js 18..."
    curl -fsSL https://deb.nodesource.com/setup_18.x | bash -
    apt-get install -y nodejs
fi

# Crear directorio de aplicación
echo "📁 Creando directorio de aplicación..."
mkdir -p $APP_DIR
cd $APP_DIR

# Si los archivos no están aquí, mostrar instrucciones
if [ ! -f "package.json" ]; then
    echo ""
    echo "⚠️  PAUSA: Copia los archivos del proyecto"
    echo "========================================="
    echo "1. Descarga todos los archivos desde Replit"
    echo "2. Sube los archivos a: $APP_DIR"
    echo "3. Ejecuta este script nuevamente"
    echo ""
    echo "Comandos para subir archivos:"
    echo "scp -r ./mmcenergias/* usuario@servidor:$APP_DIR/"
    echo ""
    exit 1
fi

# Instalar dependencias del proyecto
echo "📦 Instalando dependencias del proyecto..."
npm install

# Construir aplicación
echo "🔨 Construyendo aplicación..."
npm run build

# Configurar Nginx
echo "🌐 Configurando Nginx..."
cp nginx.conf /etc/nginx/sites-available/mmcenergias
ln -sf /etc/nginx/sites-available/mmcenergias /etc/nginx/sites-enabled/
rm -f /etc/nginx/sites-enabled/default

# Crear directorio SSL
mkdir -p /etc/nginx/ssl

# Generar certificado SSL temporal
echo "🔒 Generando certificado SSL temporal..."
openssl req -x509 -nodes -days 365 -newkey rsa:2048 \
    -keyout /etc/nginx/ssl/$DOMAIN.key \
    -out /etc/nginx/ssl/$DOMAIN.crt \
    -subj "/C=ES/ST=Alicante/L=Alcoy/O=MMC Energias/CN=$DOMAIN"

# Configurar servicio systemd
echo "⚙️ Configurando servicio systemd..."
cat > /etc/systemd/system/mmcenergias.service << EOF
[Unit]
Description=MMC Energías Web Application
After=network.target

[Service]
Type=simple
User=www-data
WorkingDirectory=$APP_DIR
Environment=NODE_ENV=production
Environment=PORT=5000
ExecStart=/usr/bin/node dist/index.js
Restart=on-failure
RestartSec=10

[Install]
WantedBy=multi-user.target
EOF

# Configurar permisos
echo "🔧 Configurando permisos..."
chown -R www-data:www-data $APP_DIR

# Iniciar servicios
echo "🔄 Iniciando servicios..."
systemctl daemon-reload
systemctl enable mmcenergias
systemctl start mmcenergias

# Verificar configuración de Nginx
nginx -t

# Reiniciar Nginx
systemctl restart nginx

# Verificar estado
echo "✅ Verificando estado de servicios..."
sleep 3

if systemctl is-active --quiet mmcenergias; then
    echo "✅ Servicio MMC Energías: FUNCIONANDO"
else
    echo "❌ Servicio MMC Energías: ERROR"
    systemctl status mmcenergias
fi

if systemctl is-active --quiet nginx; then
    echo "✅ Nginx: FUNCIONANDO"
else
    echo "❌ Nginx: ERROR"
    systemctl status nginx
fi

# Mostrar información final
echo ""
echo "🎉 ¡INSTALACIÓN COMPLETADA!"
echo "========================="
echo "🌐 Sitio web: https://$DOMAIN"
echo "📧 Email configurado: $EMAIL"
echo "📍 Directorio: $APP_DIR"
echo ""
echo "📋 Comandos útiles:"
echo "- Ver logs: journalctl -u mmcenergias -f"
echo "- Reiniciar: systemctl restart mmcenergias"
echo "- Estado: systemctl status mmcenergias"
echo ""
echo "🔒 Para SSL real (Let's Encrypt):"
echo "apt install certbot python3-certbot-nginx"
echo "certbot --nginx -d $DOMAIN -d www.$DOMAIN"
echo ""

# Mostrar puertos abiertos
echo "🔍 Verificando puertos:"
ss -tlnp | grep -E ':(80|443|5000)'

echo ""
echo "✅ ¡Tu sitio web está listo!"
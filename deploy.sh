#!/bin/bash

# MMC Energías Deployment Script for Proxmox
set -e

echo "🚀 Iniciando despliegue de MMC Energías..."

# Variables de configuración
APP_NAME="mmcenergias"
BACKUP_DIR="/opt/backups/$APP_NAME"
APP_DIR="/opt/$APP_NAME"
DOMAIN="mmcenergias.com"

# Crear directorios necesarios
sudo mkdir -p $APP_DIR
sudo mkdir -p $BACKUP_DIR
sudo mkdir -p /etc/nginx/ssl

# Backup de versión anterior si existe
if [ -d "$APP_DIR/current" ]; then
    echo "📦 Creando backup de la versión anterior..."
    sudo cp -r $APP_DIR/current $BACKUP_DIR/backup-$(date +%Y%m%d-%H%M%S)
fi

# Crear directorio para nueva versión
sudo mkdir -p $APP_DIR/releases/$(date +%Y%m%d-%H%M%S)
RELEASE_DIR="$APP_DIR/releases/$(date +%Y%m%d-%H%M%S)"

# Copiar archivos del proyecto
echo "📁 Copiando archivos del proyecto..."
sudo cp -r . $RELEASE_DIR/

# Instalar dependencias y construir
echo "📦 Instalando dependencias..."
cd $RELEASE_DIR
sudo npm ci --production

echo "🔨 Construyendo aplicación..."
sudo npm run build

# Crear enlace simbólico
echo "🔗 Actualizando enlace simbólico..."
sudo rm -f $APP_DIR/current
sudo ln -sf $RELEASE_DIR $APP_DIR/current

# Configurar nginx
echo "🌐 Configurando Nginx..."
sudo cp $RELEASE_DIR/nginx.conf /etc/nginx/sites-available/$APP_NAME
sudo ln -sf /etc/nginx/sites-available/$APP_NAME /etc/nginx/sites-enabled/$APP_NAME

# Generar certificado SSL auto-firmado si no existe
if [ ! -f "/etc/nginx/ssl/$DOMAIN.crt" ]; then
    echo "🔒 Generando certificado SSL temporal..."
    sudo openssl req -x509 -nodes -days 365 -newkey rsa:2048 \
        -keyout /etc/nginx/ssl/$DOMAIN.key \
        -out /etc/nginx/ssl/$DOMAIN.crt \
        -subj "/C=ES/ST=Alicante/L=Alcoy/O=MMC Energias/CN=$DOMAIN"
fi

# Configurar servicio systemd
echo "⚙️ Configurando servicio systemd..."
sudo tee /etc/systemd/system/$APP_NAME.service > /dev/null <<EOF
[Unit]
Description=MMC Energías Web Application
After=network.target

[Service]
Type=simple
User=www-data
WorkingDirectory=$APP_DIR/current
Environment=NODE_ENV=production
Environment=PORT=5000
ExecStart=/usr/bin/node dist/index.js
Restart=on-failure
RestartSec=10

[Install]
WantedBy=multi-user.target
EOF

# Recargar y reiniciar servicios
echo "🔄 Reiniciando servicios..."
sudo systemctl daemon-reload
sudo systemctl enable $APP_NAME
sudo systemctl restart $APP_NAME
sudo systemctl reload nginx

# Verificar estado
echo "✅ Verificando estado de los servicios..."
sudo systemctl status $APP_NAME --no-pager
sudo systemctl status nginx --no-pager

# Limpiar releases antiguas (mantener últimas 3)
echo "🧹 Limpiando releases antiguas..."
cd $APP_DIR/releases
sudo ls -t | tail -n +4 | xargs rm -rf 2>/dev/null || true

echo "🎉 ¡Despliegue completado exitosamente!"
echo "📍 La aplicación está disponible en: https://$DOMAIN"
echo "🔍 Logs: sudo journalctl -u $APP_NAME -f"
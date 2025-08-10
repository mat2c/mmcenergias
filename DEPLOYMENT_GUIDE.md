# Guía de Despliegue en Servidor Proxmox - MMC Energías

## 📋 Requisitos Previos

- Servidor Ubuntu/Debian 20.04+ en Proxmox
- Acceso root o sudo
- Dominio apuntando al servidor (mmcenergias.com)
- Puerto 80 y 443 abiertos en firewall

## 🚀 Pasos de Instalación

### 1. Conectar al Servidor
```bash
ssh usuario@tu-servidor-ip
```

### 2. Actualizar Sistema
```bash
sudo apt update && sudo apt upgrade -y
sudo apt install -y curl wget git nginx nodejs npm
```

### 3. Instalar Node.js 18
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

### 4. Clonar y Preparar Proyecto
```bash
# Crear directorio del proyecto
sudo mkdir -p /opt/mmcenergias
cd /opt/mmcenergias

# Si tienes Git configurado, clonar desde Replit:
# git clone https://github.com/tu-usuario/mmcenergias.git .

# O subir archivos manualmente via SCP/SFTP
```

### 5. Instalar Dependencias y Construir
```bash
sudo npm install
sudo npm run build
```

### 6. Configurar Nginx
```bash
# Copiar configuración
sudo cp nginx.conf /etc/nginx/sites-available/mmcenergias
sudo ln -s /etc/nginx/sites-available/mmcenergias /etc/nginx/sites-enabled/

# Desactivar sitio por defecto
sudo rm -f /etc/nginx/sites-enabled/default

# Crear directorio SSL
sudo mkdir -p /etc/nginx/ssl
```

### 7. Generar Certificado SSL Temporal
```bash
sudo openssl req -x509 -nodes -days 365 -newkey rsa:2048 \
    -keyout /etc/nginx/ssl/mmcenergias.com.key \
    -out /etc/nginx/ssl/mmcenergias.com.crt \
    -subj "/C=ES/ST=Alicante/L=Alcoy/O=MMC Energias/CN=mmcenergias.com"
```

### 8. Configurar Servicio Systemd
```bash
sudo tee /etc/systemd/system/mmcenergias.service > /dev/null <<EOF
[Unit]
Description=MMC Energías Web Application
After=network.target

[Service]
Type=simple
User=www-data
WorkingDirectory=/opt/mmcenergias
Environment=NODE_ENV=production
Environment=PORT=5000
ExecStart=/usr/bin/node dist/index.js
Restart=on-failure
RestartSec=10

[Install]
WantedBy=multi-user.target
EOF
```

### 9. Iniciar Servicios
```bash
# Habilitar e iniciar aplicación
sudo systemctl daemon-reload
sudo systemctl enable mmcenergias
sudo systemctl start mmcenergias

# Reiniciar Nginx
sudo nginx -t  # Verificar configuración
sudo systemctl restart nginx
```

### 10. Verificar Estado
```bash
# Verificar servicios
sudo systemctl status mmcenergias
sudo systemctl status nginx

# Verificar logs
sudo journalctl -u mmcenergias -f
```

## 🔒 Configurar SSL Real (Let's Encrypt)

Una vez funcionando, reemplaza el certificado temporal:

```bash
# Instalar Certbot
sudo apt install -y certbot python3-certbot-nginx

# Obtener certificado
sudo certbot --nginx -d mmcenergias.com -d www.mmcenergias.com

# Verificar renovación automática
sudo certbot renew --dry-run
```

## 📧 Configurar Email (Opcional)

Para el formulario de contacto, edita `/opt/mmcenergias/.env`:

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=info@mmcenergias.com
SMTP_PASS=tu-contraseña-de-aplicacion
```

## 🔧 Comandos Útiles

### Ver Logs
```bash
sudo journalctl -u mmcenergias -f
sudo tail -f /var/log/nginx/access.log
sudo tail -f /var/log/nginx/error.log
```

### Reiniciar Servicios
```bash
sudo systemctl restart mmcenergias
sudo systemctl reload nginx
```

### Actualizar Aplicación
```bash
cd /opt/mmcenergias
sudo git pull  # Si usas Git
sudo npm run build
sudo systemctl restart mmcenergias
```

## 🛠️ Resolución de Problemas

### Error: Puerto en uso
```bash
sudo lsof -i :5000
sudo kill -9 PID
```

### Error: Permisos
```bash
sudo chown -R www-data:www-data /opt/mmcenergias
sudo chmod +x /opt/mmcenergias/dist/index.js
```

### Error: Nginx no inicia
```bash
sudo nginx -t
sudo journalctl -u nginx -f
```

## ✅ Verificación Final

1. Visita: `https://mmcenergias.com`
2. Verifica que el formulario funcione
3. Comprueba que todas las imágenes cargan
4. Revisa que la navegación funcione correctamente

¡Tu sitio web estará funcionando sin costos adicionales en tu servidor Proxmox!
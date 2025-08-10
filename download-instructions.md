# Instrucciones para Descargar y Transferir Archivos

## 📥 Descargar desde Replit

### Opción 1: Descarga Completa (Recomendado)
1. En Replit, ve al menú de archivos (panel izquierdo)
2. Haz clic en los tres puntos (...) en la carpeta raíz
3. Selecciona "Download as ZIP"
4. Descarga el archivo completo del proyecto

### Opción 2: Git Clone (Si tienes Git configurado)
```bash
git clone https://replit.com/@tu-usuario/mmcenergias.git
```

## 📤 Transferir a tu Servidor Proxmox

### Opción 1: SCP (Desde tu computadora)
```bash
# Extraer el ZIP descargado
unzip mmcenergias.zip

# Subir al servidor
scp -r mmcenergias/* usuario@tu-servidor-ip:/tmp/mmcenergias/

# En el servidor, mover a ubicación final
ssh usuario@tu-servidor-ip
sudo mv /tmp/mmcenergias/* /opt/mmcenergias/
```

### Opción 2: SFTP
1. Usar cliente SFTP como FileZilla o WinSCP
2. Conectar a tu servidor
3. Navegar a `/opt/mmcenergias/`
4. Subir todos los archivos del proyecto

### Opción 3: Wget (Si haces el proyecto público)
```bash
# En el servidor
cd /opt/mmcenergias
wget -O mmcenergias.zip "URL_DEL_PROYECTO_PUBLICO"
unzip mmcenergias.zip
```

## 📋 Archivos Principales a Transferir

Asegúrate de que estos archivos estén en `/opt/mmcenergias/`:

### Archivos Esenciales:
- `package.json` - Configuración del proyecto
- `server/` - Código del backend
- `client/` - Código del frontend
- `shared/` - Esquemas compartidos
- `dist/` - (Se genera con npm run build)

### Archivos de Configuración:
- `nginx.conf` - Configuración de Nginx
- `Dockerfile` - Para despliegue con Docker
- `docker-compose.yml` - Orquestación Docker
- `.env.example` - Variables de entorno

### Archivos de Despliegue:
- `deploy.sh` - Script de despliegue automático
- `quick-deploy.sh` - Script de instalación rápida
- `DEPLOYMENT_GUIDE.md` - Esta guía
- `README.md` - Documentación completa

### Archivos de Recursos:
- `attached_assets/` - Logos e imágenes del proyecto

## ⚡ Instalación Rápida

Una vez transferidos los archivos:

```bash
# Conectar al servidor
ssh usuario@tu-servidor-ip

# Ir al directorio del proyecto
cd /opt/mmcenergias

# Hacer ejecutable el script
sudo chmod +x quick-deploy.sh

# Ejecutar instalación automática
sudo ./quick-deploy.sh
```

## 🔧 Verificación

Después de la transferencia, verifica que tienes estos archivos:
```bash
ls -la /opt/mmcenergias/
# Deberías ver: package.json, server/, client/, nginx.conf, etc.
```

## 📞 Soporte

Si tienes problemas con la transferencia:
1. Verifica permisos del directorio: `sudo chown -R $USER:$USER /opt/mmcenergias/`
2. Verifica que todos los archivos se copiaron: `find /opt/mmcenergias -name "*.json"`
3. Ejecuta el script de instalación paso a paso si hay errores

¡Una vez transferidos los archivos, tu sitio web estará listo para funcionar en tu servidor!
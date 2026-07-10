# 📦 Stockly - Sistema de Gestión de Inventario

![Vite](https://img.shields.io/badge/vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white)
![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)
![Firebase](https://img.shields.io/badge/firebase-%23039BE5.svg?style=for-the-badge&logo=firebase)
![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)
![Styled Components](https://img.shields.io/badge/styled--components-DB7093?style=for-the-badge&logo=styled-components&logoColor=white)

**Stockly** es un sistema de control de inventario moderno, seguro y enfocado en la usabilidad. Diseñado con una interfaz premium (*glassmorphism*) que se adapta automáticamente a modo claro y oscuro, facilitando la gestión administrativa y operativa del stock.

---

## ✨ Características Principales

### 🔐 Seguridad y Control de Acceso
- **Autenticación completa**: Sistema de inicio de sesión seguro.
- **Rutas Protegidas**: Navegación bloqueada para usuarios sin sesión activa.
- **Autorización por Roles**: Cada empleado tiene permisos específicos. El acceso a secciones no autorizadas (como configuración o reportes) se bloquea dinámicamente con alertas premium.

### 🏠 Dashboard Interactivo (KPIs)
- Vista rápida del estado global de tu negocio.
- Contadores en tiempo real:
  - **Total de productos.**
  - **Alertas de stock crítico** (productos por debajo del mínimo).
  - **Usuarios registrados.**
- Acceso directo a la configuración de la empresa.

### ⚙️ Administración de Entidades
- **Empresa**: Personalización del nombre comercial y moneda base.
- **Categorías y Marcas**: Sistema CRUD para organizar y clasificar la mercadería.
- **Personal (Usuarios)**: Alta y baja de empleados, con asignación granular de módulos permitidos (Roles).

### 🛒 Gestión del Inventario
- Buscador instantáneo de productos.
- ABM (Alta, Baja y Modificación) rápido e intuitivo.
- Asignación de stock mínimo para generar alertas automáticas de reabastecimiento.

### 🔄 Kardex (Entradas y Salidas)
- Registro contable inmutable de todas las compras (entradas) y ventas/mermas (salidas).
- Interfaz clara con diferenciación de colores para movimientos de ingreso (verde) y egreso (rojo).

### 📄 Reportes PDF Profesionales
Generación instantánea de reportes en PDF, listos para descargar o imprimir, con un diseño moderno, tipografías limpias y estado visual claro:
- **Stock Global**: Detalle de toda la mercadería.
- **Stock Individual**: Situación de un ítem en particular.
- **Stock Crítico (Bajo Mínimo)**: Informe urgente para reabastecimiento.
- **Kardex Histórico**: Registro detallado de movimientos contables.

---

## 🎨 Diseño UI/UX
La aplicación cuenta con una interfaz construida meticulosamente para brindar una experiencia "premium":
- **Modos Visuales**: Adaptabilidad nativa a *Dark Mode* y *Light Mode*.
- **Glassmorphism**: Componentes flotantes con desenfoques (blurs) y transparencias que brindan profundidad.
- **Empty States**: Mensajes amigables y gráficos integrados cuando no hay información para mostrar.
- **Microinteracciones**: Efectos hover, estados activos y animaciones sutiles (como en los loaders o pantallas de bloqueo).

---

## 🚀 Despliegue y Configuración

El proyecto está construido con React + Vite y está preparado para ser desplegado en servicios como Firebase Hosting o Vercel.

### Requisitos previos
- Node.js (v16 o superior).
- Base de datos configurada en **Supabase**.

### Instalación local
1. Clonar el repositorio:
   ```bash
   git clone https://github.com/alejonigrelli/Stocky.git
   ```
2. Instalar dependencias:
   ```bash
   npm install
   ```
3. Configurar variables de entorno:
   Crear un archivo `.env` en la raíz (está ignorado por git por seguridad) y agregar las credenciales de Supabase:
   ```env
   VITE_SUPABASE_URL=tu_url_de_supabase
   VITE_SUPABASE_ANON_KEY=tu_clave_anonima
   ```
4. Levantar servidor de desarrollo:
   ```bash
   npm run dev
   ```

---
*Desarrollado con ❤️ para llevar el control de stock al siguiente nivel.*

# 🍔 Rubis Hamburguesas — Sitio Web + CMS

Sitio web con menú digital y panel de administración para Rubis Hamburguesas.
Construido con **Astro 7 + Firebase**, principios **SOLID**, **SEO** avanzado y **WCAG 2.1 AA**.

---

## ✅ Checklist WCAG 2.1 AA implementado

| Criterio | Descripción | Implementado |
|----------|-------------|:------------:|
| 1.1.1    | Alt text en todas las imágenes | ✅ |
| 1.3.1    | Landmarks semánticos (header, main, footer, nav, section) | ✅ |
| 1.3.3    | No depender solo del color para transmitir información | ✅ |
| 1.4.3    | Contraste mínimo 4.5:1 (verde oscuro + crema) | ✅ |
| 1.4.4    | Zoom hasta 200% sin pérdida de contenido | ✅ |
| 2.1.1    | Todo operable con teclado | ✅ |
| 2.1.2    | Sin trampa de teclado (focus trap correcto en modal) | ✅ |
| 2.3.3    | Animaciones respetan `prefers-reduced-motion` | ✅ |
| 2.4.1    | Skip link "Ir al contenido principal" | ✅ |
| 2.4.4    | Propósito de los links claro desde el texto | ✅ |
| 2.4.7    | Focus visible en todos los elementos interactivos | ✅ |
| 3.1.1    | Idioma de la página declarado (`lang="es"`) | ✅ |
| 4.1.2    | Roles ARIA en modales, tabs, listas | ✅ |
| 4.1.3    | Mensajes de estado con `aria-live` | ✅ |

---

## 🏗️ Arquitectura SOLID

```
S — Single Responsibility: cada clase/componente tiene UNA responsabilidad
O — Open/Closed:           repositorios extensibles por interfaz
L — Liskov Substitution:   FirebaseMenuRepository implementa IMenuRepository
                           (reemplazable por mock para tests)
I — Interface Segregation: IMenuReader (solo lectura) separado de IMenuWriter
D — Dependency Inversion:  use-cases dependen de interfaces, no de Firebase
```

---

## 🚀 Setup paso a paso

### 1. Instalar Node.js

Descargá Node.js desde https://nodejs.org — instalá la versión **LTS** (botón verde).

Para verificar que quedó instalado, abrí la terminal (en Windows: buscá "cmd" o "PowerShell") y escribí:
```bash
node -v
```
Debe mostrar `v22.12.0` o superior (Astro 7 ya no soporta Node 18/20).

---

### 2. Descargar el proyecto

Descomprimí el ZIP del proyecto en una carpeta, por ejemplo `C:\rubis-burger` (Windows) o `~/rubis-burger` (Mac/Linux).

Abrí la terminal **dentro de esa carpeta**:
```bash
cd C:\rubis-burger      # Windows
# o
cd ~/rubis-burger       # Mac/Linux
```

---

### 3. Instalar dependencias

```bash
npm install
```

Esto descarga todas las librerías necesarias. Puede tardar 1-2 minutos.

---

### 4. Crear el proyecto en Firebase (gratuito)

#### 4.1 — Crear cuenta y proyecto
1. Andá a https://console.firebase.google.com
2. Hacé click en **"Agregar proyecto"**
3. Nombre: `rubis-burger` (o el que quieras)
4. Google Analytics: podés dejarlo desactivado por ahora
5. Click en **"Crear proyecto"**

#### 4.2 — Activar Firestore (base de datos)
1. En el menú izquierdo → **"Firestore Database"**
2. Click en **"Crear base de datos"**
3. Seleccioná **"Comenzar en modo de producción"**
4. Elegí la ubicación más cercana (para Argentina: `us-east1` o `us-central1`)
5. Click en **"Listo"**

#### 4.3 — Activar Firebase Storage (para el logo)
1. En el menú izquierdo → **"Storage"**
2. Click en **"Comenzar"**
3. Aceptá el modo de producción → elegí la misma ubicación → **"Listo"**

#### 4.4 — Activar Firebase Authentication
1. En el menú izquierdo → **"Authentication"**
2. Click en **"Comenzar"**
3. En la pestaña **"Sign-in method"** → click en **"Correo electrónico/contraseña"**
4. Activar **"Correo electrónico/contraseña"** → **"Guardar"**
5. Ir a la pestaña **"Users"** → click en **"Agregar usuario"**
6. Ingresá: Email = `admin@rubis.com`, Contraseña = (la que quieras, mínimo 6 caracteres)
7. Click en **"Agregar usuario"**

#### 4.5 — Obtener las credenciales del cliente (PUBLIC)
1. En Firebase Console → ícono de engranaje (⚙️) → **"Configuración del proyecto"**
2. Bajar hasta **"Tus aplicaciones"** → click en el ícono `</>`  (Web)
3. Nombre de la app: `rubis-web` → **"Registrar app"**
4. Vas a ver un objeto `firebaseConfig` con todos los valores que necesitás

#### 4.6 — Obtener las credenciales de Admin SDK (PRIVADO, para el servidor)
1. En Configuración del proyecto → pestaña **"Cuentas de servicio"**
2. Click en **"Generar nueva clave privada"**
3. Se descarga un archivo JSON — **guardalo en un lugar seguro, nunca lo subas a GitHub**

---

### 5. Configurar las variables de entorno

En la carpeta del proyecto, copiá el archivo de ejemplo:
```bash
# Windows:
copy .env.example .env

# Mac/Linux:
cp .env.example .env
```

Abrí el archivo `.env` con cualquier editor de texto (Bloc de notas, VSCode, etc.) y completá los valores:

```env
# Del objeto firebaseConfig que copiaste en el paso 4.5:
PUBLIC_FIREBASE_API_KEY=
PUBLIC_FIREBASE_AUTH_DOMAIN=
PUBLIC_FIREBASE_PROJECT_ID=
PUBLIC_FIREBASE_STORAGE_BUCKET=
PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
PUBLIC_FIREBASE_APP_ID=

# Del archivo JSON que descargaste en el paso 4.6:
FIREBASE_ADMIN_PROJECT_ID=
FIREBASE_ADMIN_CLIENT_EMAIL=
FIREBASE_ADMIN_PRIVATE_KEY=

# Email que usaste al crear el usuario en Authentication:
ADMIN_EMAIL=
```

> **⚠️ Importante:** La `PRIVATE_KEY` debe ir entre comillas dobles y los saltos de línea deben ser `\n`.

---

### 6. Subir las reglas de seguridad a Firebase

Primero instalá Firebase CLI:
```bash
npm install -g firebase-tools
```

Luego iniciá sesión:
```bash
firebase login
```
(Abre el navegador para que ingreses con tu cuenta de Google)

Conectá el proyecto local con Firebase:
```bash
firebase use rubisburger   # reemplazá con el ID de tu proyecto
```

Subí las reglas:
```bash
firebase deploy --only firestore:rules,storage
```

---

### 7. Cargar los datos iniciales del menú

Ejecutá el script de seed (carga las hamburguesas por defecto):
```bash
node scripts/seed.mjs
```

---

### 8. Correr el proyecto en tu PC

```bash
npm run dev
```

Abrí el navegador en: **http://localhost:4321**

Para ver el panel admin: **http://localhost:4321/admin**
- Email: `admin@rubis.com`
- Contraseña: la que configuraste en el paso 4.4

---

## 📁 Estructura del proyecto

```
rubis-burger/
├── src/
│   ├── core/                    # Dominio puro — sin frameworks
│   │   ├── entities/            # MenuItem.ts, Brand.ts
│   │   ├── interfaces/          # IMenuRepository.ts, IBrandRepository.ts
│   │   └── use-cases/           # GetMenuUseCase, SaveMenuItemUseCase...
│   ├── infrastructure/firebase/ # Implementaciones concretas de Firebase
│   ├── components/
│   │   ├── menu/                # HeroSection, MenuCard, CategorySection...
│   │   └── seo/                 # SEOHead.astro
│   ├── layouts/                 # BaseLayout.astro
│   ├── pages/
│   │   ├── index.astro          # Menú público (pre-renderizado, SSG)
│   │   └── admin/index.astro    # Panel CMS (SSR, protegido)
│   ├── lib/container.ts         # Inyección de dependencias
│   └── styles/global.css        # Design tokens + WCAG base
├── public/
│   ├── robots.txt
│   └── manifest.webmanifest
├── firestore.rules
├── storage.rules
├── .env.example                 # Plantilla de variables de entorno
└── README.md
```

---

## 🌐 SEO implementado

- **Meta tags** completos (title, description, robots, canonical)
- **Open Graph** para preview en WhatsApp, Facebook, etc.
- **Twitter Cards** para preview en X/Twitter
- **Schema.org JSON-LD** tipo `Restaurant` (rich results en Google)
- **robots.txt** con `/admin` bloqueado
- **Web Manifest** para instalación como PWA
- **Idioma declarado** (`lang="es"` + `og:locale=es_AR`)
- **Preconnect** a Google Fonts para performance

---

## 🔮 Próximos pasos (cuando el negocio crezca)

### Publicar online gratis
```bash
npm run build
```
Luego arrastrá la carpeta `dist/` a https://app.netlify.com/drop

### Automatización de pedidos
- **Make.com** (gratis hasta 1.000 ops/mes): conecta WhatsApp Business → Google Sheets → notificación en el celu
- **WhatsApp Business API** vía Twilio o 360dialog: chatbot automático que toma pedidos
- **n8n** (self-hosted, gratis): flujos de automatización open source

---

## 🐛 Problemas comunes

**"Cannot find module firebase"**
→ Corré `npm install` de nuevo

**"Missing env variables"**
→ Verificá que el archivo `.env` exista y tenga todos los valores

**"Permission denied" en Firestore**
→ Verificá que subiste las reglas con `firebase deploy --only firestore:rules`

**El admin pide contraseña y no entra**
→ Verificá que creaste el usuario en Firebase Authentication (paso 4.4)

---

## 🧹 Convenciones de código

- Indentación: **4 espacios** (configurado en `.editorconfig` y `.vscode/settings.json`).
- Estilos: una sola paleta de marca (verde oscuro / crema / dorado) y dos tipografías (Oswald + Nunito Sans).
- Tipos: `pnpm exec astro check` antes de publicar.

---

*Hecho con 🍔 para Rubis Hamburguesas*

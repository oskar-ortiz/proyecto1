# Proyecto 1 - Premium Events Section

Una aplicación web moderna built con **Next.js 15** y **Tailwind CSS** que presenta una sección de eventos elegante y Premium.

## 🎨 Características

✨ **Diseño Premium**
- Interfaz oscura y elegante con gradientes sofisticados
- Animaciones fluidas y transiciones suaves
- Efectos hover impresionantes
- Responsive design optimizado para todos los dispositivos

🎬 **Sección de Eventos**
- 4 tarjetas de eventos con diseño horizontal
- Bloques bien definidos: fecha/hora, contenido, acción
- Iconos emoji personalizados por evento
- Colores personalizados para cada evento (gradientes)

⚡ **Interactividad**
- Toggle "Add to calendar" con feedback visual
- Contador de eventos añadidos
- Animaciones CSS utilizando Tailwind
- Botones con escalado en hover

🔤 **Tipografía**
- Google Font **Poppins** integrada
- Múltiples pesos (400, 500, 600, 700)
- Excelente legibilidad y contraste

## 🚀 Stack Tecnológico

- **Next.js 15** - React framework moderno
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS
- **Google Fonts** - Poppins
- **Node.js** - Runtime

## 📋 Requisitos

- Node.js 18+ o superior
- npm o yarn

## 📦 Instalación

```bash
# Clonar el repositorio
git clone https://github.com/oskar-ortiz/proyecto1.git
cd proyecto1

# Instalar dependencias
npm install
# o
yarn install
```

## 🏃 Ejecutar desarrollo

```bash
npm run dev
# o
yarn dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## 🔨 Build para producción

```bash
npm run build
npm run start
# o
yarn build
yarn start
```

## 📁 Estructura del proyecto

```
proyecto1/
├── app/
│   ├── components/
│   │   └── Events.tsx          # Componente principal de eventos
│   ├── layout.tsx              # Layout base
│   ├── page.tsx                # Página principal
│   └── globals.css             # Estilos globales
├── public/                     # Archivos estáticos
├── package.json                # Dependencias
├── tsconfig.json               # Configuración TypeScript
├── next.config.ts              # Configuración Next.js
└── tailwind.config.js          # Configuración Tailwind
```

## 🎯 Componente Events

El archivo `app/components/Events.tsx` contiene:

- **Interface Event**: Tipado de datos de eventos
- **Array de eventos**: 4 eventos de ejemplo
- **Hooks**: useState para manejar estado de eventos añadidos
- **JSX Premium**: Estructura HTML limpia y semántica

### Características de cada tarjeta:

| Sección | Descripción |
|---------|------------|
| **Izquierda** | Fecha y hora con gradiente personalizado |
| **Centro** | Título, icono y descripción del evento |
| **Derecha** | Botón para añadir a calendario con feedback |

## 🎨 Paleta de colores

- **Blue**: Bergen International Film Festival
- **Purple**: Wool week
- **Orange**: Light park at Bergenhus Fortress
- **Green**: Gingerbread City 2021

## ✨ Efectos visuales

- Fondos animados (blur elements)
- Gradient overlays en hover
- Transiciones suaves (duration-300 a duration-500)
- Bottom accent line en hover
- Scale effect en botones
- Backdrop blur en badges

## 📱 Responsive

La aplicación es completamente responsive:
- **Mobile**: Optimizado para pantallas pequeñas
- **Tablet**: Ajustes intermedios
- **Desktop**: Experiencia completa con efectos

## 🔐 Código limpio

- TypeScript para type safety
- Componentes bien organizados
- Variables y funciones con nombres descriptivos
- Sin clases Tailwind innecesarias
- Comentarios claros

## 🚀 Deployment

Puedes desplegar fácilmente a **Vercel**:

```bash
npm install -g vercel
vercel
```

O en cualquier plataforma que soporte Next.js.

## 📝 License

Este proyecto es de código abierto.

## 👨‍💻 Autor

**Oskar Ortiz**

---

**Hecho con ❤️ usando Next.js y Tailwind CSS**

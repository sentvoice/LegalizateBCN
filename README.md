# Legalizate Abogados — Especialistas en Extranjería Barcelona

> **Despacho de abogados especializado en derecho de extranjería e inmigración en Barcelona**

## 🚀 Características

- **Navy & Gold Design**: Identidad visual profesional con colores corporativos azul marino y dorado
- **Velocity Hero**: Efecto parallax 3D con términos legales flotantes
- **Sticky Stacking Cards**: Presentación premium de servicios
- **Team Section**: Sección de equipo profesional
- **Comparison Tool**: Comparativa tradicional vs. servicio premium
- **Performance Scanner**: Auditoría de status legal con IA
- **Contact Form**: Formulario de contacto integrado
- **Sub-500ms Load Time**: Optimizado para PageSpeed 95+

## 🛠 Tech Stack

- **Framework**: React Router 7 (Remix evolution)
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion
- **TypeScript**: Full type safety
- **Build Tool**: Vite con Terser & LightningCSS

## 📦 Installation

Install the dependencies:

```bash
npm install
```

### Development

Start the development server with HMR:

```bash
npm run dev
```

Your application will be available at `http://localhost:5173`.

## Building for Production

Create a production build:

```bash
npm run build
```

## Deployment

### Docker Deployment

To build and run using Docker:

```bash
docker build -t my-app .

# Run the container
docker run -p 3000:3000 my-app
```

The containerized application can be deployed to any platform that supports Docker, including:

- AWS ECS
- Google Cloud Run
- Azure Container Apps
- Digital Ocean App Platform
- Fly.io
- Railway

### DIY Deployment

If you're familiar with deploying Node applications, the built-in app server is production-ready.

Make sure to deploy the output of `npm run build`

```
├── package.json
├── package-lock.json (or pnpm-lock.yaml, or bun.lockb)
├── build/
│   ├── client/    # Static assets
│   └── server/    # Server-side code
```

## Styling

This template comes with [Tailwind CSS](https://tailwindcss.com/) already configured for a simple default starting experience. You can use whatever CSS framework you prefer.

---

Built with ❤️ using React Router.

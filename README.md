# Guía de matrícula 2027 — DMI Icesi

Guía web para que los estudiantes de Diseño de Medios Interactivos resuelvan sus dudas de matrícula sin tener que escribir por todos los canales.

Cada estudiante elige su caso (primer semestre, antiguo o readmitido) y ve solo las fechas que le tocan: calendario, cuenta regresiva, línea de tiempo y preguntas frecuentes con enlace directo para compartir por WhatsApp.

## Correr el proyecto

```bash
npm install
npm run dev
```

## Fechas

Todas salen de las Resoluciones de Rectoría 1750 (2027-1) y 1751 (2027-2) de 2026. Se editan en `src/data/fechas.ts` y las preguntas en `src/data/preguntas.ts`.

## Pendiente antes de publicar

- Canal oficial para casos especiales.
- Inicio de clases de primer semestre.
- Fecha de pago sin recargo 2027-1.
- Matrícula de readmitidos en 2027-1.

## Estructura

```txt
src/
  App.tsx
  styles.css
  components/
    Calendario.tsx
    Preguntas.tsx
  data/
    fechas.ts
    preguntas.ts
  lib/
    ics.ts
```

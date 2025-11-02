# 🥗 Calorie Tracker

![React](https://img.shields.io/badge/React-18.2.0-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5.0+-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0+-06B6D4?logo=tailwindcss&logoColor=white)

Una aplicación elegante y responsive para rastrear calorías de comidas y actividades, desarrollada con React, TypeScript y Tailwind CSS.

## ✨ Características

- ➕ **Agregar actividades** - Comidas y ejercicios
- 🗑️ **Eliminar actividades** - Con confirmación visual
- 📊 **Cálculo automático** - Calorías consumidas y quemadas
- 🎯 **Filtrado inteligente** - Por categoría (comida/ejercicio)
- 💾 **Persistencia local** - Datos guardados en localStorage
- 📱 **Diseño responsive** - Optimizado para todos los dispositivos

## 🛠️ Stack Tecnológico

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS
- **Build Tool**: Vite
- **State Management**: React Hooks (useReducer, useMemo)
- **Icons**: Lucide React

## 🎯 Hooks de React Implementados

### `useReducer`
- Gestión compleja del estado de actividades
- Acciones para agregar, eliminar y reiniciar
- Lógica centralizada y predecible

### `useMemo` 
- Optimización de cálculos de calorías totales
- Memoización de valores derivados
- Mejora de performance en re-renders

## 🚀 Instalación y Uso

```bash
# Clonar el repositorio
git clone https://github.com/tu-usuario/calorie-tracker.git

# Navegar al directorio
cd calorie-tracker

# Instalar dependencias
pnpm install

# Ejecutar en modo desarrollo
pnpm dev

# Build para producción
pnpm build

# Preview del build
pnpm preview
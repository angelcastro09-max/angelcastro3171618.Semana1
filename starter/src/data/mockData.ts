import { Item } from '../types';

export const MOCK_ITEMS: Item[] = [
  {
    id: '1',
    name: 'Juan Pérez',
    subtitle: 'Estudiante de cocina italiana',
    imageUri: 'https://picsum.photos/seed/student/300/200',
    category: 'Student',
    description: 'Aprendiendo técnicas básicas de cocina'
  },
  {
    id: '2',
    name: 'Pasta Carbonara',
    subtitle: 'Receta italiana clásica',
    imageUri: 'https://picsum.photos/seed/recipe/300/200',
    category: 'Recipe',
    description: 'Preparación tradicional con huevo, queso y panceta'
  },
  {
    id: '3',
    name: 'Clase de Repostería',
    subtitle: 'Postres y pasteles',
    imageUri: 'https://picsum.photos/seed/class/300/200',
    category: 'Class',
    description: 'Aprende a preparar postres deliciosos'
  },
  {
    id: '4',
    name: 'Chef Gordon',
    subtitle: 'Chef profesional',
    imageUri: 'https://picsum.photos/seed/chef/300/200',
    category: 'Chef',
    description: 'Especialista en cocina gourmet'
  },
];
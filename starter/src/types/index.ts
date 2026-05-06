export interface Item {
  id: string;
  name: string;
  imageUri: string;

  // Adaptado a Escuela de Cocina
  category: "Student" | "Recipe" | "Class" | "Chef";

  description: string;

  subtitle: string; // lo usamos como info adicional
}
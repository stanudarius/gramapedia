import dilemmaCategories from "@/content/dilemma-categories.json";

type DilemmaCategory = { slug: string; name: string; description: string };

export function getDilemmaCategories(): DilemmaCategory[] {
  return dilemmaCategories;
}

export function getDilemmaCategory(slug: string): DilemmaCategory | undefined {
  return dilemmaCategories.find((category) => category.slug === slug);
}

export function getDilemmaCategoryPath(name: string): string {
  const category = dilemmaCategories.find((item) => item.name === name);
  if (!category) throw new Error(`Unknown dilemma category: ${name}`);
  return `/dileme/categorie/${category.slug}/`;
}

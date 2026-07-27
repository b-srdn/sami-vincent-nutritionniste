import type { MetadataRoute } from "next";

// Maquette de démonstration : praticien et coordonnées fictifs, donc pas d'indexation.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", disallow: "/" },
  };
}

import { LuBookOpen, LuDumbbell, LuShoppingBag, LuUtensils } from "react-icons/lu";

// Groups tags for the filter. A new tag works without being listed here, but it
// only appears under "All" until it's added to a category.
export const CATEGORIES = [
  {
    name: "Study",
    icon: LuBookOpen,
    tags: [
      "study", "quiet", "group study", "library", "lounge", "commuter",
      "computers", "outlets", "printing", "kitchen",
    ],
  },
  {
    name: "Food & drink",
    icon: LuUtensils,
    tags: [
      "dining dollars", "dining hall", "restaurant", "cafe", "market", "groceries",
      "snacks", "drinks", "coffee", "boba", "smoothies", "breakfast", "bakery",
      "dessert", "salads", "sandwiches", "pizza", "burgers", "wings", "bbq",
      "noodles", "poke", "sushi", "asian", "chinese", "thai", "indian", "mexican",
      "mediterranean", "african", "caribbean", "halal", "vegetarian",
    ],
  },
  {
    name: "Shops & services",
    icon: LuShoppingBag,
    tags: [
      "shopping", "essentials", "pharmacy", "books", "school supplies", "mail",
      "banking", "bike repair",
    ],
  },
  {
    name: "Recreation",
    icon: LuDumbbell,
    tags: ["recreation", "gym", "climbing", "outdoor gear", "gaming"],
  },
];

/**
 * Lists the tags used by some places, most common first.
 *
 * @param {Object[]} places
 * @returns {string[]} Each tag once.
 */
export function getTagsByPopularity(places) {
  const counts = new Map();
  for (const tag of places.flatMap((place) => place.tags)) {
    counts.set(tag, (counts.get(tag) ?? 0) + 1);
  }
  return [...counts.keys()].sort(
    (a, b) => counts.get(b) - counts.get(a) || a.localeCompare(b)
  );
}

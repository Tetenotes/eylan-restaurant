export const siteConfig = {
  name: "Eylan",
  legalName: "Eylan Restaurant",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://eylanrestaurant.com",
  description:
    "Discover Eylan, a contemporary dining experience. Explore the menu, learn about the restaurant, and plan your visit.",
  // Set this to the exact OpenTable URL supplied by the restaurant team.
  reservationUrl: process.env.NEXT_PUBLIC_OPENTABLE_URL || ""
};

export const navigation = [
  { label: "Our story", href: "/about" },
  { label: "Menu", href: "/menu" },
  { label: "Private dining", href: "/private-dining" },
  { label: "Visit", href: "/visit" }
];

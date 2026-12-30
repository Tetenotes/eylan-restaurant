
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "Explore Eylan's seasonal dining menu, featuring thoughtfully prepared dishes and fresh ingredients.",
};

const menuSections = [
  {
    title: "To begin",
    subtitle: "A little something to start.",
    dishes: [
      {
        name: "Burrata",
        description:
          "Heirloom tomatoes, stone fruit, basil oil, grilled sourdough.",
        price: "$19",
        image:
          "https://images.unsplash.com/photo-1608039829572-78524f79c4c7?auto=format&fit=crop&w=1000&q=85",
        alt: "Burrata served with tomatoes and fresh herbs",
      },
      {
        name: "Hamachi Crudo",
        description:
          "Yellowtail, citrus, cucumber, chili oil, sea salt.",
        price: "$24",
        image:
          "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=1000&q=85",
        alt: "Fresh seafood crudo presented on a plate",
      },
      {
        name: "Wild Mushroom Toast",
        description:
          "Seasonal mushrooms, whipped ricotta, thyme, toasted country bread.",
        price: "$18",
        image:
          "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1000&q=85",
        alt: "Artisan toast with a savory topping",
      },
    ],
  },
  {
    title: "Main courses",
    subtitle: "Made to be remembered.",
    dishes: [
      {
        name: "Roasted Salmon",
        description:
          "Market vegetables, herb butter, lemon, crispy potatoes.",
        price: "$36",
        image:
          "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=1000&q=85",
        alt: "Roasted salmon served with vegetables",
      },
      {
        name: "Filet Mignon",
        description:
          "Grilled beef tenderloin, potato purée, seasonal greens, red wine jus.",
        price: "$58",
        image:
          "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=1000&q=85",
        alt: "Grilled steak served as a fine dining main course",
      },
      {
        name: "Wild Mushroom Risotto",
        description:
          "Arborio rice, roasted mushrooms, parmesan, fresh herbs.",
        price: "$32",
        image:
          "https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=1000&q=85",
        alt: "Creamy mushroom risotto",
      },
    ],
  },
  {
    title: "Something sweet",
    subtitle: "Leave room for dessert.",
    dishes: [
      {
        name: "Chocolate Fondant",
        description:
          "Warm chocolate cake, vanilla bean ice cream, seasonal berries.",
        price: "$16",
        image:
          "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=1000&q=85",
        alt: "Rich chocolate dessert",
      },
      {
        name: "Vanilla Panna Cotta",
        description:
          "Vanilla cream, berry compote, fresh seasonal fruit.",
        price: "$15",
        image:
          "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=1000&q=85",
        alt: "Panna cotta with fruit",
      },
      {
        name: "Seasonal Fruit Tart",
        description:
          "Buttery pastry, vanilla crème, fresh market fruit.",
        price: "$15",
        image:
          "https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&w=1000&q=85",
        alt: "Fruit tart topped with fresh fruit",
      },
    ],
  },
];

export default function MenuPage() {
  return (
    <>
      <section className="menu-hero">
        <div className="menu-hero-content">
          <p className="eyebrow">A taste of Eylan</p>
          <h1>
            Thoughtful food.
            <br />
            <em>Shared moments.</em>
          </h1>
          <p className="page-intro">
            The seasonal flavors, thoughtfully prepared and made
            for gathering around the table.
          </p>
        </div>
      </section>

      <section className="menu-introduction section-pad">
        <p className="eyebrow">The menu</p>
        <h2 className="display-heading">
          Made with care.
          <br />
          <em>Served with intention.</em>
        </h2>
        <p className="body-copy">
          Explore a selection of dishes inspired by fresh ingredients,
          considered preparation, and the pleasure of dining together.
        </p>
        <p className="menu-disclaimer">
          Sample menu for website presentation. Dishes, ingredients, and
          prices are subject to change and should be confirmed with the
          restaurant.
        </p>
      </section>

      {menuSections.map((section, sectionIndex) => (
        <section className="menu-section section-pad" key={section.title}>
          <div className="menu-section-heading">
            <div>
              <p className="eyebrow">
                {String(sectionIndex + 1).padStart(2, "0")} / Eylan menu
              </p>
              <h2 className="display-heading">{section.title}</h2>
              <p className="body-copy">{section.subtitle}</p>
            </div>
          </div>

          <div className="menu-grid">
            {section.dishes.map((dish) => (
              <article className="menu-card" key={dish.name}>
                <div className="menu-card-image">
                  <img
                    src={dish.image}
                    alt={dish.alt}
                    loading="lazy"
                  />
                </div>

                <div className="menu-card-details">
                  <div className="menu-card-title">
                    <h3>{dish.name}</h3>
                    <span>{dish.price}</span>
                  </div>
                  <p>{dish.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      ))}

      <section className="menu-bottom section-pad">
        <div>
          <p className="eyebrow">Join us at the table</p>
          <h2 className="display-heading">
            Good food.
            <br />
            <em>Good company.</em>
          </h2>
          <p className="body-copy">
            Make an occasion of it. We look forward to welcoming you.
          </p>
          <Link href="/reservations" className="button button-dark">
            Reserve a table <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}

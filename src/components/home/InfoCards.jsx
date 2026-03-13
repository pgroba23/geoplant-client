import { Link } from "react-router-dom";
import { Users, Leaf, Mail } from "lucide-react";
import useScrollReveal from "@/hooks/useScrollReveal";

const cards = [
  {
    icon: Users,
    title: "Quiénes Somos",
    description:
      "Somos un vivero mayorista con más de 20 años de experiencia en la producción de plantines de calidad.",
    link: "/quienes-somos",
    linkText: "Conocenos",
    image: "/images/home-foto1.jpg",
  },
  {
    icon: Leaf,
    title: "Productos",
    description:
      "Más de 145 variedades de plantines florales, aromáticas, hortícolas y ornamentales.",
    link: "/productos",
    linkText: "Ver catálogo",
    image: "/images/home-foto2.jpg",
  },
  {
    icon: Mail,
    title: "Contacto",
    description:
      "Hacé tu consulta o pedido. Realizamos envíos a todo el país con el mayor cuidado.",
    link: "/contacto",
    linkText: "Escribinos",
    image: "/images/home-foto3.jpg",
  },
];

export default function InfoCards() {
  const ref = useScrollReveal();

  return (
    <section className="py-16 bg-white">
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center mb-12 text-foreground">
          Bienvenidos a <span className="text-primary">Geoplant</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card) => (
            <div
              key={card.title}
              className="group rounded-xl overflow-hidden border border-border shadow-sm hover:shadow-lg transition-shadow"
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={card.image}
                  alt={card.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <card.icon size={22} className="text-primary" />
                  <h3 className="text-xl font-semibold text-foreground">
                    {card.title}
                  </h3>
                </div>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                  {card.description}
                </p>
                <Link
                  to={card.link}
                  className="inline-flex items-center text-sm font-medium text-primary hover:text-primary/80 transition-colors"
                >
                  {card.linkText} →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { Sprout, Truck, FlaskConical, Flower2 } from "lucide-react";
import useScrollReveal from "@/hooks/useScrollReveal";

const services = [
  {
    icon: Sprout,
    title: "Siembra y Producción",
    description:
      "Producción propia de plantines en bandejas de 200 y 288 alvéolos.",
    image: "/images/servicios-img450x300-1.jpg",
  },
  {
    icon: FlaskConical,
    title: "Esquejes y Gajos",
    description: "Propagación vegetativa de variedades ornamentales y nativas.",
    image: "/images/servicios-img450x300-2.jpg",
  },
  {
    icon: Flower2,
    title: "Variedad de Especies",
    description: "Florales, aromáticas, hortícolas, perennes, cactus y crasas.",
    image: "/images/servicios-img450x300-3.jpg",
  },
  {
    icon: Truck,
    title: "Envíos Nacionales",
    description: "Distribución a todo el país con embalaje profesional.",
    image: "/images/servicios-img450x300-4.jpg",
  },
];

export default function ServicesGallery() {
  const ref = useScrollReveal();

  return (
    <section className="py-16 bg-secondary">
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center mb-4 text-foreground">
          Nuestros <span className="text-primary">Servicios</span>
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Ofrecemos una amplia gama de servicios para productores, viveros y
          paisajistas de todo el país.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => (
            <div
              key={service.title}
              className="group bg-white rounded-xl overflow-hidden border border-border shadow-sm hover:shadow-lg transition-shadow"
            >
              <div className="h-40 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                />
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 mb-2">
                  <service.icon size={20} className="text-primary" />
                  <h3 className="font-semibold text-foreground">
                    {service.title}
                  </h3>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

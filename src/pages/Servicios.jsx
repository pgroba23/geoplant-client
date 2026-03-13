import { Sprout, Truck, PackageCheck, Headset } from "lucide-react";

const services = [
  {
    icon: Sprout,
    title: "Siembra en Almácigo y Plugs",
    description:
      "Somos expertos en la siembra en almácigos y plugs. Contamos y cumplimos con los procesos de calidad que garantizan un producto de excelencia.",
    image: "/images/servicios-lugs-500x300.jpg",
  },
  {
    icon: Truck,
    title: "Distribución Propia en Todo el AMBA",
    description:
      "Contamos con los medios que usted requiere para que su pedido llegue en tiempo, forma y condiciones excelentes.",
    image: "/images/servicios-lugs2-500x300.jpg",
  },
  {
    icon: PackageCheck,
    title: "Despacho a Todo el País",
    description:
      "Despacho de mercadería hasta los expresos con llegada a todo el país. También realizamos envíos al exterior.",
    image: "/images/servicios-img450x300-3.jpg",
  },
  {
    icon: Headset,
    title: "Asesoramiento Técnico",
    description:
      "Brindamos asesoramiento técnico a nuestros clientes para optimizar el cultivo y producción de plantas.",
    image: "/images/servicios-img450x300-4.jpg",
  },
];

export default function Servicios() {
  return (
    <>
      {/* Banner */}
      <section className="bg-primary py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold text-white">Servicios</h1>
          <p className="text-white/80 mt-2">
            Todo lo necesario para viveros productores de plantas en maceta y
            flores de corte
          </p>
        </div>
      </section>

      {/* Highlight */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
            <div className="md:col-span-1">
              <img
                src="/images/img-envios.jpg"
                alt="Sembrados en plugs"
                className="w-full rounded-xl shadow-md mb-4"
              />
              <h3 className="text-lg font-bold text-primary mb-2">
                Sembrados en Plugs y Almácigos
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Realizamos sembrados en <strong>PLUGS</strong> y{" "}
                <strong>ALMÁCIGOS</strong> utilizando una mezcla propia de
                sustrato que garantiza un plantín sano y de mayor calidad.
              </p>
            </div>

            <div className="md:col-span-2">
              <h2 className="text-2xl font-bold text-primary mb-2">
                Servicios
              </h2>
              <p className="text-sm text-muted-foreground italic mb-8">
                Cuente con nuestro expertise
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {services.map((service) => (
                  <div
                    key={service.title}
                    className="group rounded-xl overflow-hidden border border-border bg-white shadow-sm hover:shadow-lg transition-shadow"
                  >
                    <div className="h-44 overflow-hidden">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-5">
                      <div className="flex items-center gap-2 mb-2">
                        <service.icon
                          size={20}
                          className="text-primary shrink-0"
                        />
                        <h3 className="font-semibold text-foreground text-sm">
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
          </div>
        </div>
      </section>
    </>
  );
}

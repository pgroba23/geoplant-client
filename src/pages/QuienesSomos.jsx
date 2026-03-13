import { Target, Heart, Eye } from "lucide-react";

const values = [
  {
    icon: Target,
    title: "Misión",
    text: "Producir y comercializar semillas, plantines y esquejes de calidad para abastecer a nuestros clientes.",
  },
  {
    icon: Heart,
    title: "Valores",
    text: "Compromiso grupal de todos los que hacemos GEOPLANT en lograr excelencia en nuestros productos trabajando en un ambiente cordial.",
  },
  {
    icon: Eye,
    title: "Visión",
    text: "Ser líderes del mercado a través de la constante inversión en tecnología y capacitación de nuestros empleados.",
  },
];

export default function QuienesSomos() {
  return (
    <>
      {/* Banner */}
      <section className="bg-primary py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold text-white">Quiénes Somos</h1>
        </div>
      </section>

      {/* Intro + Values */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
            {/* Left: image + description */}
            <div>
              <img
                src="/images/quienes-600x280.jpg"
                alt="Geoplant vivero"
                className="w-full rounded-xl shadow-md mb-6"
              />
              <h2 className="text-2xl font-bold text-primary mb-4">
                Quiénes Somos
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Somos una empresa productora de plantines en plugs, con una
                amplia oferta de variedades, orientados exclusivamente a atender
                las necesidades de los viveros mayoristas productores de
                plantas.
              </p>
            </div>

            {/* Right: Mission, Values, Vision */}
            <div className="space-y-6">
              {values.map((item) => (
                <div
                  key={item.title}
                  className="p-6 rounded-xl border border-border bg-white shadow-sm"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <item.icon size={22} className="text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* History */}
      <section className="py-16 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="/images/quienes-760x450.jpg"
                alt="Historia Geoplant"
                className="w-full rounded-xl shadow-md"
              />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-primary mb-2">Historia</h2>
              <p className="text-sm text-muted-foreground italic mb-4">
                Conozca nuestro origen
              </p>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  En el año 2004 comenzamos este proyecto de producir plugs de
                  plantines florales con el desafío de destacarnos en el rubro
                  por calidad y servicio.
                </p>
                <p>
                  Con el tiempo, y la experiencia conseguida fuimos
                  consolidándonos como una buena alternativa dentro del mercado,
                  logrando un rápido crecimiento apoyados en la confianza de los
                  clientes y el compromiso de nuestros empleados. Esto nos animó
                  a desarrollar un nuevo establecimiento, pensando en seguir
                  mejorando las condiciones generales del cultivo, tanto
                  laborales como productivas, incorporando tecnología y
                  capacitación.
                </p>
                <p>
                  En la actualidad ampliamos la oferta de productos ofreciendo
                  además de florales, plugs de aromáticas, esquejes, nativas y
                  hortalizas, que llegan a todos los rincones del país.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

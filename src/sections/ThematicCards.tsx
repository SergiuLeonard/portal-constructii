import { 
  FileText, 
  ClipboardCheck, 
  Settings, 
  HardHat,
  Users,
  CheckCircle,
  Cpu,
  Calculator,
  ArrowRight
} from 'lucide-react';

interface ThematicCardsProps {
  scrollToSection: (sectionId: string) => void;
}

const cards = [
  {
    id: 'legislatie',
    title: 'Legislație',
    description: 'Codul Construcțiilor, legi, ordonanțe și normative tehnice. Eurocoduri și standardizare.',
    icon: FileText,
    color: '#0066FF',
    bgColor: 'bg-blue-50 dark:bg-blue-900/20',
  },
  {
    id: 'avize',
    title: 'Avize și Autorizații',
    description: 'Certificat de urbanism, avize obligatorii, autorizații de construire și demolare.',
    icon: ClipboardCheck,
    color: '#00CC99',
    bgColor: 'bg-emerald-50 dark:bg-emerald-900/20',
  },
  {
    id: 'proiectare',
    title: 'Proiectare',
    description: 'Studii de fezabilitate, PAC/DTAC, proiect tehnic, detalii de execuție și caiete de sarcini.',
    icon: Settings,
    color: '#7B2CBF',
    bgColor: 'bg-violet-50 dark:bg-violet-900/20',
  },
  {
    id: 'executie',
    title: 'Execuție',
    description: 'Organizare șantier, lucrări structurale, instalații tehnico-sanitare și electrice.',
    icon: HardHat,
    color: '#FF6B35',
    bgColor: 'bg-orange-50 dark:bg-orange-900/20',
  },
  {
    id: 'management',
    title: 'Management',
    description: 'Contracte de antrepriză, subcontractare, management financiar și finanțări europene.',
    icon: Users,
    color: '#0066FF',
    bgColor: 'bg-blue-50 dark:bg-blue-900/20',
  },
  {
    id: 'receptie',
    title: 'Recepție',
    description: 'Proceduri de recepție, perioade de garanție, decada de răspundere și asigurări.',
    icon: CheckCircle,
    color: '#00CC99',
    bgColor: 'bg-emerald-50 dark:bg-emerald-900/20',
  },
  {
    id: 'instrumente',
    title: 'Instrumente Informatice',
    description: 'BIM, CAD, software de calcul, realitate virtuală, AI și viitorul AGI în construcții.',
    icon: Cpu,
    color: '#7B2CBF',
    bgColor: 'bg-violet-50 dark:bg-violet-900/20',
  },
  {
    id: 'resurse',
    title: 'Resurse',
    description: 'Calculatoare tehnice, bibliotecă de normative, formulare și știri legislative.',
    icon: Calculator,
    color: '#FF6B35',
    bgColor: 'bg-orange-50 dark:bg-orange-900/20',
  },
];

export function ThematicCards({ scrollToSection }: ThematicCardsProps) {
  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Explorează domeniile principale
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Portalul acoperă întregul ciclu de viață al unui proiect de construcții, 
            de la legislație până la recepție și mentenanță.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <button
                key={card.id}
                onClick={() => scrollToSection(card.id)}
                className={`group relative bg-white dark:bg-gray-800 rounded-xl p-6 text-left shadow-md card-hover border-2 border-transparent hover:border-[${card.color}] transition-all duration-300`}
                style={{ '--hover-color': card.color } as React.CSSProperties}
              >
                {/* Icon */}
                <div 
                  className={`w-14 h-14 rounded-xl ${card.bgColor} flex items-center justify-center mb-4 icon-hover`}
                >
                  <Icon 
                    className="w-7 h-7 transition-colors"
                    style={{ color: card.color }}
                  />
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                  {card.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-4">
                  {card.description}
                </p>

                {/* Link */}
                <div 
                  className="flex items-center text-sm font-medium link-underline"
                  style={{ color: card.color }}
                >
                  Explorează
                  <ArrowRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
                </div>

                {/* Hover border effect */}
                <div 
                  className="absolute inset-0 rounded-xl border-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                  style={{ borderColor: card.color }}
                />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

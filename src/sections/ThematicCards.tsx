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
    color: '#3B82F6', // blue-500
    borderColor: 'border-blue-500/50',
    glowColor: 'shadow-blue-500/20',
  },
  {
    id: 'avize',
    title: 'Avize și Autorizații',
    description: 'Certificat de urbanism, avize obligatorii, autorizații de construire și demolare.',
    icon: ClipboardCheck,
    color: '#10B981', // emerald-500
    borderColor: 'border-emerald-500/50',
    glowColor: 'shadow-emerald-500/20',
  },
  {
    id: 'proiectare',
    title: 'Proiectare',
    description: 'Studii de fezabilitate, PAC/DTAC, proiect tehnic, detalii de execuție și caiete de sarcini.',
    icon: Settings,
    color: '#8B5CF6', // violet-500
    borderColor: 'border-violet-500/50',
    glowColor: 'shadow-violet-500/20',
  },
  {
    id: 'executie',
    title: 'Execuție',
    description: 'Organizare șantier, lucrări structurale, instalații tehnico-sanitare și electrice.',
    icon: HardHat,
    color: '#F97316', // orange-500
    borderColor: 'border-orange-500/50',
    glowColor: 'shadow-orange-500/20',
  },
  {
    id: 'management',
    title: 'Management',
    description: 'Contracte de antrepriză, subcontractare, management financiar și finanțări europene.',
    icon: Users,
    color: '#3B82F6', // blue-500
    borderColor: 'border-blue-500/50',
    glowColor: 'shadow-blue-500/20',
  },
  {
    id: 'receptie',
    title: 'Recepție',
    description: 'Proceduri de recepție, perioade de garanție, decada de răspundere și asigurări.',
    icon: CheckCircle,
    color: '#10B981', // emerald-500
    borderColor: 'border-emerald-500/50',
    glowColor: 'shadow-emerald-500/20',
  },
  {
    id: 'instrumente',
    title: 'Instrumente Informatice',
    description: 'BIM, CAD, software de calcul, realitate virtuală, AI și viitorul AGI în construcții.',
    icon: Cpu,
    color: '#8B5CF6', // violet-500
    borderColor: 'border-violet-500/50',
    glowColor: 'shadow-violet-500/20',
  },
  {
    id: 'resurse',
    title: 'Resurse',
    description: 'Calculatoare tehnice, bibliotecă de normative, formulare și știri legislative.',
    icon: Calculator,
    color: '#F97316', // orange-500
    borderColor: 'border-orange-500/50',
    glowColor: 'shadow-orange-500/20',
  },
];

export function ThematicCards({ scrollToSection }: ThematicCardsProps) {
  return (
        <section className="py-20 bg-gradient-to-b from-slate-100 via-gray-50 to-slate-200 relative overflow-hidden">
      {/* Halo effect alb/gri în spate */}
      <div className="absolute inset-0 bg-gradient-to-tr from-white/80 via-blue-50/30 to-purple-50/30 pointer-events-none" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-white/60 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gray-200/60 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-100/20 rounded-full blur-3xl pointer-events-none" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header - text dark pe fundal deschis */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
            Explorează domeniile principale
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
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
                className={`group relative bg-gray-900/90 backdrop-blur-md rounded-2xl p-6 text-left border ${card.borderColor} shadow-[0_4px_20px_rgba(0,0,0,0.2)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.3),0_0_20px_${card.color}40] transition-all duration-300 overflow-hidden hover:scale-[1.02]`}
              >
                {/* Gradient subtil pe card la hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                
                {/* Border glow */}
                <div className={`absolute inset-0 rounded-2xl border ${card.borderColor} opacity-60 group-hover:opacity-100 group-hover:shadow-[0_0_15px_currentColor] transition-all duration-300`} style={{ color: card.color }} />

                {/* Icon container dark */}
                <div className="relative w-14 h-14 rounded-xl bg-gray-800 border border-gray-700 flex items-center justify-center mb-4 group-hover:border-current transition-colors duration-300" style={{ color: card.color }}>
                  <Icon 
                    className="w-7 h-7 transition-transform group-hover:scale-110 drop-shadow-[0_0_8px_currentColor]"
                    style={{ color: card.color }}
                  />
                </div>

                {/* Title - ALB pe card dark */}
                <h3 className="relative text-xl font-bold text-white mb-2">
                  {card.title}
                </h3>

                {/* Description - GRI DESCHIS pe card dark */}
                <p className="relative text-gray-400 text-sm leading-relaxed mb-4">
                  {card.description}
                </p>

                {/* Link colorat */}
                <div 
                  className="relative flex items-center text-sm font-medium transition-all group-hover:translate-x-1"
                  style={{ color: card.color }}
                >
                  Explorează
                  <ArrowRight className="w-4 h-4 ml-1 drop-shadow-[0_0_5px_currentColor]" />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
    );
}
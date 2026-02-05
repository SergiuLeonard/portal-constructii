import { 
  FileText, 
  Scale, 
  Building,
  BookOpen,
  Info
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

interface LawCardProps {
  title: string;
  number: string;
  year: string;
  description: string;
  details: string[];
  color: string;
}

function LawCard({ title, number, year, description, details, color }: LawCardProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md border-l-4" style={{ borderLeftColor: color }}>
      <div className="flex items-start justify-between mb-4">
        <div>
          <Badge 
            className="mb-2"
            style={{ backgroundColor: `${color}20`, color: color, borderColor: color }}
            variant="outline"
          >
            Legea nr. {number}/{year}
          </Badge>
          <h3 className="text-lg font-bold text-gray-900 dark:text-white">{title}</h3>
        </div>
        <Scale className="w-5 h-5 text-gray-400" />
      </div>
      <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">{description}</p>
      <ul className="space-y-2">
        {details.map((detail, index) => (
          <li key={index} className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300">
            <div className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" style={{ backgroundColor: color }} />
            {detail}
          </li>
        ))}
      </ul>
    </div>
  );
}

const eurocoduri = [
  { cod: 'SR EN 1990', domeniu: 'Baze de calcul structural', documente: 'Anexa Națională, Ghid de aplicare' },
  { cod: 'SR EN 1991', domeniu: 'Acțiuni asupra structurilor', documente: '1-1: Densități, greutăți proprii; 1-2: Incendiu; 1-3: Zăpadă; 1-4: Vânt' },
  { cod: 'SR EN 1992', domeniu: 'Proiectarea structurilor de beton', documente: 'Partea 1-1: reguli generale; 1-2: proiectare la incendiu; 2: poduri' },
  { cod: 'SR EN 1993', domeniu: 'Proiectarea structurilor de oțel', documente: '20 de părți pentru diverse elemente și tipuri de structuri' },
  { cod: 'SR EN 1994', domeniu: 'Structuri compuse oțel-beton', documente: '1-1: reguli generale; 1-2: proiectare la incendiu; 2: poduri' },
  { cod: 'SR EN 1995', domeniu: 'Proiectarea structurilor de lemn', documente: '1-1: reguli generale; 1-2: proiectare la incendiu; 2: poduri' },
  { cod: 'SR EN 1996', domeniu: 'Proiectarea structurilor de zidărie', documente: '1-1: reguli generale; 1-2: proiectare la incendiu; 2: metode de încercare' },
  { cod: 'SR EN 1997', domeniu: 'Geotehnică', documente: 'Partea 1: reguli generale; 2: încercări; 3: metode observaționale' },
  { cod: 'SR EN 1998', domeniu: 'Proiectarea antiseismică', documente: '6 părți: reguli generale, poduri, turnuri, silozuri, izolare seismică' },
  { cod: 'SR EN 1999', domeniu: 'Proiectarea structurilor de aluminiu', documente: '5 părți pentru diverse tipuri de structuri' },
];

const normativeInstalatii = [
  { cod: 'SR EN 806', descriere: 'Specificații pentru instalații interioare de apă potabilă' },
  { cod: 'SR EN 12502', descriere: 'Protecția coroziunii în instalații de apă' },
  { cod: 'SR EN 60364', descriere: 'Instalații electrice de joasă tensiune' },
  { cod: 'SR EN 50522', descriere: 'Împământarea instalațiilor electrice de înaltă tensiune' },
  { cod: 'SR EN 12828', descriere: 'Instalații de încălzire centrală — Proiectare' },
  { cod: 'SR EN 14336', descriere: 'Instalații de încălzire și răcire cu apă' },
];

export function Legislatie() {
  return (
    <section className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
            <FileText className="w-6 h-6 text-[#0066FF]" />
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
              Legislație și Reglementări
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              Cadru normativ național și european pentru construcții
            </p>
          </div>
        </div>

        {/* Intro text */}
        <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-6 mb-12">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-[#0066FF] mt-0.5 flex-shrink-0" />
            <p className="text-gray-700 dark:text-gray-300">
              Legislația în construcții din România este fundamentată pe <strong>Legea nr. 10/1995</strong> privind calitatea în construcții, 
              completată de o serie de acte normative care reglementează fiecare etapă a procesului de construire, 
              de la autorizare până la recepție și garanție.
            </p>
          </div>
        </div>

        {/* Main laws grid */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
            <Building className="w-6 h-6 text-[#0066FF]" />
            Codul Construcțiilor din România
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <LawCard
              title="Legea privind calitatea în construcții"
              number="10"
              year="1995"
              description="Fundamentul reglementării calității în construcțiile din România, modificată prin Legea 163/2016 pentru transpunerea directivei europene."
              details={[
                'Stabilește 6 cerințe esențiale: rezistență, siguranță la incendiu, igienă, siguranță în exploatare, protecție zgomot, economie de energie',
                'Definește 4 categorii de importanță: A (excepțională), B (deosebită), C (normală), D (redusă)',
                'Perioade de garanție: 5 ani (A, B), 3 ani (C), 1 an (D)',
                'Răspunderea solidară între beneficiar, proiectant și executant',
                'Obligativitatea asigurării construcțiilor conform Legii 260/2008'
              ]}
              color="#0066FF"
            />
            
            <LawCard
              title="Legea privind autorizarea executării lucrărilor de construcții"
              number="50"
              year="1991"
              description="Reglementează procedura de autorizare a construcțiilor în România, completată de Legea 453/2001."
              details={[
                'Autorizația de construire — valabilitate 12 luni, prelungibilă cu încă 12 luni',
                'Procedura în 5 pași: certificat de urbanism → avize → documentație tehnică → verificare → emitere',
                'Căile de atac: contestație (10 zile), plângere prealabilă (30 zile), contencios administrativ',
                'Decizia CCR nr. 643/2024: caracterul obligatoriu al suspendării în caz de contestație'
              ]}
              color="#00CC99"
            />
            
            <LawCard
              title="Legea privind amenajarea teritoriului și urbanismul"
              number="350"
              year="2001"
              description="Constituie cadrul pentru planificarea spațială în România, stabilind ierarhia documentațiilor de urbanism."
              details={[
                'PATN — Plan de Amenajare a Teritoriului Național (Guvern)',
                'PATJ — Plan de Amenajare a Teritoriului Județean (Consiliu județean)',
                'PUG — Plan Urbanistic General (Consiliu local)',
                'PUZ — Plan Urbanistic Zonal (Consiliu local)',
                'PUD — Plan Urbanistic de Detaliu (Primar)',
                'Urbanism participativ și digitalizare'
              ]}
              color="#7B2CBF"
            />
            
            <LawCard
              title="Legea privind performanța energetică a clădirilor"
              number="126"
              year="2020"
              description="Transpunerea Directivei (UE) 2018/844 pentru clădiri cu consum de energie aproape zero (nZEB)."
              details={[
                'Clădiri noi cu destinație publică: nZEB de la 31.12.2020',
                'Toate clădirile noi: nZEB de la 31.12.2021',
                'Certificat energetic obligatoriu la vânzare sau închiriere',
                'Inspecții periodice: încălzire (2 ani), climatizare (5 ani)',
                'Programe de renovare pentru clădiri cu clasă energetică F sau G'
              ]}
              color="#FF6B35"
            />
          </div>
        </div>

        {/* Eurocoduri */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-[#7B2CBF]" />
            Eurocoduri Structurale (SR EN 1990-1999)
          </h3>
          
          <div className="bg-gray-50 dark:bg-gray-800 rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-100 dark:bg-gray-700">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">Eurocod</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">Domeniu</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">Documente asociate</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                  {eurocoduri.map((item, index) => (
                    <tr key={index} className="hover:bg-gray-100 dark:hover:bg-gray-700/50 transition-colors">
                      <td className="px-4 py-3 text-sm font-medium text-[#0066FF]">{item.cod}</td>
                      <td className="px-4 py-3 text-sm text-gray-700 dark:text-gray-300">{item.domeniu}</td>
                      <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-400">{item.documente}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Normative instalatii */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
            <Scale className="w-6 h-6 text-[#00CC99]" />
            Normative pentru Instalații
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {normativeInstalatii.map((item, index) => (
              <div 
                key={index}
                className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm border border-gray-200 dark:border-gray-700 hover:border-[#00CC99] transition-colors"
              >
                <Badge className="mb-2 bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400">
                  {item.cod}
                </Badge>
                <p className="text-sm text-gray-700 dark:text-gray-300">{item.descriere}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Sistem normativ */}
        <div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Sistemul de Normative Tehnice Românești
          </h3>
          
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="np">
              <AccordionTrigger className="text-left">
                <div className="flex items-center gap-3">
                  <Badge className="bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">NP</Badge>
                  <span className="font-semibold">Normativ de proiectare</span>
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <p className="text-gray-600 dark:text-gray-400 mb-2">
                  Exemple: NP 007-97 (structuri), NP 056-02 (instalații electrice)
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-500">
                  <strong>Aplicabilitate:</strong> Obligatoriu — stabilesc reguli tehnice de proiectare 
                  pentru domenii specifice de construcții.
                </p>
              </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="cr">
              <AccordionTrigger className="text-left">
                <div className="flex items-center gap-3">
                  <Badge className="bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-400">CR</Badge>
                  <span className="font-semibold">Cod de proiectare</span>
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <p className="text-gray-600 dark:text-gray-400 mb-2">
                  Exemple: CR 0-2012 (bazele proiectării), CR 1-1-3/2012 (zăpadă)
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-500">
                  <strong>Aplicabilitate:</strong> Obligatoriu — coduri de proiectare cu caracter fundamental.
                </p>
              </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="c">
              <AccordionTrigger className="text-left">
                <div className="flex items-center gap-3">
                  <Badge className="bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400">C</Badge>
                  <span className="font-semibold">Indicație</span>
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <p className="text-gray-600 dark:text-gray-400 mb-2">
                  Exemple: C 107-0/2002 (termotehnică), C 56-85 (canalizări)
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-500">
                  <strong>Aplicabilitate:</strong> Recomandat — oferă îndrumări tehnice fără caracter obligatoriu.
                </p>
              </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="sr">
              <AccordionTrigger className="text-left">
                <div className="flex items-center gap-3">
                  <Badge className="bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400">SR EN</Badge>
                  <span className="font-semibold">Standard european adoptat</span>
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <p className="text-gray-600 dark:text-gray-400 mb-2">
                  Exemple: SR EN 1990-1999 (Eurocoduri), SR EN 806 (instalații de apă)
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-500">
                  <strong>Aplicabilitate:</strong> Obligatoriu cu Anexa Națională — standarde europene adoptate în România.
                </p>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>
    </section>
  );
}

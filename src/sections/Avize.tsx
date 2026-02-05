import { 
  ClipboardCheck, 
  FileCheck,
  AlertTriangle,
  Droplets,
  Zap,
  Flame,
  Landmark,
  Building2,
  Calendar,
  Clock,
  CheckCircle2,
  Info
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const avizeObligatorii = [
  {
    id: 'mediu',
    titlu: 'Avizul de mediu / Acordul de mediu',
    emitent: 'Agenția pentru Protecția Mediului (APM)',
    icon: Droplets,
    color: '#00CC99',
    termen: '35-90 zile',
    cost: '500–5.000 lei',
    etape: [
      'Depunere memoriu de prezentare',
      'Verificare completitudine (5 zile lucrătoare)',
      'Publicare anunț de intenție (20-30 zile)',
      'Consultare publică (20-30 zile)',
      'Emitere decizie (10 zile)'
    ],
    proiecte: [
      'Amenajări teritoriale > 50 ha',
      'Zone de extracție > 25 ha',
      'Drumuri noi > 10 km',
      'Construcții industriale cu anumite capacități',
      'Depozite de deșeuri'
    ]
  },
  {
    id: 'isu',
    titlu: 'Avizul ISU',
    emitent: 'Inspectoratul pentru Situații de Urgență',
    icon: Flame,
    color: '#FF6B35',
    termen: '30-45 zile',
    cost: 'Conform tarifelor ISU',
    etape: [
      'Faza de proiectare: Aviz de securitate la incendiu',
      'Faza de execuție: Autorizație de securitate la incendiu',
      'Verificare conformitate cu normativele PSI',
      'Verificare implementării măsurilor'
    ],
    proiecte: [
      'Construcții de importanță excepțională, deosebită și specială',
      'Clădiri cu destinație de adunare a publicului',
      'Spitale, clinici, cămine, grădinițe, școli',
      'Clădiri P+8 și mai mult',
      'Depozite și hale cu risc de incendiu ridicat'
    ]
  },
  {
    id: 'apa',
    titlu: 'Aviz apă și canal',
    emitent: 'Operator regional apă-canal',
    icon: Droplets,
    color: '#0066FF',
    termen: '30 zile',
    cost: 'Conform tarifelor operatorului',
    etape: [
      'Depunere cerere cu documentație',
      'Studiu hidrogeologic',
      'Bilanț de apă',
      'Plan de racordare',
      'Emitere aviz tehnic de racordare'
    ],
    documente: [
      'Studiu hidrogeologic',
      'Bilanț de apă',
      'Plan de racordare',
      'Declarație privind destinația apei'
    ]
  },
  {
    id: 'electric',
    titlu: 'Aviz energie electrică',
    emitent: 'Distribuitor de energie electrică',
    icon: Zap,
    color: '#FFC107',
    termen: '30-90 zile',
    cost: 'Conform tarifelor distribuitorului',
    etape: [
      'Depunere cerere',
      'Analiză tehnică',
      'Emitere Aviz Tehnic de Racordare (ATR)',
      'Stabilește: punct de racordare, tensiune, putere maximă'
    ],
    documente: [
      'Cerere tip',
      'Plan de situație',
      'Putere estimată',
      'Tensiune de racordare dorită'
    ]
  },
  {
    id: 'drum',
    titlu: 'Aviz administrator drum public',
    emitent: 'CNAIR / Consiliu județean / Primărie',
    icon: Building2,
    color: '#6C757D',
    termen: '15-60 zile',
    cost: 'Conform tarifelor',
    etape: [
      'Depunere cerere',
      'Analiză impact asupra circulației',
      'Emitere aviz cu condiții'
    ],
    drumuri: [
      { tip: 'Drumuri naționale și autostrăzi', administrator: 'CNAIR', termen: '45-60 zile' },
      { tip: 'Drumuri județene', administrator: 'Consiliul județean', termen: '30 zile' },
      { tip: 'Drumuri comunale și urbane', administrator: 'Primăria', termen: '15-30 zile' }
    ]
  },
  {
    id: 'cultura',
    titlu: 'Aviz Ministerul Culturii',
    emitent: 'Ministerul Culturii',
    icon: Landmark,
    color: '#7B2CBF',
    termen: '45-60 zile',
    cost: 'Conform tarifelor',
    etape: [
      'Depunere documentație',
      'Evaluare impact asupra valorilor culturale',
      'Emitere aviz cu condiții de intervenție'
    ],
    proiecte: [
      'Construcții în zone istorice protejate',
      'Monumente istorice — orice intervenție',
      'Situri arheologice',
      'Zone de protecție specială'
    ]
  }
];

const etapeAutorizare = [
  {
    numar: '01',
    titlu: 'Certificat de urbanism',
    termen: '30 zile',
    responsabil: 'Primărie',
    rezultat: 'CU pentru autorizare, valabilitate 24 luni',
    icon: Building2
  },
  {
    numar: '02',
    titlu: 'Avize și acorduri',
    termen: '30-90 zile',
    responsabil: 'Investitor cu sprijin proiectant',
    rezultat: 'Avizele enumerate în CU',
    icon: FileCheck
  },
  {
    numar: '03',
    titlu: 'Documentație tehnică',
    termen: 'Variabil',
    responsabil: 'Proiectanți autorizați',
    rezultat: 'PAC/DTAC, DTOE, PTh',
    icon: ClipboardCheck
  },
  {
    numar: '04',
    titlu: 'Verificare proiect',
    termen: '15 zile',
    responsabil: 'Verificatori atestați MLPDA',
    rezultat: 'Proces-verbal de verificare',
    icon: CheckCircle2
  },
  {
    numar: '05',
    titlu: 'Emitere autorizație',
    termen: '5 zile',
    responsabil: 'Primar/Consiliu local',
    rezultat: 'Autorizație de construire',
    icon: Calendar
  }
];

export function Avize() {
  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
            <ClipboardCheck className="w-6 h-6 text-[#00CC99]" />
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
              Avize, Autorizații și Proceduri Administrative
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              Documentația necesară pentru autorizarea construcțiilor în România
            </p>
          </div>
        </div>

        {/* Intro */}
        <div className="bg-emerald-50 dark:bg-emerald-900/20 rounded-xl p-6 mb-12">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-[#00CC99] mt-0.5 flex-shrink-0" />
            <div className="text-gray-700 dark:text-gray-300">
              <p className="mb-2">
                <strong>Autorizația de construire</strong> este actul administrativ care conferă dreptul de executare a lucrărilor, 
                cu valabilitate de <strong>12 luni</strong> de la emitere, prelungibilă cu încă 12 luni.
              </p>
              <p>
                Termenul total estimat pentru obținerea autorizației: <strong>45–120 de zile</strong>, în funcție de complexitate și completitudinea documentației.
              </p>
            </div>
          </div>
        </div>

        {/* Etape autorizare */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
            <Calendar className="w-6 h-6 text-[#0066FF]" />
            Etapele obținerii autorizației de construire
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {etapeAutorizare.map((etapa, index) => {
              const Icon = etapa.icon;
              return (
                <Card key={index} className="relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-gray-100 to-transparent dark:from-gray-700 rounded-bl-full" />
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant="outline" className="text-xs">
                        Pasul {etapa.numar}
                      </Badge>
                      <Icon className="w-5 h-5 text-gray-400" />
                    </div>
                    <CardTitle className="text-base">{etapa.titlu}</CardTitle>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                        <Clock className="w-4 h-4" />
                        {etapa.termen}
                      </div>
                      <div className="text-gray-700 dark:text-gray-300">
                        <span className="font-medium">Responsabil:</span> {etapa.responsabil}
                      </div>
                      <div className="text-gray-700 dark:text-gray-300">
                        <span className="font-medium">Rezultat:</span> {etapa.rezultat}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Avize obligatorii */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
            <FileCheck className="w-6 h-6 text-[#00CC99]" />
            Avize și Acorduri Obligatorii
          </h3>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {avizeObligatorii.map((aviz) => {
              const Icon = aviz.icon;
              return (
                <Card key={aviz.id} className="overflow-hidden">
                  <CardHeader 
                    className="pb-4"
                    style={{ backgroundColor: `${aviz.color}10` }}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div 
                          className="w-10 h-10 rounded-lg flex items-center justify-center"
                          style={{ backgroundColor: aviz.color }}
                        >
                          <Icon className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <CardTitle className="text-lg">{aviz.titlu}</CardTitle>
                          <p className="text-sm text-gray-500 dark:text-gray-400">{aviz.emitent}</p>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-4">
                    <div className="flex items-center gap-4 mb-4 text-sm">
                      <Badge variant="outline" className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {aviz.termen}
                      </Badge>
                      <Badge variant="outline" className="flex items-center gap-1">
                        <AlertTriangle className="w-3 h-3" />
                        {aviz.cost}
                      </Badge>
                    </div>
                    
                    <Accordion type="single" collapsible className="w-full">
                      <AccordionItem value="etape">
                        <AccordionTrigger className="text-sm">Etape procedurale</AccordionTrigger>
                        <AccordionContent>
                          <ul className="space-y-2">
                            {aviz.etape.map((etapa, idx) => (
                              <li key={idx} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400">
                                <CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: aviz.color }} />
                                {etapa}
                              </li>
                            ))}
                          </ul>
                        </AccordionContent>
                      </AccordionItem>
                      
                      {aviz.proiecte && (
                        <AccordionItem value="proiecte">
                          <AccordionTrigger className="text-sm">Proiecte vizate</AccordionTrigger>
                          <AccordionContent>
                            <ul className="space-y-2">
                              {aviz.proiecte.map((proiect, idx) => (
                                <li key={idx} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400">
                                  <Building2 className="w-4 h-4 mt-0.5 flex-shrink-0 text-gray-400" />
                                  {proiect}
                                </li>
                              ))}
                            </ul>
                          </AccordionContent>
                        </AccordionItem>
                      )}
                      
                      {aviz.documente && (
                        <AccordionItem value="documente">
                          <AccordionTrigger className="text-sm">Documentație necesară</AccordionTrigger>
                          <AccordionContent>
                            <ul className="space-y-2">
                              {aviz.documente.map((doc, idx) => (
                                <li key={idx} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400">
                                  <FileCheck className="w-4 h-4 mt-0.5 flex-shrink-0 text-gray-400" />
                                  {doc}
                                </li>
                              ))}
                            </ul>
                          </AccordionContent>
                        </AccordionItem>
                      )}
                      
                      {aviz.drumuri && (
                        <AccordionItem value="drumuri">
                          <AccordionTrigger className="text-sm">Tipuri de drumuri</AccordionTrigger>
                          <AccordionContent>
                            <div className="overflow-x-auto">
                              <table className="w-full text-sm">
                                <thead>
                                  <tr className="border-b">
                                    <th className="text-left py-2">Tip drum</th>
                                    <th className="text-left py-2">Administrator</th>
                                    <th className="text-left py-2">Termen</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {aviz.drumuri.map((drum, idx) => (
                                    <tr key={idx} className="border-b last:border-0">
                                      <td className="py-2">{drum.tip}</td>
                                      <td className="py-2">{drum.administrator}</td>
                                      <td className="py-2">{drum.termen}</td>
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          </AccordionContent>
                        </AccordionItem>
                      )}
                    </Accordion>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Certificat de urbanism */}
        <div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
            <Building2 className="w-6 h-6 text-[#7B2CBF]" />
            Certificatul de Urbanism
          </h3>
          
          <div className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-md">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-100 dark:bg-gray-700">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900 dark:text-white">Tip CU</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900 dark:text-white">Scop</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900 dark:text-white">Valabilitate</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900 dark:text-white">Caracter</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                  <tr className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                    <td className="px-6 py-4">
                      <Badge className="bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300">CU informativ</Badge>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-700 dark:text-gray-300">
                      Informare generală asupra regimului juridic și urbanistic al terenului
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">12 luni</td>
                    <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">Fără valoare de act administrativ</td>
                  </tr>
                  <tr className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                    <td className="px-6 py-4">
                      <Badge className="bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">CU de urbanism</Badge>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-700 dark:text-gray-300">
                      Informare pentru investitori, fără obligația de a demara investiția
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">12 luni</td>
                    <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">Act administrativ unilateral</td>
                  </tr>
                  <tr className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                    <td className="px-6 py-4">
                      <Badge className="bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400">CU pentru autorizare</Badge>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-700 dark:text-gray-300">
                      Baza pentru elaborarea documentației de autorizare
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">24 luni</td>
                    <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">Act administrativ obligatoriu în procedură</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          
          <div className="mt-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-yellow-600 dark:text-yellow-400 mt-0.5 flex-shrink-0" />
            <p className="text-sm text-gray-700 dark:text-gray-300">
              <strong>Conținut obligatoriu al CU:</strong> regimul de înălțime maxim admis, 
              coeficientul de utilizare a terenului (CUT), procentul de ocupare a terenului (POT), 
              obligațiile de edificare, lista avizelor prealabile necesare, existența documentațiilor de urbanism aplicabile.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

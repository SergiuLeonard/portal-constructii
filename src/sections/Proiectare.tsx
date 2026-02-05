import { 
  Settings, 
  FileText,
  HardHat,
  Droplets,
  Zap,
  Flame,
  Wind,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const fazeProiectare = [
  {
    faza: 'Studiu de fezabilitate (SF)',
    descriere: 'Demonstrează oportunitatea și viabilitatea tehnică-economică a investiției',
    continut: [
      'Analiza situației existente — context teritorial, infrastructură, construcții existente',
      'Identificarea necesității — deficit identificat, cerere estimată, obiective de atins',
      'Studiu de piață — ofertă și cerere, concurență, prognoză pe 10-20 ani',
      'Analiza alternativelor — minimum 2 variante tehnice comparate',
      'Estimarea investiției — deviz general, surse de finanțare, grafic de eșalonare',
      'Analiza cost-beneficiu — VAN, RIR, B/C, PRI'
    ],
    indicatori: [
      { nume: 'VAN', desc: 'Valoarea Actualizată Netă — proiect viabil dacă VAN > 0' },
      { nume: 'RIR', desc: 'Rata Internă de Rentabilitate — proiect viabil dacă RIR > 5-6%' },
      { nume: 'B/C', desc: 'Raportul Beneficii/Cheltuieli — proiect viabil dacă B/C > 1' },
      { nume: 'PRI', desc: 'Perioada de Recuperare a Investiției' }
    ],
    constrangeri: 'Pentru investiții publice, valoarea estimată în SF nu poate fi depășită cu mai mult de 10% în fazele ulterioare.'
  },
  {
    faza: 'Proiect pentru Autorizarea Construirii (PAC)',
    descriere: 'Documentația pentru autorizarea construirii — construcții de complexitate normală și deosebită',
    continut: [
      'Partea de arhitectură: planuri de nivel la scară 1:100, plan de acoperiș, cele 4 fațade, plan de situație la 1:500, secțiuni caracteristice',
      'Partea de rezistență: plan de fundații la 1:100, detalii de fundații la 1:10 sau 1:20, planuri de cofrare și armare pentru structură',
      'Partea de instalații: scheme principale de alimentare cu apă, canalizare, încălzire, electricitate',
      'Memorii tehnice pentru fiecare specialitate',
      'Anexă cu caracteristicile clădirii (suprafață desfășurată, construită, utilă, volum, regim de înălțime)'
    ]
  },
  {
    faza: 'Documentație Tehnică pentru Autorizarea Construirii (DTAC)',
    descriere: 'Conținut simplificat pentru construcții de complexitate redusă (case individuale, anexe)',
    continut: [
      'Memoriu tehnic simplificat',
      'Planuri de situație, niveluri, secțiuni, fațade',
      'Conținut redus față de PAC'
    ]
  },
  {
    faza: 'Proiect Tehnic (PT) și Detalii de Execuție (DE)',
    descriere: 'Dezvoltarea soluțiilor la nivel de detaliu necesar pentru execuție',
    continut: [
      'Planuri detaliate de arhitectură (finisaje, tâmplărie, compartimentări)',
      'Planuri de cofrare și armare complete pentru structuri de beton',
      'Planuri de montaj pentru structuri metalice și de lemn',
      'Detalii de execuție pentru toate specialitățile',
      'Caiete de sarcini pentru materiale și echipamente',
      'Detalii constructive la scară mare (1:5, 1:2, 1:1)'
    ]
  }
];

const lucrariExecutie = [
  {
    categorie: 'Lucrări de terasamente, fundații și infrastructură',
    icon: HardHat,
    color: '#0066FF',
    lucrari: [
      { nume: 'Terasamente pentru platforme', tehnologii: 'Excavare mecanizată sau manuală, umpluturi controlate, compactare în straturi de 20-30cm', control: 'Densitatea în teren prin metoda nucleară sau de placă, minim 95% din Proctor standard' },
      { nume: 'Fundații directe izolate', tehnologii: 'Beton simplu sau armat, cofraje din lemn sau metal, vibrare mecanică', control: 'Recepția betonului (aviz de livrare, probe), verificarea poziției și cotelor' },
      { nume: 'Fundații continue (radier)', tehnologii: 'Beton armat monolit, hidroizolație, armare dublă', control: 'Verificarea etanșeității, controlul fisurilor, măsurarea temperaturii în masa betonului' },
      { nume: 'Fundații pe piloni', tehnologii: 'Foraje, tuburi de căptușeală, betonare sub apă sau în uscat, armare', control: 'Verificarea verticalității, adâncimii de fundare, rezistenței betonului' }
    ]
  },
  {
    categorie: 'Suprastructură',
    icon: Settings,
    color: '#7B2CBF',
    tipuri: [
      { 
        tip: 'Structuri de beton armat', 
        elemente: 'Cofrare (panouri din PAL, plăci de cofraj, sisteme de cofraj cu alunecare), armare (bare de oțel OB, PC, STNB), turnare, vibrare',
        control: 'Probe de beton (cuburi 150mm sau cilindri 150x300mm), încercări la 7 și 28 de zile'
      },
      { 
        tip: 'Structuri metalice', 
        elemente: 'Grinzi cu profil I, H, U, L, țevi, profile cu pereți subțiri formate la rece. Îmbinări prin sudare, șuruburi de înaltă rezistență',
        control: 'Tratamente de suprafață (sablare, grunduire, vopsire sau zincare), verificarea geometriei'
      },
      { 
        tip: 'Structuri de lemn', 
        elemente: 'Rășinoase (brad, molid, pin) sau foioase (stejar, fag) cu tratament antiseptic și antifoc. Grinzi masive, grinzi încleiate, grinzi cu zăbrele',
        control: 'Tratamente de protecție, îmbinări (cuplări metalice, îmbinări în dinți, îmbinări cu pene)'
      },
      { 
        tip: 'Zidării', 
        elemente: 'Cărămidă ceramică, blocuri de beton celular autoclavizat, blocuri ceramice cu goluri. Mortare M5-M25',
        control: 'Armare în rosturile orizontale, la intersecții și în zonele cu solicitări'
      }
    ]
  }
];

const instalatii = [
  {
    categorie: 'Instalații de alimentare cu apă și canalizare',
    icon: Droplets,
    color: '#0066FF',
    componente: [
      { nume: 'Branșament', functie: 'Racordare la rețeaua publică sau sursă proprie', dimensiune: 'Diametru funcție de debit necesar, minim DN 25' },
      { nume: 'Rezervor de înmagazinare', functie: 'Compensare între consum și alimentare', dimensiune: 'Volum = 50-100% din consumul zilnic maxim' },
      { nume: 'Grup de pompare', functie: 'Ridicare presiune și distribuire', dimensiune: 'Hidrofor sau pompe cu viteză variabilă, presiune de 2-4 bar' },
      { nume: 'Rețea de distribuție', functie: 'Distribuire apă la consumatori', dimensiune: 'Țevi PEHD, PPR, cupru, dimensionare prin calcul hidraulic' }
    ]
  },
  {
    categorie: 'Instalații de încălzire, ventilare și climatizare (HVAC)',
    icon: Wind,
    color: '#00CC99',
    sisteme: [
      { tip: 'Radiatoare din oțel sau aluminiu', aplicatie: 'Locuințe, birouri', eficienta: 'Moderată, cu termostate de radiator îmbunătățită' },
      { tip: 'Încălzire în pardoseală', aplicatie: 'Locuințe, spații cu confort ridicat', eficienta: 'Ridicată, temperatură de lucru 35-45°C' },
      { tip: 'Pompe de căldură', aplicatie: 'Toate tipurile de clădiri', eficienta: 'Foarte ridicată, COP 3-5' },
      { tip: 'Sisteme cu recuperare de căldură', aplicatie: 'Clădiri cu ventilație mecanică', eficienta: 'Eficiență 60-90%' }
    ],
    dimensionare: 'Calcul al pierderilor de căldură conform SR EN 12831, cu considerarea: transmisiei, ventilației, punților termice, aporturilor solare și interne'
  },
  {
    categorie: 'Instalații electrice de joasă tensiune',
    icon: Zap,
    color: '#FFC107',
    circuite: [
      { tip: 'Iluminat general', protectie: 'Siguranță 10A', sectiune: '1.5 mm² Cu', aplicatii: 'Lămpi, corpuri de iluminat' },
      { tip: 'Prize de uz general', protectie: 'Siguranță 16A, RCD 30mA', sectiune: '2.5 mm² Cu', aplicatii: 'Electrocasnice, echipamente de birou' },
      { tip: 'Prize bucătărie/baie', protectie: 'Siguranță 20A, RCD 30mA', sectiune: '4 mm² Cu', aplicatii: 'Mașini de spălat, boilere, cuptoare' },
      { tip: 'Forță — echipamente mari', protectie: 'Siguranță 25-63A', sectiune: '6-16 mm² Cu', aplicatii: 'Aer condiționat, motoare' }
    ],
    protectii: [
      'Protecție la supracurent: siguranțe automate sau fuzibile, caracteristică B, C sau D',
      'Protecție la curenți de defect: RCD 30mA pentru prize, 300mA pentru circuite de forță',
      'Protecție la supratensiune: descărcatoare de supratensiune (SPD) la intrarea în clădire'
    ]
  },
  {
    categorie: 'Instalații de detecție și stingere a incendiilor',
    icon: Flame,
    color: '#FF6B35',
    detectie: [
      'Detectoare de fum — ionizare sau optică, sensibilitate reglabilă',
      'Detectoare de temperatură — cu rată de creștere sau temperatură fixă',
      'Detectoare de flacără — infraroșu sau ultraviolet, pentru spații deschise',
      'Butoane de alarmare — manuală, cu revenire sau fără revenire'
    ],
    stingere: [
      'Sprinklere — cu fusibil sau cu declanșare electrică, densitate de acoperire funcție de risc',
      'Hidranți interiori — cu furtun și duș, debit 2.5 l/s',
      'Stingătoare portative — cu pulbere, CO2, spumă, funcție de tipul de incendiu'
    ]
  }
];

export function Proiectare() {
  return (
    <section className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-xl bg-violet-100 dark:bg-violet-900/30 flex items-center justify-center">
            <Settings className="w-6 h-6 text-[#7B2CBF]" />
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
              Proiectare și Execuție Lucrări
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              Fazele proiectării și execuția lucrărilor de construcții și instalații
            </p>
          </div>
        </div>

        {/* Faze proiectare */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
            <FileText className="w-6 h-6 text-[#0066FF]" />
            Fazele Proiectării
          </h3>
          
          <Accordion type="single" collapsible className="w-full space-y-4">
            {fazeProiectare.map((faza, index) => (
              <AccordionItem key={index} value={`faza-${index}`} className="border rounded-xl px-6 bg-gray-50 dark:bg-gray-800">
                <AccordionTrigger className="text-left py-4 hover:no-underline">
                  <div>
                    <div className="font-semibold text-lg text-gray-900 dark:text-white">{faza.faza}</div>
                    <div className="text-sm text-gray-500 dark:text-gray-400 font-normal">{faza.descriere}</div>
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <div className="pb-4 space-y-4">
                    <div>
                      <h4 className="font-medium text-gray-900 dark:text-white mb-2">Conținut:</h4>
                      <ul className="space-y-2">
                        {faza.continut.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400">
                            <CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0 text-[#0066FF]" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    {faza.indicatori && (
                      <div>
                        <h4 className="font-medium text-gray-900 dark:text-white mb-2">Indicatori financiari:</h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {faza.indicatori.map((ind, idx) => (
                            <div key={idx} className="bg-white dark:bg-gray-700 rounded-lg p-3">
                              <Badge className="mb-1 bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">{ind.nume}</Badge>
                              <p className="text-xs text-gray-600 dark:text-gray-400">{ind.desc}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    {faza.constrangeri && (
                      <div className="bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-3 flex items-start gap-2">
                        <AlertCircle className="w-4 h-4 text-yellow-600 dark:text-yellow-400 mt-0.5 flex-shrink-0" />
                        <p className="text-sm text-gray-700 dark:text-gray-300">{faza.constrangeri}</p>
                      </div>
                    )}
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* Execuție lucrări */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
            <HardHat className="w-6 h-6 text-[#FF6B35]" />
            Execuția Lucrărilor de Construcții
          </h3>
          
          <div className="space-y-8">
            {lucrariExecutie.map((categorie, index) => {
              const Icon = categorie.icon;
              return (
                <Card key={index}>
                  <CardHeader 
                    className="pb-4"
                    style={{ backgroundColor: `${categorie.color}10` }}
                  >
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-10 h-10 rounded-lg flex items-center justify-center"
                        style={{ backgroundColor: categorie.color }}
                      >
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <CardTitle className="text-lg">{categorie.categorie}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-4">
                    {categorie.lucrari && (
                      <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                          <thead>
                            <tr className="border-b">
                              <th className="text-left py-2">Lucrare</th>
                              <th className="text-left py-2">Tehnologii</th>
                              <th className="text-left py-2">Control de calitate</th>
                            </tr>
                          </thead>
                          <tbody>
                            {categorie.lucrari.map((lucrare, idx) => (
                              <tr key={idx} className="border-b last:border-0">
                                <td className="py-3 font-medium">{lucrare.nume}</td>
                                <td className="py-3 text-gray-600 dark:text-gray-400">{lucrare.tehnologii}</td>
                                <td className="py-3 text-gray-600 dark:text-gray-400">{lucrare.control}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                    
                    {categorie.tipuri && (
                      <div className="space-y-4">
                        {categorie.tipuri.map((tip, idx) => (
                          <div key={idx} className="border-b last:border-0 pb-4 last:pb-0">
                            <h4 className="font-medium text-gray-900 dark:text-white mb-2">{tip.tip}</h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                              <div>
                                <span className="text-gray-500 dark:text-gray-400">Elemente: </span>
                                <span className="text-gray-700 dark:text-gray-300">{tip.elemente}</span>
                              </div>
                              <div>
                                <span className="text-gray-500 dark:text-gray-400">Control: </span>
                                <span className="text-gray-700 dark:text-gray-300">{tip.control}</span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Instalații */}
        <div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
            <Zap className="w-6 h-6 text-[#FFC107]" />
            Execuția Instalațiilor Tehnico-Sanitare și Electrice
          </h3>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {instalatii.map((instalatie, index) => {
              const Icon = instalatie.icon;
              return (
                <Card key={index}>
                  <CardHeader 
                    className="pb-4"
                    style={{ backgroundColor: `${instalatie.color}10` }}
                  >
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-10 h-10 rounded-lg flex items-center justify-center"
                        style={{ backgroundColor: instalatie.color }}
                      >
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <CardTitle className="text-base">{instalatie.categorie}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-4">
                    {instalatie.componente && (
                      <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                          <thead>
                            <tr className="border-b">
                              <th className="text-left py-2">Componentă</th>
                              <th className="text-left py-2">Funcție</th>
                              <th className="text-left py-2">Dimensionare</th>
                            </tr>
                          </thead>
                          <tbody>
                            {instalatie.componente.map((comp, idx) => (
                              <tr key={idx} className="border-b last:border-0">
                                <td className="py-2 font-medium">{comp.nume}</td>
                                <td className="py-2 text-gray-600 dark:text-gray-400">{comp.functie}</td>
                                <td className="py-2 text-gray-600 dark:text-gray-400">{comp.dimensiune}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                    
                    {instalatie.sisteme && (
                      <div className="space-y-3">
                        <div className="overflow-x-auto">
                          <table className="w-full text-sm">
                            <thead>
                              <tr className="border-b">
                                <th className="text-left py-2">Sistem</th>
                                <th className="text-left py-2">Aplicație</th>
                                <th className="text-left py-2">Eficiență</th>
                              </tr>
                            </thead>
                            <tbody>
                              {instalatie.sisteme.map((sist, idx) => (
                                <tr key={idx} className="border-b last:border-0">
                                  <td className="py-2 font-medium">{sist.tip}</td>
                                  <td className="py-2 text-gray-600 dark:text-gray-400">{sist.aplicatie}</td>
                                  <td className="py-2 text-gray-600 dark:text-gray-400">{sist.eficienta}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                        {instalatie.dimensionare && (
                          <p className="text-sm text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-gray-700 p-2 rounded">
                            <strong>Dimensionare:</strong> {instalatie.dimensionare}
                          </p>
                        )}
                      </div>
                    )}
                    
                    {instalatie.circuite && (
                      <div className="space-y-3">
                        <div className="overflow-x-auto">
                          <table className="w-full text-sm">
                            <thead>
                              <tr className="border-b">
                                <th className="text-left py-2">Circuit</th>
                                <th className="text-left py-2">Protecție</th>
                                <th className="text-left py-2">Secțiune</th>
                              </tr>
                            </thead>
                            <tbody>
                              {instalatie.circuite.map((circ, idx) => (
                                <tr key={idx} className="border-b last:border-0">
                                  <td className="py-2 font-medium">{circ.tip}</td>
                                  <td className="py-2 text-gray-600 dark:text-gray-400">{circ.protectie}</td>
                                  <td className="py-2 text-gray-600 dark:text-gray-400">{circ.sectiune}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                        {instalatie.protectii && (
                          <div className="bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-3">
                            <h4 className="font-medium text-sm mb-2">Protecții obligatorii:</h4>
                            <ul className="space-y-1">
                              {instalatie.protectii.map((prot, idx) => (
                                <li key={idx} className="text-sm text-gray-600 dark:text-gray-400 flex items-start gap-2">
                                  <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0 text-yellow-600" />
                                  {prot}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    )}
                    
                    {instalatie.detectie && (
                      <div className="space-y-3">
                        <div>
                          <h4 className="font-medium text-sm mb-2">Sisteme de detecție:</h4>
                          <ul className="space-y-1">
                            {instalatie.detectie.map((det, idx) => (
                              <li key={idx} className="text-sm text-gray-600 dark:text-gray-400 flex items-start gap-2">
                                <CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0 text-[#FF6B35]" />
                                {det}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-medium text-sm mb-2">Sisteme de stingere:</h4>
                          <ul className="space-y-1">
                            {instalatie.stingere.map((sting, idx) => (
                              <li key={idx} className="text-sm text-gray-600 dark:text-gray-400 flex items-start gap-2">
                                <Flame className="w-4 h-4 mt-0.5 flex-shrink-0 text-red-500" />
                                {sting}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

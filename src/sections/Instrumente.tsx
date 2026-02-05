import { 
  Cpu, 
  Monitor,
  Box,
  Layers,
  Code2,
  Glasses,
  Brain,
  Cloud,
  TrendingUp,
  Zap,
  Sparkles,
  Clock
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const eraBIM = [
  {
    era: 'Era tradițională',
    perioada: 'Până în 1980-1990',
    descriere: 'Desen tehnic manual, planșe pe hârtie milimetrică',
    tehnologii: ['Compas, raportor, echer, riglă', 'Desen în tuș', 'Acuarelă pentru redări', 'Machete fizice din carton, lemn, polistiren'],
    caracteristici: { timp: 'Săptămâni pentru proiect mediu', reutilizare: 'Minimă', colaborare: 'Dificilă, schimb fizic de planșe' },
    color: '#6C757D'
  },
  {
    era: 'CAD 2D',
    perioada: '1980-1990',
    descriere: 'Computer-Aided Design revoluționează proiectarea',
    tehnologii: ['AutoCAD (1982)', 'ArchiCAD (1984)', 'Vectorworks (1985)'],
    caracteristici: { timp: '2-5x mai rapid', reutilizare: 'Relativ ușoară', colaborare: 'Digitală, dar fără inteligență parametrică' },
    color: '#0066FF'
  },
  {
    era: 'BIM',
    perioada: '2000-prezent',
    descriere: 'Building Information Modeling — obiecte inteligente + bază de date',
    tehnologii: ['Revit (Autodesk)', 'ArchiCAD (Graphisoft)', 'Allplan (Nemetschek)', 'Vectorworks'],
    caracteristici: { timp: 'Productivitate maximă', reutilizare: 'Parametrică reală', colaborare: 'Multi-disciplinară în timp real' },
    color: '#00CC99'
  }
];

const platformeBIM = [
  {
    platforma: 'Revit',
    producator: 'Autodesk (2002)',
    caracteristici: 'Integrare completă arhitectură-structure-MEP, cloud, extensii vastă',
    piata: 'SUA, Marea Britanie, Australia, în creștere în Europa',
    color: '#0066FF'
  },
  {
    platforma: 'ArchiCAD',
    producator: 'Graphisoft (1984→BIM 1990s)',
    caracteristici: 'Primul BIM nativ, interfață intuitivă, OpenBIM (IFC), Twinmotion integrat',
    piata: 'Europa Centrală și de Est, inclusiv România',
    color: '#00CC99'
  },
  {
    platforma: 'Allplan',
    producator: 'Nemetschek',
    caracteristici: 'Puternic în infrastructură și structuri, precizie inginerească',
    piata: 'Germania, Austria, Elveția',
    color: '#7B2CBF'
  },
  {
    platforma: 'Vectorworks',
    producator: 'Nemetschek',
    caracteristici: 'Versatilitate 2D/3D, design scenic, peisagistic',
    piata: 'SUA, UK, design specializat',
    color: '#FF6B35'
  }
];

const designComputational = [
  {
    instrument: 'Grasshopper',
    platforma: 'Plugin Rhino',
    functionalitate: 'Programare vizuală, algoritmi generativi, optimizare formă',
    aplicatii: 'Fațade complexe, structuri organice, optimizare solară',
    color: '#7B2CBF'
  },
  {
    instrument: 'Dynamo',
    platforma: 'Integrat Revit, standalone',
    functionalitate: 'Programare vizuală pentru automatizare BIM, interoperabilitate',
    aplicatii: 'Fluxuri de lucru personalizate, generare rapidă de variante',
    color: '#FF6B35'
  },
  {
    instrument: 'Rhino',
    platforma: 'McNeel',
    functionalitate: 'Modelare 3D NURBS de precizie, extensii vastă',
    aplicatii: 'Concept design, modelare organică, pregătire pentru fabricație digitală',
    color: '#0066FF'
  }
];

const vrAr = [
  {
    instrument: 'Enscape',
    tip: 'Plugin Revit, ArchiCAD, SketchUp',
    functionalitate: 'Randare în timp real, VR instant, walkthrough',
    utilizare: 'Prezentări clienți, validare design, detectare erori',
    color: '#00CC99'
  },
  {
    instrument: 'Twinmotion',
    tip: 'Epic Games (ex-Actoria)',
    functionalitate: 'Randare în timp real, mediu natural, animații',
    utilizare: 'Prezentări persuasive, materiale marketing',
    color: '#FF6B35'
  },
  {
    instrument: 'Unreal Engine',
    tip: 'Epic Games',
    functionalitate: 'Motor de jocuri, fotorealism extrem, interactivitate',
    utilizare: 'Experiențe imersive, simulări, digital twins',
    color: '#7B2CBF'
  }
];

const programeCalcul = [
  {
    program: 'ETABS',
    producator: 'CSI',
    specializare: 'Clădiri înalte, analiză seismică avansată',
    caracteristici: 'Modelare etaj cu etaj, analiză pushover, design conform multiple coduri',
    color: '#0066FF'
  },
  {
    program: 'SAP2000',
    producator: 'CSI',
    specializare: 'Structuri generale, poduri, turnuri',
    caracteristici: 'Versatilitate, analize neliniare, integrare cu CSI Bridge',
    color: '#00CC99'
  },
  {
    program: 'Robot',
    producator: 'Autodesk',
    specializare: 'Integrare cu Revit, proiectare conform Eurocoduri',
    caracteristici: 'BIM structural, automatizare flux de lucru',
    color: '#7B2CBF'
  },
  {
    program: 'AxisVM',
    producator: 'Inter-CAD',
    specializare: 'Piața europeană de est, preț accesibil',
    caracteristici: 'Interfață în română, Eurocoduri implementate, popular în România',
    color: '#FF6B35'
  }
];

const viitorAI = [
  {
    tehnologie: 'AI generativă pentru concepte',
    stadiu: 'Disponibil',
    functionalitate: 'Midjourney, DALL-E, Stable Diffusion pentru generare rapidă de imagini concept',
    orizont: 'Prezent',
    color: '#0066FF'
  },
  {
    tehnologie: 'AI pentru optimizare design',
    stadiu: 'În dezvoltare',
    functionalitate: 'Algoritmi de machine learning pentru optimizare multi-criterială',
    orizont: '2-5 ani',
    color: '#00CC99'
  },
  {
    tehnologie: 'NLP pentru specificații',
    stadiu: 'Emergent',
    functionalitate: 'Generare automată de caiete de sarcini din programe de necesități',
    orizont: '2-3 ani',
    color: '#7B2CBF'
  },
  {
    tehnologie: 'AGI pentru proiectare adaptivă',
    stadiu: 'Cercetare',
    functionalitate: 'Sistem cu înțelegere contextuală, capabil de proiectare autonomă sub supervizare umană',
    orizont: '10-20 ani',
    color: '#FF6B35'
  }
];

const agiViziune = [
  {
    capabilitate: 'Înțelegere contextuală',
    descriere: 'Comprehensiune a proiectului, constrângerilor, obiectivelor, stakeholderilor',
    interactiune: 'Dialog natural, întrebări clarificatoare, propuneri inițiale',
    color: '#0066FF'
  },
  {
    capabilitate: 'Generare și evaluare de soluții',
    descriere: 'Explorare sistematică a spațiului de design, cu evaluare multi-criterială',
    interactiune: 'Prezentare opțiuni cu argumentare, rafinare iterativă',
    color: '#00CC99'
  },
  {
    capabilitate: 'Simulare și validare',
    descriere: 'Testare virtuală a soluțiilor, identificare probleme, propunere îmbunătățiri',
    interactiune: 'Feedback uman, ajustare parametri, re-simulare',
    color: '#7B2CBF'
  },
  {
    capabilitate: 'Documentare și comunicare',
    descriere: 'Generare automată de documentație, prezentări, rapoarte',
    interactiune: 'Review și aprobare, personalizare pentru audiență',
    color: '#FF6B35'
  },
  {
    capabilitate: 'Învățare continuă',
    descriere: 'Adaptare pe baza feedback-ului, a performanței reale, a noilor tehnologii',
    interactiune: 'Supervizare umană, validare decizii critice, transfer de cunoștințe',
    color: '#FFC107'
  }
];

export function Instrumente() {
  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-xl bg-violet-100 dark:bg-violet-900/30 flex items-center justify-center">
            <Cpu className="w-6 h-6 text-[#7B2CBF]" />
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
              Instrumente Informatice — Evoluție și Viitor
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              De la desenul manual la inteligența artificială generală în construcții
            </p>
          </div>
        </div>

        {/* Evoluția instrumentelor */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-[#0066FF]" />
            Evoluția Instrumentelor de Proiectare
          </h3>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {eraBIM.map((era, index) => (
              <Card key={index} className="overflow-hidden">
                <div 
                  className="h-2"
                  style={{ backgroundColor: era.color }}
                />
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between mb-2">
                    <Badge 
                      style={{ backgroundColor: `${era.color}20`, color: era.color, borderColor: era.color }}
                      variant="outline"
                    >
                      {era.perioada}
                    </Badge>
                  </div>
                  <CardTitle className="text-lg">{era.era}</CardTitle>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{era.descriere}</p>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="space-y-3">
                    <div>
                      <h4 className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase mb-2">Tehnologii</h4>
                      <ul className="space-y-1">
                        {era.tehnologii.map((tech, idx) => (
                          <li key={idx} className="text-sm text-gray-700 dark:text-gray-300 flex items-start gap-2">
                            <div 
                              className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0"
                              style={{ backgroundColor: era.color }}
                            />
                            {tech}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="pt-3 border-t">
                      <div className="grid grid-cols-1 gap-2 text-xs">
                        <div className="flex justify-between">
                          <span className="text-gray-500 dark:text-gray-400">Timp:</span>
                          <span className="text-gray-700 dark:text-gray-300">{era.caracteristici.timp}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-500 dark:text-gray-400">Reutilizare:</span>
                          <span className="text-gray-700 dark:text-gray-300">{era.caracteristici.reutilizare}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-500 dark:text-gray-400">Colaborare:</span>
                          <span className="text-gray-700 dark:text-gray-300">{era.caracteristici.colaborare}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Platforme BIM */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
            <Box className="w-6 h-6 text-[#00CC99]" />
            Platforme BIM pentru Arhitectură
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {platformeBIM.map((platforma, index) => (
              <Card key={index} className="overflow-hidden">
                <CardHeader 
                  className="pb-3"
                  style={{ backgroundColor: `${platforma.color}10` }}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-10 h-10 rounded-lg flex items-center justify-center"
                        style={{ backgroundColor: platforma.color }}
                      >
                        <Box className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <CardTitle className="text-base">{platforma.platforma}</CardTitle>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{platforma.producator}</p>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-3">
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                    {platforma.caracteristici}
                  </p>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="text-xs">
                      {platforma.piata}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-6 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl p-6">
            <h4 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
              <Layers className="w-5 h-5 text-[#00CC99]" />
              Ce este BIM?
            </h4>
            <p className="text-sm text-gray-700 dark:text-gray-300 mb-3">
              <strong>Building Information Modeling (BIM)</strong> = obiecte inteligente + bază de date + colaborare multi-disciplinară.
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Fiecare element "știe" ce este (perete, ușă, fereastră), cu ce proprietăți (material, dimensiuni, cost, performanță energetică), 
              și cum se relatează cu altele. BIM permite detectarea coliziunilor, extragerea de cantități, simulări energetice și gestionarea 
              facilităților pe întregul ciclu de viață al clădirii.
            </p>
          </div>
        </div>

        {/* Design computațional */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
            <Code2 className="w-6 h-6 text-[#7B2CBF]" />
            Modelare Parametrică și Generativă
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {designComputational.map((tool, index) => (
              <Card key={index}>
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-2 mb-2">
                    <div 
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: tool.color }}
                    />
                    <CardTitle className="text-base">{tool.instrument}</CardTitle>
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{tool.platforma}</p>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                    {tool.functionalitate}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-500">
                    <strong>Aplicații:</strong> {tool.aplicatii}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* VR/AR */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
            <Glasses className="w-6 h-6 text-[#FF6B35]" />
            Realitate Virtuală și Augmentată
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {vrAr.map((tool, index) => (
              <Card key={index}>
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-2 mb-2">
                    <div 
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: tool.color }}
                    />
                    <CardTitle className="text-base">{tool.instrument}</CardTitle>
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{tool.tip}</p>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                    {tool.functionalitate}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-500">
                    <strong>Utilizare:</strong> {tool.utilizare}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Programe de calcul structural */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
            <Monitor className="w-6 h-6 text-[#0066FF]" />
            Programe de Calcul Structural
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {programeCalcul.map((program, index) => (
              <Card key={index}>
                <CardHeader 
                  className="pb-3"
                  style={{ backgroundColor: `${program.color}10` }}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div 
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: program.color }}
                      />
                      <CardTitle className="text-base">{program.program}</CardTitle>
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {program.producator}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="pt-3">
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                    <strong>Specializare:</strong> {program.specializare}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-500">
                    {program.caracteristici}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Viitorul - AI și AGI */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
            <Brain className="w-6 h-6 text-[#7B2CBF]" />
            Viitorul: AI Generativă și AGI
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            {viitorAI.map((tech, index) => (
              <Card key={index} className="overflow-hidden">
                <div 
                  className="h-1"
                  style={{ backgroundColor: tech.color }}
                />
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between mb-2">
                    <CardTitle className="text-base">{tech.tehnologie}</CardTitle>
                    <Badge 
                      style={{ backgroundColor: `${tech.color}20`, color: tech.color }}
                    >
                      {tech.stadiu}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                    {tech.functionalitate}
                  </p>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-gray-400" />
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      Orizont: <strong>{tech.orizont}</strong>
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="bg-gradient-to-br from-violet-50 to-purple-50 dark:from-violet-900/20 dark:to-purple-900/20 border-violet-200 dark:border-violet-800">
            <CardHeader>
              <CardTitle className="text-xl flex items-center gap-2">
                <Sparkles className="w-6 h-6 text-[#7B2CBF]" />
                Viziune AGI în Arhitectură și Construcții
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 dark:text-gray-300 mb-6">
                <strong>AGI (Artificial General Intelligence)</strong> — sistem de inteligență artificială cu capacitate de 
                înțelegere, învățare și aplicare într-un domeniu larg, similar cu inteligența umană, capabil de raționament 
                abstract, planificare pe termen lung, și adaptare contextuală.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {agiViziune.map((cap, index) => (
                  <div 
                    key={index}
                    className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <div 
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: cap.color }}
                      />
                      <h4 className="font-medium text-gray-900 dark:text-white text-sm">{cap.capabilitate}</h4>
                    </div>
                    <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">{cap.descriere}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-500">
                      <strong>Interacțiune:</strong> {cap.interactiune}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 bg-white dark:bg-gray-800 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
                  <Zap className="w-4 h-4 text-[#FFC107]" />
                  Rolul inginerului în era AGI
                </h4>
                <p className="text-sm text-gray-700 dark:text-gray-300">
                  <strong>Supervizor strategic, expert în context, validator de decizii critice, inovator</strong> — 
                  nu înlocuit, ci <strong>amplificat</strong> de capacitățile AGI.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Platforme cloud */}
        <div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
            <Cloud className="w-6 h-6 text-[#0066FF]" />
            Platforme Cloud și Colaborare
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { nume: 'Procore', producator: 'Procore Technologies', functionalitati: 'Project management, quality & safety, financials, design coordination', model: 'SaaS, abonament per proiect' },
              { nume: 'Autodesk Construction Cloud', producator: 'Autodesk', functionalitati: 'Docs, Build, Takeoff, BIM Collaborate, integrare cu Revit', model: 'SaaS, ecosistem Autodesk' },
              { nume: 'Aconex', producator: 'Oracle', functionalitati: 'Document management, workflow, model coordination, field', model: 'SaaS, enterprise' }
            ].map((platforma, index) => (
              <Card key={index}>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">{platforma.nume}</CardTitle>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{platforma.producator}</p>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                    {platforma.functionalitati}
                  </p>
                  <Badge variant="outline" className="text-xs">
                    {platforma.model}
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

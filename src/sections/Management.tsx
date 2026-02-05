import { 
  Users, 
  FileSignature,
  Handshake,
  TrendingUp,
  Euro,
  Building2,
  CheckCircle2,
  AlertTriangle,
  Briefcase,
  Scale,
  Clock,
  Shield,
  Wallet
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const tipuriContracte = [
  {
    tip: 'Antrepriză generală',
    caracteristici: 'Contractorul principal răspunde de întreaga lucrare, cu posibilitate de subcontractare',
    aplicabilitate: 'Majoritatea proiectelor de construcții',
    color: '#0066FF'
  },
  {
    tip: 'Antrepriză parțială',
    caracteristici: 'Contractorul execută doar o parte din lucrare, coordonat de beneficiar sau manager de proiect',
    aplicabilitate: 'Proiecte mari, cu multiple specialități',
    color: '#00CC99'
  },
  {
    tip: 'Design & Build',
    caracteristici: 'Contractorul asigură și proiectarea și execuția, cu un singur punct de responsabilitate',
    aplicabilitate: 'Proiecte cu cerințe funcționale clare, termene scurte',
    color: '#7B2CBF'
  },
  {
    tip: 'EPC (Engineering, Procurement, Construction)',
    caracteristici: 'Formă integrată, cu transfer de risc maxim către contractor',
    aplicabilitate: 'Proiecte industriale, infrastructură, energie',
    color: '#FF6B35'
  },
  {
    tip: 'PPP (Public-Private Partnership)',
    caracteristici: 'Parteneriat public-privat, cu finanțare privată și operare',
    aplicabilitate: 'Infrastructură publică majoră',
    color: '#FFC107'
  }
];

const clauzeEsentiale = [
  { nume: 'Obiectul contractului', descriere: 'Descriere detaliată a lucrărilor, cantități estimate, calitate' },
  { nume: 'Prețul și modalități de plată', descriere: 'Preț fix, preț reglabil, unitar, sau combinat; avans de demarare, situații de lucrări, retenții' },
  { nume: 'Termenul de execuție', descriere: 'Data de începere, durata, penalități de întârziere, bonus pentru termene scurtate' },
  { nume: 'Garanții', descriere: 'Garanție de participare, garanție de bună execuție, garanție de retenție' },
  { nume: 'Răspundere', descriere: 'Decada de răspundere pentru structură, garanții pentru instalații și finisaje' },
  { nume: 'Forța majoră și cazul fortuit', descriere: 'Definiție, procedură de notificare, efecte' },
  { nume: 'Reziliere', descriere: 'Condiții, procedură, consecințe' },
  { nume: 'Litigii', descriere: 'Negociere, mediere, arbitraj sau jurisdicție' }
];

const criteriiEvaluare = [
  {
    categorie: 'Capacitate tehnică',
    indicatori: 'Experiență similară, personal calificat, utilaje, referințe',
    verificare: 'Certificate de calificare, CV-uri, fișe tehnice utilaje, scrisori de recomandare'
  },
  {
    categorie: 'Capacitate financiară',
    indicatori: 'Cifra de afaceri, capital social, lichidități, datorii',
    verificare: 'Situații financiare, certificate constatatoare de la ONRC'
  },
  {
    categorie: 'Calitate',
    indicatori: 'Certificări ISO, istoric de neconformități, litigii',
    verificare: 'Certificate ISO 9001, rapoarte de audit, informații din piață'
  },
  {
    categorie: 'Siguranță',
    indicatori: 'Incidente SSM, rate de accidentare, certificări',
    verificare: 'Certificate OHSAS 18001/ISO 45001, istoric ITM'
  }
];

const riscuriSubcontractare = [
  {
    risc: 'Neperformanța subcontractantului',
    impact: 'Întârzieri, costuri suplimentare, calitate slabă',
    mitigare: 'Selecție riguroasă, garanții de bună execuție, clauze de penalizare, rezerve de înlocuire'
  },
  {
    risc: 'Insolvența subcontractantului',
    impact: 'Întrerupere lucrări, plăți către alți creditori',
    mitigare: 'Verificare financiară periodică, plăți etapizate, retenții'
  },
  {
    risc: 'Probleme de coordonare',
    impact: 'Interferențe, conflicte, erori de interfață',
    mitigare: 'Planificare integrată, întâlniri de coordonare, BIM'
  },
  {
    risc: 'Dificultăți de plată',
    impact: 'Blocaje în lanțul de plăți',
    mitigare: 'Fonduri proprii suficiente, linii de credit, factoring'
  }
];

const structuraDeviz = [
  { capitol: '1. Cheltuieli pentru obținerea și amenajarea terenului', pondere: '10-20%', descriere: 'Cumpărare teren, taxe notariale, înscrieri, organizare de șantier' },
  { capitol: '2. Cheltuieli pentru asigurarea utilităților', pondere: '5-10%', descriere: 'Racorduri, branșamente, stații de transformare' },
  { capitol: '3. Cheltuieli pentru proiectare și asistență tehnică', pondere: 'Maxim 10%', descriere: 'Proiectare, verificare, dirigenție, consultanță' },
  { capitol: '4. Cheltuieli pentru construcții și montaj', pondere: '50-70%', descriere: 'Execuția propriu-zisă, materiale, manoperă, utilaje' },
  { capitol: '5. Cheltuieli pentru dotări', pondere: '5-15%', descriere: 'Echipamente, mobilier, instalații speciale' },
  { capitol: '6. Alte cheltuieli', pondere: '5-10%', descriere: 'Asigurări, taxe, neprevăzute, profit' }
];

const programeFinantare = [
  {
    program: 'PNRR',
    nume: 'Planul Național de Redresare și Reziliență',
    domenii: 'Energie, transport, sănătate, educație, digitalizare',
    tip: 'Grant + împrumut',
    intensitate: '100% pentru cheltuieli eligibile'
  },
  {
    program: 'POIM',
    nume: 'Programul Operațional Infrastructură Mare',
    domenii: 'Transport, mediu, energie',
    tip: 'Rambursare',
    intensitate: '85% UE, 15% cofinanțare națională'
  },
  {
    program: 'POC',
    nume: 'Programul Operațional Competitivitate',
    domenii: 'Cercetare, inovare, TIC, energie',
    tip: 'Rambursare',
    intensitate: '50-85%'
  },
  {
    program: 'POR',
    nume: 'Programul Operațional Regional',
    domenii: 'Dezvoltare urbană, infrastructură socială, turism',
    tip: 'Rambursare',
    intensitate: '50-98%'
  }
];

export function Management() {
  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
            <Users className="w-6 h-6 text-[#0066FF]" />
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
              Managementul Proiectelor și Subantrepresariatul
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              Structuri contractuale, management financiar și finanțări europene
            </p>
          </div>
        </div>

        {/* Contracte de antrepriză */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
            <FileSignature className="w-6 h-6 text-[#0066FF]" />
            Contractul de Antrepriză — Tipuri și Clauze Esențiale
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            {tipuriContracte.map((contract, index) => (
              <Card key={index} className="overflow-hidden">
                <CardHeader 
                  className="pb-3"
                  style={{ backgroundColor: `${contract.color}15` }}
                >
                  <div className="flex items-center gap-2">
                    <div 
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: contract.color }}
                    />
                    <CardTitle className="text-base">{contract.tip}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="pt-3">
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                    {contract.caracteristici}
                  </p>
                  <Badge variant="outline" className="text-xs">
                    {contract.aplicabilitate}
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Scale className="w-5 h-5 text-[#7B2CBF]" />
                Clauze Esențiale în Contractul de Antrepriză
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {clauzeEsentiale.map((clauza, index) => (
                  <div key={index} className="flex items-start gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <CheckCircle2 className="w-5 h-5 text-[#00CC99] mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-medium text-gray-900 dark:text-white text-sm">{clauza.nume}</h4>
                      <p className="text-xs text-gray-600 dark:text-gray-400">{clauza.descriere}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Subcontractare */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
            <Handshake className="w-6 h-6 text-[#00CC99]" />
            Delegarea prin Subantrepresariat
          </h3>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Briefcase className="w-5 h-5 text-[#0066FF]" />
                  Criterii de Evaluare a Subcontractanților
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {criteriiEvaluare.map((criteriu, index) => (
                    <div key={index} className="border-b last:border-0 pb-3 last:pb-0">
                      <h4 className="font-medium text-gray-900 dark:text-white text-sm mb-1">{criteriu.categorie}</h4>
                      <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">
                        <strong>Indicatori:</strong> {criteriu.indicatori}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-500">
                        <strong>Verificare:</strong> {criteriu.verificare}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-[#FF6B35]" />
                  Managementul Riscurilor în Subcontractare
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {riscuriSubcontractare.map((risc, index) => (
                    <div key={index} className="border-b last:border-0 pb-3 last:pb-0">
                      <h4 className="font-medium text-gray-900 dark:text-white text-sm mb-1">{risc.risc}</h4>
                      <p className="text-xs text-red-600 dark:text-red-400 mb-1">
                        <strong>Impact:</strong> {risc.impact}
                      </p>
                      <p className="text-xs text-emerald-600 dark:text-emerald-400">
                        <strong>Mitigare:</strong> {risc.mitigare}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-6">
            <h4 className="font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <Shield className="w-5 h-5 text-[#0066FF]" />
              Răspunderea Solidară și Delimitarea Responsabilităților
            </h4>
            <p className="text-sm text-gray-700 dark:text-gray-300 mb-3">
              <strong>Răspunderea solidară:</strong> Antreprenorul principal răspunde solidar cu subcontractanții 
              față de beneficiar pentru executarea corespunzătoare a lucrărilor. Beneficiarul poate acționa direct oricare dintre ei.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 mt-0.5 text-[#00CC99]" />
                <span className="text-gray-700 dark:text-gray-300">Domeniul de execuție clar definit, fără suprapuneri sau lacune</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 mt-0.5 text-[#00CC99]" />
                <span className="text-gray-700 dark:text-gray-300">Interfețe cu alți subcontractanți: puncte de racord, responsabilități de coordonare</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 mt-0.5 text-[#00CC99]" />
                <span className="text-gray-700 dark:text-gray-300">Documentația de predare-primire: procese-verbale, măsurători, certificate de calitate</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 mt-0.5 text-[#00CC99]" />
                <span className="text-gray-700 dark:text-gray-300">Căile de regres: procedură de notificare a deficiențelor, termene de remediere</span>
              </div>
            </div>
          </div>
        </div>

        {/* Management financiar */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
            <Wallet className="w-6 h-6 text-[#7B2CBF]" />
            Managementul Financiar al Proiectelor
          </h3>
          
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-[#0066FF]" />
                Structura Devizului General
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3">Capitol</th>
                      <th className="text-left py-3">Pondere tipică</th>
                      <th className="text-left py-3">Conținut</th>
                    </tr>
                  </thead>
                  <tbody>
                    {structuraDeviz.map((capitol, index) => (
                      <tr key={index} className="border-b last:border-0">
                        <td className="py-3 font-medium">{capitol.capitol}</td>
                        <td className="py-3">
                          <Badge 
                            variant="outline"
                            className={index === 3 ? 'bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' : ''}
                          >
                            {capitol.pondere}
                          </Badge>
                        </td>
                        <td className="py-3 text-gray-600 dark:text-gray-400">{capitol.descriere}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#00CC99]" />
                  Fluxul Financiar
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <div className="w-6 h-6 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center text-xs font-medium text-emerald-700 dark:text-emerald-400 flex-shrink-0">1</div>
                    <span className="text-gray-700 dark:text-gray-300">Avans de demarare: 10-30% cu garanție de restituire</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-6 h-6 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center text-xs font-medium text-emerald-700 dark:text-emerald-400 flex-shrink-0">2</div>
                    <span className="text-gray-700 dark:text-gray-300">Situații de lucrări lunare/periodice</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-6 h-6 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center text-xs font-medium text-emerald-700 dark:text-emerald-400 flex-shrink-0">3</div>
                    <span className="text-gray-700 dark:text-gray-300">Retenție de garanție: 5-10% din valoare</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-6 h-6 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center text-xs font-medium text-emerald-700 dark:text-emerald-400 flex-shrink-0">4</div>
                    <span className="text-gray-700 dark:text-gray-300">Plata finală la recepție</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center gap-2">
                  <Euro className="w-4 h-4 text-[#FFC107]" />
                  TVA și Impozitare
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                  <li><strong>Regim normal:</strong> TVA 19%</li>
                  <li><strong>Locuințe sociale:</strong> TVA 5%</li>
                  <li><strong>Renovări energetice:</strong> TVA 5%</li>
                  <li><strong>Impozit pe profit:</strong> 16%</li>
                  <li><strong>Microîntreprinderi:</strong> 1-3%</li>
                  <li><strong>CAS:</strong> 25% (angajator)</li>
                  <li><strong>CASS:</strong> 10% (angajator)</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-[#FF6B35]" />
                  Termene de Plată
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                  <li><strong>Sector public:</strong> 30-60 zile de la emiterea facturii</li>
                  <li><strong>Sector privat:</strong> conform contractului</li>
                  <li><strong>OUG 13/2011:</strong> termene maxime pentru sectorul public</li>
                  <li><strong>Penalități de întârziere:</strong> conform contract sau lege</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Finanțări europene */}
        <div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
            <Euro className="w-6 h-6 text-[#00CC99]" />
            Finanțări Europene și Proceduri de Rambursare
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {programeFinantare.map((program, index) => (
              <Card key={index}>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <Badge className="bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400">
                      {program.program}
                    </Badge>
                    <span className="text-xs text-gray-500 dark:text-gray-400">{program.tip}</span>
                  </div>
                  <CardTitle className="text-base mt-2">{program.nume}</CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                    <strong>Domenii:</strong> {program.domenii}
                  </p>
                  <p className="text-sm text-emerald-600 dark:text-emerald-400">
                    <strong>Intensitate:</strong> {program.intensitate}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-6 bg-violet-50 dark:bg-violet-900/20 rounded-xl p-6">
            <h4 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-[#7B2CBF]" />
              Procedura de Accesare a Fondurilor Europene
            </h4>
            <div className="flex flex-wrap items-center gap-2">
              {['Depunere cerere', 'Evaluare și selecție', 'Contractare', 'Implementare', 'Cereri de rambursare', 'Audit și control', 'Închidere proiect'].map((etapa, index) => (
                <div key={index} className="flex items-center">
                  <div className="px-3 py-1.5 bg-white dark:bg-gray-800 rounded-lg text-sm text-gray-700 dark:text-gray-300 shadow-sm">
                    {index + 1}. {etapa}
                  </div>
                  {index < 6 && (
                    <div className="w-4 h-px bg-gray-300 dark:bg-gray-600 mx-1" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

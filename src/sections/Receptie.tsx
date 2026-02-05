import { 
  CheckCircle, 
  FileCheck,
  Shield,
  Clock,
  Users,
  ClipboardList,
  AlertTriangle,
  CheckCircle2,
  AlertCircle,
  Building2
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const tipuriReceptie = [
  {
    tip: 'Recepția provizorie',
    descriere: 'Se efectuează la terminarea lucrărilor',
    elemente: [
      'Verificarea conformității cu proiectul, normativele, specificațiile',
      'Constatarea deficiențelor și stabilirea termenelor de remediere',
      'Predarea documentației de execuție și a manualelor de întreținere',
      'Eliberarea garanției de bună execuție și a retențiilor'
    ],
    color: '#0066FF'
  },
  {
    tip: 'Recepția finală',
    descriere: 'Se efectuează la expirarea perioadei de garanție (3-5 ani)',
    elemente: [
      'Verificarea stării de funcționare a tuturor elementelor',
      'Constatarea eventualelor deficiențe apărute în perioada de garanție',
      'Remedierea deficiențelor pe cheltuiala executantului',
      'Eliberarea garanțiilor finale și încheierea raporturilor contractuale'
    ],
    color: '#00CC99'
  },
  {
    tip: 'Recepția pe faze',
    descriere: 'Pentru lucrări complexe sau cu durată lungă',
    elemente: [
      'Recepția fundațiilor și infrastructurii',
      'Recepția structurii',
      'Recepția instalațiilor',
      'Recepția finisajelor'
    ],
    color: '#7B2CBF'
  },
  {
    tip: 'Recepția parțială',
    descriere: 'Pentru părți din lucrare care pot fi utilizate independent',
    elemente: [
      'Cu acordul părților',
      'Fiecare fază are propriul proces-verbal de recepție',
      'Efecte asupra termenelor de garanție'
    ],
    color: '#FF6B35'
  }
];

const comisiaReceptie = [
  { rol: 'Reprezentantul beneficiarului', functie: 'Președinte', obligatii: 'Coordonarea comisiei, semnarea procesului-verbal' },
  { rol: 'Reprezentantul autorității locale', functie: 'Membru', obligatii: 'Pentru construcții de interes public (primărie, consiliu județean)' },
  { rol: 'Trei specialiști în construcții', functie: 'Membri', obligatii: 'Desemnați de beneficiar, diferiți de proiectanți și executanți' },
  { rol: 'Dirigintele de șantier', functie: 'Consultativ', obligatii: 'Asistență tehnică, clarificări privind execuția' },
  { rol: 'Reprezentanții proiectanților', functie: 'Consultativ', obligatii: 'Verificarea conformității cu proiectul' },
  { rol: 'Reprezentanții executanților', functie: 'Consultativ', obligatii: 'Prezentarea lucrărilor, remedierea deficiențelor' }
];

const clasificareDeficiente = [
  {
    categorie: 'Critice',
    definitie: 'Afectează siguranța, stabilitatea, funcționarea esențială',
    termen: 'Imediat, înainte de recepție',
    efecte: 'Recepție amânată',
    color: '#DC3545'
  },
  {
    categorie: 'Majore',
    definitie: 'Afectează confortul, durabilitatea, aspectul',
    termen: '30-90 zile',
    efecte: 'Recepție cu rezerve, retenție suplimentară',
    color: '#FF6B35'
  },
  {
    categorie: 'Minore',
    definitie: 'Defecte cosmetice, neconformități nesemnificative',
    termen: '15-30 zile',
    efecte: 'Recepție cu rezerve',
    color: '#FFC107'
  }
];

const perioadeGarantie = [
  {
    categorie: 'A (excepțională) și B (deosebită)',
    perioada: '5 ani',
    prelungire: 'Cu perioada remedierii deficiențelor',
    color: '#0066FF'
  },
  {
    categorie: 'C (normală)',
    perioada: '3 ani',
    prelungire: 'Cu perioada remedierii deficiențelor',
    color: '#00CC99'
  },
  {
    categorie: 'D (redusă)',
    perioada: '1 an',
    prelungire: 'Cu perioada remedierii deficiențelor',
    color: '#6C757D'
  },
  {
    categorie: 'Elemente de finisaje',
    perioada: '2 ani',
    prelungire: 'Posibil de extins prin contract',
    color: '#7B2CBF'
  },
  {
    categorie: 'Structura de rezistență (decada)',
    perioada: '10 ani',
    prelungire: 'Poate fi redusă prin convenție, dar nu sub 5 ani',
    color: '#FF6B35'
  }
];

const asigurari = [
  {
    tip: 'Asigurare obligatorie a construcțiilor (Legea 260/2008)',
    acoperire: 'Daune produse terților prin prăbușire, desprindere de elemente, risc iminent de prăbușire',
    suma: 'Minim 50.000 euro pentru locuințe individuale, proporțional mai mare pentru clădiri mai mari'
  },
  {
    tip: 'RCA utilaje',
    acoperire: 'Pagube produse terților de utilaje și echipamente',
    obligatorie: 'Da'
  },
  {
    tip: 'CASCO utilaje',
    acoperire: 'Avarii proprii ale utilajelor',
    obligatorie: 'Recomandat'
  },
  {
    tip: 'Răspundere civilă profesională',
    acoperire: 'Prejudicii cauzate prin erori profesionale (proiectanți, verificatori, diriginți)',
    obligatorie: 'Obligatorie pentru proiectanți'
  },
  {
    tip: 'Asigurare de viață și accidente',
    acoperire: 'Lucrători în șantier',
    obligatorie: 'Recomandat'
  }
];

export function Receptie() {
  return (
    <section className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
            <CheckCircle className="w-6 h-6 text-[#00CC99]" />
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
              Recepția Lucrărilor și Garanții
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              Proceduri de recepție, perioade de garanție și asigurări obligatorii
            </p>
          </div>
        </div>

        {/* Tipuri de recepție */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
            <FileCheck className="w-6 h-6 text-[#0066FF]" />
            Tipuri de Recepție
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {tipuriReceptie.map((receptie, index) => (
              <Card key={index} className="overflow-hidden">
                <CardHeader 
                  className="pb-4"
                  style={{ backgroundColor: `${receptie.color}10` }}
                >
                  <div className="flex items-center gap-3">
                    <div 
                      className="w-10 h-10 rounded-lg flex items-center justify-center"
                      style={{ backgroundColor: receptie.color }}
                    >
                      <CheckCircle2 className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{receptie.tip}</CardTitle>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-4">
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                    {receptie.descriere}
                  </p>
                  <ul className="space-y-2">
                    {receptie.elemente.map((element, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300">
                        <div 
                          className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0"
                          style={{ backgroundColor: receptie.color }}
                        />
                        {element}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Comisia de recepție */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
            <Users className="w-6 h-6 text-[#7B2CBF]" />
            Comisia de Recepție — Componență și Atribuții
          </h3>
          
          <div className="bg-gray-50 dark:bg-gray-800 rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-100 dark:bg-gray-700">
                  <tr>
                    <th className="px-6 py-4 text-left font-semibold text-gray-900 dark:text-white">Rol</th>
                    <th className="px-6 py-4 text-left font-semibold text-gray-900 dark:text-white">Funcție</th>
                    <th className="px-6 py-4 text-left font-semibold text-gray-900 dark:text-white">Obligații</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                  {comisiaReceptie.map((membru, index) => (
                    <tr key={index} className="hover:bg-white dark:hover:bg-gray-700/50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          {membru.functie === 'Președinte' ? (
                            <Badge className="bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">
                              {membru.functie}
                            </Badge>
                          ) : membru.functie === 'Consultativ' ? (
                            <Badge variant="outline" className="text-gray-500">
                              {membru.functie}
                            </Badge>
                          ) : (
                            <Badge variant="secondary">{membru.functie}</Badge>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">{membru.rol}</td>
                      <td className="px-6 py-4 text-gray-600 dark:text-gray-400">{membru.obligatii}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-6 bg-blue-50 dark:bg-blue-900/20 rounded-xl p-6">
            <h4 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
              <ClipboardList className="w-5 h-5 text-[#0066FF]" />
              Conținutul Procesului-Verbal de Recepție
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {[
                'Data și locul recepției',
                'Componența comisiei',
                'Descrierea lucrărilor recepționate',
                'Referințele la documentația tehnică (autorizație, proiect, avize, procese-verbale)',
                'Constatările comisiei (conformități și neconformități)',
                'Deficiențele constatate și termenele de remediere',
                'Tipul de recepție',
                'Anexele (liste de deficiențe, documente depuse)'
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 mt-0.5 text-[#0066FF]" />
                  <span className="text-sm text-gray-700 dark:text-gray-300">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Deficiențe */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
            <AlertTriangle className="w-6 h-6 text-[#FF6B35]" />
            Constatarea și Remedierea Deficiențelor
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {clasificareDeficiente.map((deficienta, index) => (
              <Card key={index} className="overflow-hidden">
                <div 
                  className="h-2"
                  style={{ backgroundColor: deficienta.color }}
                />
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-2">
                    <div 
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: deficienta.color }}
                    />
                    <CardTitle className="text-lg">{deficienta.categorie}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                    {deficienta.definitie}
                  </p>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-700 dark:text-gray-300">
                        <strong>Termen:</strong> {deficienta.termen}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-700 dark:text-gray-300">
                        <strong>Efecte:</strong> {deficienta.efecte}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Perioade de garanție */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
            <Shield className="w-6 h-6 text-[#0066FF]" />
            Perioade de Garanție și Răspundere
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {perioadeGarantie.map((garantie, index) => (
              <Card key={index} className="overflow-hidden">
                <CardHeader 
                  className="pb-3"
                  style={{ backgroundColor: `${garantie.color}10` }}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div 
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: garantie.color }}
                      />
                      <span className="font-medium text-gray-900 dark:text-white">{garantie.categorie}</span>
                    </div>
                    <Badge 
                      style={{ backgroundColor: garantie.color, color: 'white' }}
                    >
                      {garantie.perioada}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="pt-3">
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {garantie.prelungire}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-6 bg-yellow-50 dark:bg-yellow-900/20 rounded-xl p-6">
            <h4 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
              Decada de Răspundere pentru Structura de Rezistență
            </h4>
            <p className="text-sm text-gray-700 dark:text-gray-300 mb-3">
              Perioada de <strong>10 ani</strong> de la recepția finală, în care proiectanții și executanții răspund pentru 
              <strong> vicii ascunse</strong> ale structurii de rezistență care o fac improprie destinației sau periculoasă.
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Poate fi redusă prin convenție, dar <strong>nu sub 5 ani</strong>.
            </p>
          </div>
        </div>

        {/* Asigurări */}
        <div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
            <Shield className="w-6 h-6 text-[#00CC99]" />
            Asigurări Obligatorii în Construcții
          </h3>
          
          <div className="bg-gray-50 dark:bg-gray-800 rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-100 dark:bg-gray-700">
                  <tr>
                    <th className="px-6 py-4 text-left font-semibold text-gray-900 dark:text-white">Tip asigurare</th>
                    <th className="px-6 py-4 text-left font-semibold text-gray-900 dark:text-white">Acoperire</th>
                    <th className="px-6 py-4 text-left font-semibold text-gray-900 dark:text-white">Obligatorie</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                  {asigurari.map((asigurare, index) => (
                    <tr key={index} className="hover:bg-white dark:hover:bg-gray-700/50 transition-colors">
                      <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">{asigurare.tip}</td>
                      <td className="px-6 py-4 text-gray-600 dark:text-gray-400">{asigurare.acoperire}</td>
                      <td className="px-6 py-4">
                        {asigurare.obligatorie === 'Da' || asigurare.obligatorie === 'Obligatorie pentru proiectanți' ? (
                          <Badge className="bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400">
                            Da
                          </Badge>
                        ) : asigurare.obligatorie === 'Recomandat' ? (
                          <Badge variant="outline" className="text-yellow-600 border-yellow-300">
                            Recomandat
                          </Badge>
                        ) : (
                          <span className="text-gray-600 dark:text-gray-400">{asigurare.suma}</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-6 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl p-6">
            <h4 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
              <Building2 className="w-5 h-5 text-[#00CC99]" />
              Asigurarea Obligatorie a Construcțiilor (Legea 260/2008)
            </h4>
            <p className="text-sm text-gray-700 dark:text-gray-300">
              Acoperă daunele produse terților prin: <strong>prăbușirea sau riscul iminent de prăbușire</strong>, 
              <strong> desprinderea de elemente de construcție</strong>, și alte evenimente legate de starea construcției.
            </p>
            <div className="mt-3 flex items-center gap-2">
              <Badge className="bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400">
                Suma asigurată minimă
              </Badge>
              <span className="text-sm text-gray-700 dark:text-gray-300">
                50.000 euro pentru locuințe individuale, proporțional mai mare pentru clădiri mai mari
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

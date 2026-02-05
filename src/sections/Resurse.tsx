import { useState } from 'react';
import { 
  Calculator, 
  BookOpen,
  FileText,
  Scale,
  ClipboardList,
  TrendingUp,
  Zap,
  Wind,
  Info,
  Download,
  ExternalLink,
  ChevronRight,
  Bell
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from 'sonner';

// Calculator de sarcini structurale
function CalculatorSarcini() {
  const [suprafata, setSuprafata] = useState('');
  const [inaltime, setInaltime] = useState('');
  const [zona, setZona] = useState('');
  const [rezultat, setRezultat] = useState<{
    greutateProprie: number;
    incarcareExploatare: number;
    incarcareZapada: number;
    incarcareVant: number;
    total: number;
  } | null>(null);

  const calculeaza = () => {
    const S = parseFloat(suprafata) || 0;
    const H = parseFloat(inaltime) || 0;
    const Z = parseFloat(zona) || 1;

    const greutateProprie = S * 500; // kg/m² estimativ
    const incarcareExploatare = S * 200; // kg/m² uz general
    const incarcareZapada = S * Z * 150; // kg/m² în funcție de zonă
    const incarcareVant = S * H * 0.5; // kg/m² simplificat
    const total = greutateProprie + incarcareExploatare + incarcareZapada + incarcareVant;

    setRezultat({
      greutateProprie,
      incarcareExploatare,
      incarcareZapada,
      incarcareVant,
      total
    });
    
    toast.success('Calcul efectuat cu succes!');
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <Label>Suprafață construită (m²)</Label>
          <Input 
            type="number" 
            value={suprafata} 
            onChange={(e) => setSuprafata(e.target.value)}
            placeholder="Ex: 150"
          />
        </div>
        <div>
          <Label>Înălțime clădire (m)</Label>
          <Input 
            type="number" 
            value={inaltime} 
            onChange={(e) => setInaltime(e.target.value)}
            placeholder="Ex: 9"
          />
        </div>
        <div>
          <Label>Zonă zăpadă (1-4)</Label>
          <Input 
            type="number" 
            min="1" 
            max="4" 
            value={zona} 
            onChange={(e) => setZona(e.target.value)}
            placeholder="Ex: 2"
          />
        </div>
      </div>
      
      <Button onClick={calculeaza} className="w-full md:w-auto">
        <Calculator className="w-4 h-4 mr-2" />
        Calculează
      </Button>

      {rezultat && (
        <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 space-y-2">
          <h4 className="font-medium text-gray-900 dark:text-white">Rezultate:</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Greutate proprie:</span>
              <span className="font-medium">{rezultat.greutateProprie.toLocaleString()} kg</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Încărcare exploatare:</span>
              <span className="font-medium">{rezultat.incarcareExploatare.toLocaleString()} kg</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Încărcare zăpadă:</span>
              <span className="font-medium">{rezultat.incarcareZapada.toLocaleString()} kg</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Încărcare vânt:</span>
              <span className="font-medium">{rezultat.incarcareVant.toLocaleString()} kg</span>
            </div>
            <div className="flex justify-between border-t pt-2 mt-2 col-span-2">
              <span className="font-medium text-gray-900 dark:text-white">Total încărcare:</span>
              <span className="font-bold text-[#0066FF]">{rezultat.total.toLocaleString()} kg</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Calculator de bilanț termic
function CalculatorBilantTermic() {
  const [volum, setVolum] = useState('');
  const [izolatie, setIzolatie] = useState('medie');
  const [zonaClimatica, setZonaClimatica] = useState('3');
  const [rezultat, setRezultat] = useState<{
    pierderiTransmisie: number;
    pierderiVentilatie: number;
    putereNecesara: number;
    energieAnuala: number;
  } | null>(null);

  const calculeaza = () => {
    const V = parseFloat(volum) || 0;
    const coefIzolatie = izolatie === 'slaba' ? 1.5 : izolatie === 'medie' ? 1.0 : 0.6;
    const gradZona = parseFloat(zonaClimatica) || 3;

    const pierderiTransmisie = V * 0.4 * coefIzolatie * gradZona;
    const pierderiVentilatie = V * 0.2 * gradZona;
    const putereNecesara = (pierderiTransmisie + pierderiVentilatie) * 100;
    const energieAnuala = putereNecesara * 2000;

    setRezultat({
      pierderiTransmisie,
      pierderiVentilatie,
      putereNecesara,
      energieAnuala
    });
    
    toast.success('Bilanț termic calculat!');
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <Label>Volum clădire (m³)</Label>
          <Input 
            type="number" 
            value={volum} 
            onChange={(e) => setVolum(e.target.value)}
            placeholder="Ex: 450"
          />
        </div>
        <div>
          <Label>Nivel izolație</Label>
          <select 
            value={izolatie} 
            onChange={(e) => setIzolatie(e.target.value)}
            className="w-full h-10 px-3 rounded-md border border-input bg-background"
          >
            <option value="slaba">Slabă</option>
            <option value="medie">Medie</option>
            <option value="buna">Bună</option>
          </select>
        </div>
        <div>
          <Label>Zonă climatică (1-5)</Label>
          <Input 
            type="number" 
            min="1" 
            max="5" 
            value={zonaClimatica} 
            onChange={(e) => setZonaClimatica(e.target.value)}
            placeholder="Ex: 3"
          />
        </div>
      </div>
      
      <Button onClick={calculeaza} className="w-full md:w-auto">
        <Wind className="w-4 h-4 mr-2" />
        Calculează bilanțul termic
      </Button>

      {rezultat && (
        <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 space-y-2">
          <h4 className="font-medium text-gray-900 dark:text-white">Rezultate:</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Pierderi prin transmisie:</span>
              <span className="font-medium">{rezultat.pierderiTransmisie.toFixed(2)} kW</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Pierderi prin ventilație:</span>
              <span className="font-medium">{rezultat.pierderiVentilatie.toFixed(2)} kW</span>
            </div>
            <div className="flex justify-between border-t pt-2 mt-2">
              <span className="font-medium text-gray-900 dark:text-white">Putere necesară:</span>
              <span className="font-bold text-[#00CC99]">{rezultat.putereNecesara.toFixed(2)} W</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Energie anuală estimată:</span>
              <span className="font-medium">{(rezultat.energieAnuala / 1000).toFixed(2)} MWh</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Calculator de secțiuni cabluri
function CalculatorCabluri() {
  const [putere, setPutere] = useState('');
  const [tensiune, setTensiune] = useState('230');
  const [lungime, setLungime] = useState('');
  const [rezultat, setRezultat] = useState<{
    curent: number;
    sectiune: string;
    cadereTensiune: number;
    protectie: string;
  } | null>(null);

  const calculeaza = () => {
    const P = parseFloat(putere) || 0;
    const U = parseFloat(tensiune) || 230;
    const L = parseFloat(lungime) || 0;

    const curent = P / U;
    let sectiune = '1.5';
    let protectie = '10A';

    if (curent > 16) {
      sectiune = '4';
      protectie = '25A';
    } else if (curent > 10) {
      sectiune = '2.5';
      protectie = '16A';
    }

    const cadereTensiune = (2 * L * curent * 0.0175) / parseFloat(sectiune);

    setRezultat({
      curent,
      sectiune,
      cadereTensiune,
      protectie
    });
    
    toast.success('Secțiune cablu calculată!');
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <Label>Putere consumator (W)</Label>
          <Input 
            type="number" 
            value={putere} 
            onChange={(e) => setPutere(e.target.value)}
            placeholder="Ex: 2000"
          />
        </div>
        <div>
          <Label>Tensiune (V)</Label>
          <Input 
            type="number" 
            value={tensiune} 
            onChange={(e) => setTensiune(e.target.value)}
            placeholder="230 sau 400"
          />
        </div>
        <div>
          <Label>Lungime circuit (m)</Label>
          <Input 
            type="number" 
            value={lungime} 
            onChange={(e) => setLungime(e.target.value)}
            placeholder="Ex: 25"
          />
        </div>
      </div>
      
      <Button onClick={calculeaza} className="w-full md:w-auto">
        <Zap className="w-4 h-4 mr-2" />
        Calculează secțiunea
      </Button>

      {rezultat && (
        <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 space-y-2">
          <h4 className="font-medium text-gray-900 dark:text-white">Rezultate:</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Curent nominal:</span>
              <span className="font-medium">{rezultat.curent.toFixed(2)} A</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Secțiune recomandată:</span>
              <span className="font-bold text-[#FFC107]">{rezultat.sectiune} mm²</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Cădere de tensiune:</span>
              <span className="font-medium">{rezultat.cadereTensiune.toFixed(2)} V ({((rezultat.cadereTensiune/230)*100).toFixed(1)}%)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Protecție recomandată:</span>
              <span className="font-medium">{rezultat.protectie}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Calculator de rentabilitate
function CalculatorRentabilitate() {
  const [investitie, setInvestitie] = useState('');
  const [venituri, setVenituri] = useState('');
  const [cheltuieli, setCheltuieli] = useState('');
  const [durata, setDurata] = useState('');
  const [rezultat, setRezultat] = useState<{
    van: number;
    pri: number;
    rbc: number;
  } | null>(null);

  const calculeaza = () => {
    const I = parseFloat(investitie) || 0;
    const V = parseFloat(venituri) || 0;
    const C = parseFloat(cheltuieli) || 0;
    const D = parseFloat(durata) || 1;

    const fluxNetAnual = V - C;
    const van = fluxNetAnual * D - I;
    const pri = I / fluxNetAnual;
    const rbc = (fluxNetAnual * D) / I;

    setRezultat({
      van,
      pri,
      rbc
    });
    
    toast.success('Analiză financiară efectuată!');
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <Label>Investiție inițială (lei)</Label>
          <Input 
            type="number" 
            value={investitie} 
            onChange={(e) => setInvestitie(e.target.value)}
            placeholder="Ex: 500000"
          />
        </div>
        <div>
          <Label>Venituri anuale (lei)</Label>
          <Input 
            type="number" 
            value={venituri} 
            onChange={(e) => setVenituri(e.target.value)}
            placeholder="Ex: 150000"
          />
        </div>
        <div>
          <Label>Cheltuieli anuale (lei)</Label>
          <Input 
            type="number" 
            value={cheltuieli} 
            onChange={(e) => setCheltuieli(e.target.value)}
            placeholder="Ex: 50000"
          />
        </div>
        <div>
          <Label>Durată proiect (ani)</Label>
          <Input 
            type="number" 
            value={durata} 
            onChange={(e) => setDurata(e.target.value)}
            placeholder="Ex: 10"
          />
        </div>
      </div>
      
      <Button onClick={calculeaza} className="w-full md:w-auto">
        <TrendingUp className="w-4 h-4 mr-2" />
        Calculează indicatorii
      </Button>

      {rezultat && (
        <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 space-y-2">
          <h4 className="font-medium text-gray-900 dark:text-white">Indicatori financiari:</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="bg-white dark:bg-gray-700 rounded-lg p-3">
              <span className="text-gray-500 dark:text-gray-400 block text-xs uppercase">VAN</span>
              <span className={`text-lg font-bold ${rezultat.van > 0 ? 'text-[#00CC99]' : 'text-[#DC3545]'}`}>
                {rezultat.van.toLocaleString()} lei
              </span>
              <span className="text-xs text-gray-500 dark:text-gray-400 block">
                {rezultat.van > 0 ? 'Proiect viabil' : 'Proiect neviabil'}
              </span>
            </div>
            <div className="bg-white dark:bg-gray-700 rounded-lg p-3">
              <span className="text-gray-500 dark:text-gray-400 block text-xs uppercase">PRI</span>
              <span className="text-lg font-bold text-[#0066FF]">
                {rezultat.pri.toFixed(2)} ani
              </span>
              <span className="text-xs text-gray-500 dark:text-gray-400 block">
                Perioada de recuperare
              </span>
            </div>
            <div className="bg-white dark:bg-gray-700 rounded-lg p-3">
              <span className="text-gray-500 dark:text-gray-400 block text-xs uppercase">R B/C</span>
              <span className={`text-lg font-bold ${rezultat.rbc > 1 ? 'text-[#00CC99]' : 'text-[#DC3545]'}`}>
                {rezultat.rbc.toFixed(2)}
              </span>
              <span className="text-xs text-gray-500 dark:text-gray-400 block">
                {rezultat.rbc > 1 ? 'Beneficii > Cheltuieli' : 'Beneficii < Cheltuieli'}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const normativePopulare = [
  { cod: 'NP 007-97', titlu: 'Normativ pentru proiectarea structurilor de beton', domeniu: 'Structuri' },
  { cod: 'NP 056-02', titlu: 'Normativ pentru instalații electrice', domeniu: 'Electrice' },
  { cod: 'CR 0-2012', titlu: 'Cod de proiectare — Baze de proiectare', domeniu: 'Generale' },
  { cod: 'SR EN 1990', titlu: 'Eurocod 0 — Baze de calcul structural', domeniu: 'Eurocoduri' },
  { cod: 'SR EN 1992', titlu: 'Eurocod 2 — Proiectarea structurilor de beton', domeniu: 'Eurocoduri' },
  { cod: 'SR EN 1993', titlu: 'Eurocod 3 — Proiectarea structurilor de oțel', domeniu: 'Eurocoduri' },
  { cod: 'SR EN 806', titlu: 'Instalații interioare de apă potabilă', domeniu: 'Instalații' },
  { cod: 'SR EN 60364', titlu: 'Instalații electrice de joasă tensiune', domeniu: 'Instalații' },
];

const formulare = [
  { nume: 'Contract de antrepriză', tip: 'Contract' },
  { nume: 'Contract de proiectare', tip: 'Contract' },
  { nume: 'Contract de dirigenție de șantier', tip: 'Contract' },
  { nume: 'Proces-verbal de recepție', tip: 'Proces-verbal' },
  { nume: 'Ordin de începere a lucrărilor', tip: 'Document șantier' },
  { nume: 'Situație de lucrări', tip: 'Financiar' },
  { nume: 'Certificat de plată', tip: 'Financiar' },
];

export function Resurse() {
  return (
    <section className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-xl bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center">
            <Calculator className="w-6 h-6 text-[#FF6B35]" />
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
              Resurse și Instrumente Interactive
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              Calculatoare tehnice, bibliotecă de normative și formulare utile
            </p>
          </div>
        </div>

        {/* Calculatoare */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
            <Calculator className="w-6 h-6 text-[#FF6B35]" />
            Breviare de Calcul și Calculatoare Online
          </h3>
          
          <Tabs defaultValue="sarcini" className="w-full">
            <TabsList className="grid grid-cols-2 md:grid-cols-4 w-full">
              <TabsTrigger value="sarcini">Sarcini structurale</TabsTrigger>
              <TabsTrigger value="termic">Bilanț termic</TabsTrigger>
              <TabsTrigger value="cabluri">Secțiuni cabluri</TabsTrigger>
              <TabsTrigger value="rentabilitate">Rentabilitate</TabsTrigger>
            </TabsList>
            
            <TabsContent value="sarcini">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-[#0066FF]" />
                    Calculator de sarcini și încărcări structurale
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CalculatorSarcini />
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="termic">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Wind className="w-5 h-5 text-[#00CC99]" />
                    Calculator de bilanț termic și putere frigorifică
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CalculatorBilantTermic />
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="cabluri">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Zap className="w-5 h-5 text-[#FFC107]" />
                    Calculator de secțiuni de cabluri electrice
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CalculatorCabluri />
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="rentabilitate">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-[#7B2CBF]" />
                    Calculator de amortizare și rentabilitate investiții
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CalculatorRentabilitate />
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Biblioteca de normative */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-[#0066FF]" />
            Biblioteca de Normative și Ghiduri
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {normativePopulare.map((normativ, index) => (
              <Card key={index} className="group hover:shadow-md transition-shadow cursor-pointer">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <Badge className="bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">
                      {normativ.cod}
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      {normativ.domeniu}
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-700 dark:text-gray-300 group-hover:text-[#0066FF] transition-colors">
                    {normativ.titlu}
                  </p>
                  <div className="mt-3 flex items-center gap-2 text-xs text-gray-500">
                    <ExternalLink className="w-3 h-3" />
                    <span>Vezi detalii</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="mt-6 text-center">
            <Button variant="outline">
              <BookOpen className="w-4 h-4 mr-2" />
              Vezi toate normativele
              <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>

        {/* Formulare */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
            <ClipboardList className="w-6 h-6 text-[#00CC99]" />
            Formulare și Modele de Documente
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {formulare.map((formular, index) => (
              <Card key={index} className="group hover:shadow-md transition-shadow cursor-pointer">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center flex-shrink-0">
                      <FileText className="w-5 h-5 text-[#00CC99]" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900 dark:text-white group-hover:text-[#00CC99] transition-colors">
                        {formular.nume}
                      </p>
                      <Badge variant="outline" className="text-xs mt-1">
                        {formular.tip}
                      </Badge>
                    </div>
                  </div>
                  <div className="mt-3 flex items-center gap-2 text-xs text-gray-500">
                    <Download className="w-3 h-3" />
                    <span>Descarcă PDF / DOC</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Newsletter și alerte */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 border-blue-200 dark:border-blue-800">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Bell className="w-5 h-5 text-[#0066FF]" />
                Abonează-te la newsletter
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                Primești săptămânal rezumatul noutăților legislative, analize de impact și studii de caz.
              </p>
              <div className="flex gap-2">
                <Input placeholder="Adresa ta de email" className="flex-1" />
                <Button>Abonează-te</Button>
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-500 mt-2">
                Prin abonare, ești de acord cu politica de confidențialitate. Te poți dezabona oricând.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-900/20 dark:to-teal-900/20 border-emerald-200 dark:border-emerald-800">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Scale className="w-5 h-5 text-[#00CC99]" />
                Jurisprudență și decizii relevante
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                Baza de date cu decizii ale ÎCCJ, CCR și tribunalelor administrative în materie de construcții.
              </p>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <ChevronRight className="w-4 h-4 text-[#00CC99]" />
                  <span className="text-gray-700 dark:text-gray-300">Decizia CCR nr. 643/2024 — suspendarea autorizațiilor</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <ChevronRight className="w-4 h-4 text-[#00CC99]" />
                  <span className="text-gray-700 dark:text-gray-300">Hotărâri privind răspunderea în construcții</span>
                </div>
              </div>
              <Button variant="outline" className="mt-4 w-full">
                <Scale className="w-4 h-4 mr-2" />
                Caută în jurisprudență
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Info footer */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-100 dark:bg-gray-800 text-sm text-gray-600 dark:text-gray-400">
            <Info className="w-4 h-4" />
            Ultima actualizare: 5 februarie 2026
          </div>
        </div>
      </div>
    </section>
  );
}

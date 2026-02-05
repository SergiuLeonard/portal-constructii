import { 
  Building2,
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  FileText,
  Shield,
  Scale,
  Triangle,
  Circle,
  Square
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { toast } from 'sonner';

const linkuriLegislatie = [
  { nume: 'Monitorul Oficial', url: 'https://monitoruloficial.ro' },
  { nume: 'MLPDA — Ministerul Lucrărilor Publice', url: 'https://www.mlpda.ro' },
  { nume: 'ISC — Inspectoratul de Stat în Construcții', url: 'https://www.isc.ro' },
];

const linkuriInstitutii = [
  { nume: 'Primăria Municipiului București', url: '#' },
  { nume: 'Consilii județene', url: '#' },
  { nume: 'Inspectoratele teritoriale de muncă', url: '#' },
  { nume: 'Agențiile pentru Protecția Mediului', url: '#' },
];

const linkuriAsociatii = [
  { nume: 'OAR — Ordinul Arhitecților', url: 'https://www.oar.archi' },
  { nume: 'OIR — Ordinul Inginerilor', url: 'https://www.oir.ro' },
  { nume: 'AICPS — Asociația Inginerilor Constructori', url: '#' },
  { nume: 'AGER — Asociația Geodezilor', url: '#' },
];

export function Footer() {
  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Te-ai abonat cu succes la newsletter!');
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Mesajul tău a fost trimis. Îți vom răspunde în cel mai scurt timp!');
  };

  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Column 1: Logo and description */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="relative w-10 h-10 flex items-center justify-center">
                <Triangle className="w-5 h-5 text-[#0066FF] absolute -top-0.5 left-1/2 -translate-x-1/2" />
                <Circle className="w-3 h-3 text-[#00CC99] absolute top-1/2 left-1 -translate-y-1/2" />
                <Square className="w-3 h-3 text-[#FF6B35] absolute top-1/2 right-1 -translate-y-1/2 rotate-12" />
                <div className="w-2 h-2 bg-[#7B2CBF] rounded-full absolute bottom-1 left-1/2 -translate-x-1/2" />
              </div>
              <div>
                <span className="font-bold text-white leading-tight block">
                  Portal Construcții
                </span>
                <span className="text-xs text-gray-500">
                  România
                </span>
              </div>
            </div>
            <p className="text-sm text-gray-400 mb-6">
              Platformă educațională pentru profesioniști și investitori în construcții și instalații. 
              De la legislație la execuție, tot ce ai nevoie într-un singur portal.
            </p>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <Mail className="w-4 h-4 text-gray-500" />
                <span>contact@portal-constructii.ro</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Phone className="w-4 h-4 text-gray-500" />
                <span>+40 21 123 4567</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <MapPin className="w-4 h-4 text-gray-500" />
                <span>București, România</span>
              </div>
            </div>
          </div>

          {/* Column 2: Linkuri utile */}
          <div>
            <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
              <FileText className="w-4 h-4" />
              Legislație și Instituții
            </h3>
            <div className="space-y-4">
              <div>
                <h4 className="text-xs font-medium text-gray-500 uppercase mb-2">Legislație</h4>
                <ul className="space-y-2">
                  {linkuriLegislatie.map((link, index) => (
                    <li key={index}>
                      <a 
                        href={link.url} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-sm hover:text-white transition-colors flex items-center gap-1"
                      >
                        {link.nume}
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-xs font-medium text-gray-500 uppercase mb-2">Instituții</h4>
                <ul className="space-y-2">
                  {linkuriInstitutii.map((link, index) => (
                    <li key={index}>
                      <a 
                        href={link.url}
                        className="text-sm hover:text-white transition-colors flex items-center gap-1"
                      >
                        {link.nume}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-xs font-medium text-gray-500 uppercase mb-2">Asociații profesionale</h4>
                <ul className="space-y-2">
                  {linkuriAsociatii.map((link, index) => (
                    <li key={index}>
                      <a 
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm hover:text-white transition-colors flex items-center gap-1"
                      >
                        {link.nume}
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Column 3: Contact form */}
          <div>
            <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
              <Building2 className="w-4 h-4" />
              Contact rapid
            </h3>
            <form onSubmit={handleContactSubmit} className="space-y-3">
              <Input 
                placeholder="Numele tău" 
                className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-500"
              />
              <Input 
                type="email"
                placeholder="Adresa de email" 
                className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-500"
              />
              <textarea 
                placeholder="Mesajul tău"
                rows={3}
                className="w-full px-3 py-2 rounded-md bg-gray-800 border border-gray-700 text-white placeholder:text-gray-500 text-sm resize-none"
              />
              <div className="flex items-start gap-2">
                <Checkbox id="gdpr" className="mt-1" />
                <label htmlFor="gdpr" className="text-xs text-gray-400">
                  Sunt de acord cu prelucrarea datelor personale conform GDPR
                </label>
              </div>
              <Button type="submit" className="w-full">
                Trimite mesaj
              </Button>
            </form>
          </div>

          {/* Column 4: Newsletter */}
          <div>
            <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
              <Scale className="w-4 h-4" />
              Newsletter
            </h3>
            <p className="text-sm text-gray-400 mb-4">
              Abonează-te pentru a primi noutăți legislative, alerte și resurse utile direct în inbox.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="space-y-3">
              <Input 
                type="email"
                placeholder="Adresa de email" 
                className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-500"
              />
              <Button type="submit" variant="outline" className="w-full border-gray-600 hover:bg-gray-800">
                Abonează-te
              </Button>
            </form>
            <div className="mt-4 p-3 bg-gray-800 rounded-lg">
              <p className="text-xs text-gray-400">
                <Shield className="w-3 h-3 inline mr-1" />
                Datele tale sunt în siguranță. Respectăm confidențialitatea conform GDPR.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-sm">
              <a href="#" className="hover:text-white transition-colors">Mențiuni legale</a>
              <span className="text-gray-700">|</span>
              <a href="#" className="hover:text-white transition-colors">Politica de confidențialitate</a>
              <span className="text-gray-700">|</span>
              <a href="#" className="hover:text-white transition-colors">Termeni și condiții</a>
              <span className="text-gray-700">|</span>
              <a href="#" className="hover:text-white transition-colors">Cookies</a>
            </div>
            <div className="text-sm text-gray-500">
              Ultima actualizare: <span className="text-gray-400">5 februarie 2026</span>
            </div>
          </div>
          <div className="mt-4 text-center text-xs text-gray-600">
            © 2026 Portal Construcții & Instalații România. Toate drepturile rezervate.
          </div>
        </div>
      </div>
    </footer>
  );
}

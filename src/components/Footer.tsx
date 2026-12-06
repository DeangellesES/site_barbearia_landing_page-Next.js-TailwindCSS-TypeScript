import { Clock, Mail, MapPin, Phone } from "lucide-react";

const navLinks = [
  { href: "#sobre", label: "Sobre" },
  { href: "#servicos", label: "Serviços" },
  { href: "#localizacao", label: "Localização" },
  { href: "#faq", label: "Dúvidas" },
  { href: "#contato", label: "Contato" },
];

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[18px] w-[18px] fill-current">
      <path d="M7 2C4.24 2 2 4.24 2 7v10c0 2.76 2.24 5 5 5h10c2.76 0 5-2.24 5-5V7c0-2.76-2.24-5-5-5H7zm0 2h10c1.66 0 3 1.34 3 3v10c0 1.66-1.34 3-3 3H7c-1.66 0-3-1.34-3-3V7c0-1.66 1.34-3 3-3zm11 1.5a1 1 0 100 2 1 1 0 000-2zM12 7a5 5 0 100 10 5 5 0 000-10zm0 2a3 3 0 110 6 3 3 0 010-6z" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[18px] w-[18px] fill-current">
      <path d="M22 12a10 10 0 10-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46H15.2c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0022 12z" />
    </svg>
  );
}

// function WhatsAppIcon() {
//   return (
//     <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[18px] w-[18px] fill-current">
//       <path d="M12.04 2a9.9 9.9 0 00-8.48 15.06L2.3 21.7l4.76-1.23A9.9 9.9 0 1012.04 2zm0 1.8a8.1 8.1 0 016.9 12.34l-.2.32.72 2.63-2.7-.7-.3.18A8.1 8.1 0 1112.04 3.8zm-3.36 3.9c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.47 1.07 2.89 1.22 3.09.15.2 2.07 3.3 5.1 4.5 2.52.99 3.03.79 3.58.74.55-.05 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35-.3-.15-1.77-.87-2.05-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.76-1.66-2.06-.18-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.64-.94-2.24-.24-.52-.5-.53-.7-.54h-.41z" />
//     </svg>
//   );
// }

const socials = [
  { label: "Instagram", href: "https://instagram.com", icon: InstagramIcon },
  { label: "Facebook", href: "https://facebook.com", icon: FacebookIcon },
  // { label: "WhatsApp", href: "https://wa.me/5511999990000", icon: WhatsAppIcon },
];

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-barbearia-800/60 bg-barbearia-950">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <a
              href="#top"
              className="inline-flex items-center gap-2 font-display text-2xl font-bold tracking-wide text-barbearia-100"
            >
              <span className="text-barbearia-400">✦</span>
              Navalha de Ouro
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-barbearia-300">
              Tradição, técnica e cuidado em cada detalhe. O seu estilo merece
              uma barbearia de verdade.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {socials.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-barbearia-700 bg-barbearia-900/60 text-barbearia-200 transition-colors hover:border-barbearia-400 hover:text-barbearia-400"
                  >
                    <Icon />
                  </a>
                );
              })}
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-barbearia-200">
              Navegação
            </p>
            <ul className="mt-5 space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-barbearia-300 transition-colors hover:text-barbearia-400"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-barbearia-200">
              Contato
            </p>
            <ul className="mt-5 space-y-4 text-sm text-barbearia-300">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="mt-0.5 shrink-0 text-barbearia-400" />
                <span>
                  Rua das Tesouras, 123 — Loja 4
                  <br />
                  Vila Mariana, São Paulo – SP
                </span>
              </li>
              <li>
                <a
                  href="tel:+5511999990000"
                  className="flex items-center gap-3 transition-colors hover:text-barbearia-400"
                >
                  <Phone size={18} className="shrink-0 text-barbearia-400" />
                  (11) 99999-0000
                </a>
              </li>
              <li>
                <a
                  href="mailto:contato@navalhadeouro.com.br"
                  className="flex items-center gap-3 transition-colors hover:text-barbearia-400"
                >
                  <Mail size={18} className="shrink-0 text-barbearia-400" />
                  contato@navalhadeouro.com.br
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-barbearia-200">
              Horários
            </p>
            <ul className="mt-5 space-y-3 text-sm text-barbearia-300">
              <li className="flex items-start gap-3">
                <Clock size={18} className="mt-0.5 shrink-0 text-barbearia-400" />
                <div className="w-full">
                  <p className="flex items-center justify-between gap-4">
                    <span>Segunda a sexta</span>
                    <span className="font-medium text-barbearia-100">09h – 20h</span>
                  </p>
                  <p className="mt-2 flex items-center justify-between gap-4">
                    <span>Sábado</span>
                    <span className="font-medium text-barbearia-100">08h – 18h</span>
                  </p>
                  <p className="mt-2 flex items-center justify-between gap-4">
                    <span>Domingo</span>
                    <span className="font-medium text-barbearia-400">Fechado</span>
                  </p>
                </div>
              </li>
            </ul>
            <a
              href="https://wa.me/5511999990000"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex rounded-full bg-barbearia-500 px-5 py-2.5 text-sm font-semibold text-barbearia-950 transition-colors hover:bg-barbearia-400"
            >
              Agendar horário
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-barbearia-800/60">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 py-5 text-xs text-barbearia-400 sm:flex-row">
          <p>© 2026 Barbearia Navalha de Ouro. Todos os direitos reservados.</p>
          <p className="text-barbearia-500">Feito com cuidado para quem valoriza estilo.</p>
        </div>
      </div>
    </footer>
  );
}

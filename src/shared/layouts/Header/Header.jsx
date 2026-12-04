import { useEffect, useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Search, Menu, X } from 'lucide-react';
import Logo from '@/shared/components/Logo/Logo';
import Button from '@/shared/components/Button/Button';
import whatsappGlyph from '@/shared/assets/whatsapp-glyph.png';
import { NAV_LINKS } from '@/shared/data/site';
import { getWhatsAppLink } from '@/shared/utils/whatsapp';
import './Header.css';

/**
 * Cabeçalho do site.
 * @param {'default'|'account'} variant
 *  - default: botão vermelho CONTATO à direita.
 *  - account: ícones de busca e WhatsApp (login/área privada).
 *
 * Responsivo: abaixo de 900px o menu vira "hambúrguer". Ele fecha ao trocar
 * de página, ao apertar Esc e ao clicar em um link.
 */
export default function Header({ variant = 'default' }) {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  // Fecha o menu quando a rota muda
  useEffect(() => { setOpen(false); }, [pathname]);

  // Esc fecha o menu (acessibilidade)
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => { if (event.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="header">
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <div className="header__inner container">
        <Logo />

        <nav id="menu-principal" className={`header__nav ${open ? 'is-open' : ''}`} aria-label="Navegação principal">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) => `header__link ${isActive ? 'is-active' : ''}`}
            >
              {link.label}
            </NavLink>
          ))}
          {/* Em telas muito pequenas o botão CONTATO vai para dentro do menu */}
          {variant === 'default' && <Link to="/contato" className="header__link header__link--contact">Contato</Link>}
        </nav>

        <div className="header__actions">
          {variant === 'default' ? (
            <Button to="/contato" className="header__cta">Contato</Button>
          ) : (
            <>
              {/* Busca ainda não existe: leva à página 501 (não implementada) */}
              <Link to="/busca" className="header__icon" aria-label="Buscar"><Search size={26} /></Link>
              <a className="header__icon" href={getWhatsAppLink('Olá! Vim pelo site.')} target="_blank" rel="noopener noreferrer" aria-label="Falar no WhatsApp">
                <img src={whatsappGlyph} alt="" width="26" height="26" />
              </a>
            </>
          )}
          <button
            type="button" className="header__burger" onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Fechar menu' : 'Abrir menu'} aria-expanded={open} aria-controls="menu-principal"
          >
            {open ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>
    </header>
  );
}

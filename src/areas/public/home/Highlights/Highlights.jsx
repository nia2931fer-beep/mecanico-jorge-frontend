import FeatureHighlight from './FeatureHighlight';
import iconServicos from './icons/icon-servicos.png';
import iconPecas from './icons/icon-pecas.png';
import iconAgilidade from './icons/icon-agilidade.png';
import iconPreco from './icons/icon-preco.png';
import './Highlights.css';

// Diferenciais da oficina (ícones originais do PDF)
const HIGHLIGHTS = [
  { icon: iconServicos, label: 'Serviços Especializados' },
  { icon: iconPecas, label: 'Peças de qualidade' },
  { icon: iconAgilidade, label: 'Agilidade no atendimento' },
  { icon: iconPreco, label: 'Melhor preço da cidade' },
];

/**
 * Faixa com os 4 diferenciais abaixo dos botões da home.
 * Cada item é um FeatureHighlight (mesma pasta).
 */
export default function Highlights() {
  return (
    <ul className="highlights">
      {HIGHLIGHTS.map((item) => <FeatureHighlight key={item.label} {...item} />)}
    </ul>
  );
}

import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';

// ======================================================
// CONFIGURAÇÃO: Coloque o link do seu restaurante aqui
// ======================================================
const LINK_IFOOD = "https://www.ifood.com.br/delivery/vila-velha-es/selva-pizzaria-praia-da-costa/a8ba6e5e-9fec-4c67-89f6-97b18fd6674f?utm_medium=share";

const App = () => {
  const [btnText, setBtnText] = useState("PEDIR AGORA NO IFOOD");
  const [isRedirecting, setIsRedirecting] = useState(false);

  const handleTrackAndRedirect = (event: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => {
    event.preventDefault();

    // Feedback visual
    setBtnText("INDO PARA O IFOOD...");
    setIsRedirecting(true);

    // Dispara o Pixel do Facebook
    // Usamos 'any' no window para evitar erro de TypeScript com o fbq
    if ((window as any).fbq) {
        (window as any).fbq('track', 'InitiateCheckout');
        console.log('Pixel Disparado: InitiateCheckout');
    } else {
        console.log('Pixel não inicializado (provavelmente sem ID ou blocklist).');
    }

    // Aguarda 300ms e redireciona
    setTimeout(() => {
        window.location.href = LINK_IFOOD;
    }, 300);
  };

  return (
    <div className="container">
        {/* LOGO DA SELVA PIZZA + IFOOD */}
        <div className="logo-area">
            <img src="https://static.wixstatic.com/media/1f17f3_3930e4dea898411e95810ab096731d82~mv2.png" alt="Logo Selva Pizza" />
            <img src="https://static.wixstatic.com/media/1f17f3_9e46ec13b4e44334ac85029af53a5385~mv2.png" alt="Logo iFood" />
        </div>

        {/* COPYWRITING PERSUASIVO */}
        <div className="text-content">
            <h1>A melhor experiência gastronômica de Vila Velha.</h1>
            <p className="sub-headline">Massa artesanal, ingredientes frescos e rapidez do forno até sua casa.</p>
        </div>

        {/* BOTÃO DE AÇÃO (CTA) */}
        <a 
            href={LINK_IFOOD} 
            className="cta-button" 
            onClick={handleTrackAndRedirect}
            style={isRedirecting ? { animation: 'none', opacity: 0.8 } : {}}
        >
            {btnText}
        </a>

        {/* RODAPÉ */}
        <footer>
            <p>&copy; {new Date().getFullYear()} Selva Pizza e Cozinha.</p>
            <p>Todos os direitos reservados.</p>
        </footer>
    </div>
  );
};

const root = createRoot(document.getElementById('root')!);
root.render(<App />);
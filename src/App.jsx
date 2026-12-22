import { useState } from 'react';

const benefits = [
  { icon: '✦', title: 'Ganhe pontos', text: 'Participe de atividades e acumule pontos na sua conta.' },
  { icon: '◇', title: 'Descubra vantagens', text: 'Encontre ofertas e benefícios de parceiros.' },
  { icon: '↗', title: 'Troque por recompensas', text: 'Use seus pontos para resgatar benefícios disponíveis.' },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showAccess, setShowAccess] = useState(false);

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#" aria-label="LLizym início">
          <span className="brand-mark">L</span>
          <span>LLizym<span className="brand-dot">.</span></span>
        </a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Abrir menu">☰</button>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          <a href="#como-funciona" onClick={() => setMenuOpen(false)}>Como funciona</a>
          <a href="#vantagens" onClick={() => setMenuOpen(false)}>Vantagens</a>
          <button className="nav-login" onClick={() => setShowAccess(true)}>Entrar</button>
          <button className="button button-small" onClick={() => setShowAccess(true)}>Criar conta <span>↗</span></button>
        </nav>
      </header>

      <main>
        <section className="hero">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-dot" /> UM NOVO JEITO DE TER VANTAGENS</div>
            <h1>Suas escolhas<br />valem <span>mais.</span></h1>
            <p className="hero-text">Descubra oportunidades, participe de experiências e transforme suas atividades em novas possibilidades.</p>
            <div className="hero-actions">
              <button className="button" onClick={() => setShowAccess(true)}>Quero fazer parte <span>↗</span></button>
              <a className="text-link" href="#como-funciona">Conheça a LLizym <span>↓</span></a>
            </div>
            <div className="hero-note"><span className="note-icon">✧</span> Mais vantagens. Mais possibilidades.</div>
          </div>
          <div className="hero-art" aria-label="Ilustração abstrata da plataforma LLizym">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="glow" />
            <div className="floating-card card-points">
              <span className="mini-label">SUA JORNADA</span>
              <strong>+<span> pontos</span></strong>
              <small>Cada atividade abre uma possibilidade.</small>
            </div>
            <div className="center-emblem"><span>L</span><i>✦</i></div>
            <div className="floating-card card-reward"><span className="reward-icon">◇</span><div><b>Novas vantagens</b><small>Descubra o que vem a seguir</small></div></div>
            <span className="spark spark-a">✦</span><span className="spark spark-b">✧</span><span className="spark spark-c">✦</span>
          </div>
        </section>

        <section className="trust-strip">
          <span>UM UNIVERSO DE POSSIBILIDADES</span>
          <div><i /> Simples de participar</div><div><i /> Vantagens em um só lugar</div><div><i /> Feito para você</div>
        </section>

        <section className="section how-section" id="como-funciona">
          <div className="section-heading">
            <div className="eyebrow">COMECE DE UM JEITO SIMPLES</div>
            <h2>Mais possibilidades<br />em poucos passos.</h2>
            <p>A LLizym conecta suas atividades a experiências e benefícios que fazem sentido no seu dia a dia.</p>
          </div>
          <div className="steps">
            {benefits.map((item, index) => (
              <article className="step-card" key={item.title}>
                <div className="step-top"><span className="step-icon">{item.icon}</span><span className="step-number">0{index + 1}</span></div>
                <h3>{item.title}</h3><p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="join-banner" id="vantagens">
          <div><div className="eyebrow">SUA PRÓXIMA POSSIBILIDADE COMEÇA AQUI</div><h2>Faça parte da<br />LLizym.</h2></div>
          <button className="button button-light" onClick={() => setShowAccess(true)}>Começar agora <span>↗</span></button>
          <div className="banner-orb" />
        </section>
      </main>

      <footer><a className="brand footer-brand" href="#"><span className="brand-mark">L</span><span>LLizym<span className="brand-dot">.</span></span></a><span>Mais vantagens. Mais possibilidades.</span><span>© {new Date().getFullYear()} LLizym</span></footer>

      {showAccess && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setShowAccess(false); }}>
          <section className="access-modal" role="dialog" aria-modal="true" aria-labelledby="access-title">
            <button className="modal-close" onClick={() => setShowAccess(false)} aria-label="Fechar">×</button>
            <div className="brand modal-brand"><span className="brand-mark">L</span><span>LLizym<span className="brand-dot">.</span></span></div>
            <div className="eyebrow">ESTAMOS PREPARANDO TUDO</div>
            <h2 id="access-title">Sua jornada começa em breve.</h2>
            <p>Estamos construindo o cadastro e a carteira de pontos da LLizym. Em breve você poderá criar sua conta por aqui.</p>
            <button className="button modal-button" onClick={() => setShowAccess(false)}>Entendi</button>
          </section>
        </div>
      )}
    </div>
  );
}

export default App;
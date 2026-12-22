import { useEffect, useState } from 'react';
import { supabase } from './lib/supabase.js';

const benefits = [
  { icon: '✦', title: 'Ganhe pontos', text: 'Participe de atividades e acumule pontos na sua conta.' },
  { icon: '◇', title: 'Descubra vantagens', text: 'Encontre ofertas e benefícios de parceiros.' },
  { icon: '↗', title: 'Troque por recompensas', text: 'Use seus pontos para resgatar benefícios disponíveis.' },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [mode, setMode] = useState(null);
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [balance, setBalance] = useState(null);

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
      setMessage('');
    });
    return () => listener.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    let active = true;
    async function loadWallet() {
      if (!session?.user?.id || !supabase) { setBalance(null); return; }
      const { data, error } = await supabase.from('wallets').select('balance').eq('user_id', session.user.id).single();
      if (active) setBalance(error ? null : data?.balance ?? 0);
    }
    loadWallet();
    return () => { active = false; };
  }, [session]);

  async function submitAccess(event) {
    event.preventDefault();
    setLoading(true);
    setMessage('');
    try {
      if (!supabase) throw new Error('A conexão com o Supabase ainda não foi configurada.');
      if (mode === 'signup') {
        const { data, error } = await supabase.auth.signUp({
          email, password, options: { data: { full_name: fullName } },
        });
        if (error) throw error;
        setMessage(data.session ? 'Cadastro realizado! Sua carteira já está sendo preparada.' : 'Cadastro iniciado! Confira seu e-mail para confirmar a conta.');
      } else if (mode === 'login') {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        setMode(null);
      } else if (mode === 'reset') {
        const { error } = await supabase.auth.resetPasswordForEmail(email);
        if (error) throw error;
        setMessage('Se o e-mail estiver cadastrado, você receberá um link para redefinir a senha.');
      }
    } catch (error) {
      setMessage(error.message || 'Não foi possível concluir. Tente novamente.');
    } finally {
      setLoading(false);
    }
  }

  async function logout() {
    if (!supabase) return;
    const { error } = await supabase.auth.signOut();
    if (error) setMessage(error.message);
    else { setMode(null); setMessage('Você saiu da sua conta.'); }
  }

  function openAccess(nextMode) {
    setMessage('');
    setEmail('');
    setPassword('');
    setFullName('');
    setMode(nextMode);
    setMenuOpen(false);
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#" aria-label="LLizym início"><span className="brand-mark">L</span><span>LLizym<span className="brand-dot">.</span></span></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Abrir menu">☰</button>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          <a href="#como-funciona" onClick={() => setMenuOpen(false)}>Como funciona</a>
          <a href="#vantagens" onClick={() => setMenuOpen(false)}>Vantagens</a>
          {session ? <button className="nav-login" onClick={logout}>Sair</button> : <><button className="nav-login" onClick={() => openAccess('login')}>Entrar</button><button className="button button-small" onClick={() => openAccess('signup')}>Criar conta <span>↗</span></button></>}
        </nav>
      </header>

      {session && (
        <section className="member-strip">
          <div><span className="eyebrow">ÁREA DO PARTICIPANTE</span><h2>Olá, {session.user.user_metadata?.full_name || session.user.email}!</h2><p>Sua conta LLizym está conectada.</p></div>
          <div className="wallet-preview"><small>SALDO DA CARTEIRA</small><strong>{balance === null ? '—' : Number(balance).toLocaleString('pt-BR')} <span>pontos</span></strong></div>
        </section>
      )}

      <main>
        <section className="hero">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-dot" /> UM NOVO JEITO DE TER VANTAGENS</div>
            <h1>Suas escolhas<br />valem <span>mais.</span></h1>
            <p className="hero-text">Descubra oportunidades, participe de experiências e transforme suas atividades em novas possibilidades.</p>
            <div className="hero-actions">
              {session ? <button className="button" onClick={() => document.getElementById('como-funciona')?.scrollIntoView({ behavior: 'smooth' })}>Explorar vantagens <span>↗</span></button> : <button className="button" onClick={() => openAccess('signup')}>Quero fazer parte <span>↗</span></button>}
              <a className="text-link" href="#como-funciona">Conheça a LLizym <span>↓</span></a>
            </div>
            <div className="hero-note"><span className="note-icon">✧</span> Mais vantagens. Mais possibilidades.</div>
          </div>
          <div className="hero-art" aria-label="Ilustração abstrata da plataforma LLizym">
            <div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="glow" />
            <div className="floating-card card-points"><span className="mini-label">SUA JORNADA</span><strong>+<span> pontos</span></strong><small>Cada atividade abre uma possibilidade.</small></div>
            <div className="center-emblem"><span>L</span><i>✦</i></div>
            <div className="floating-card card-reward"><span className="reward-icon">◇</span><div><b>Novas vantagens</b><small>Descubra o que vem a seguir</small></div></div>
            <span className="spark spark-a">✦</span><span className="spark spark-b">✧</span><span className="spark spark-c">✦</span>
          </div>
        </section>
        <section className="trust-strip"><span>UM UNIVERSO DE POSSIBILIDADES</span><div><i /> Simples de participar</div><div><i /> Vantagens em um só lugar</div><div><i /> Feito para você</div></section>
        <section className="section how-section" id="como-funciona">
          <div className="section-heading"><div className="eyebrow">COMECE DE UM JEITO SIMPLES</div><h2>Mais possibilidades<br />em poucos passos.</h2><p>A LLizym conecta suas atividades a experiências e benefícios que fazem sentido no seu dia a dia.</p></div>
          <div className="steps">{benefits.map((item, index) => <article className="step-card" key={item.title}><div className="step-top"><span className="step-icon">{item.icon}</span><span className="step-number">0{index + 1}</span></div><h3>{item.title}</h3><p>{item.text}</p></article>)}</div>
        </section>
        <section className="join-banner" id="vantagens"><div><div className="eyebrow">SUA PRÓXIMA POSSIBILIDADE COMEÇA AQUI</div><h2>Faça parte da<br />LLizym.</h2></div><button className="button button-light" onClick={() => openAccess(session ? 'login' : 'signup')}>{session ? 'Acessar minha conta' : 'Começar agora'} <span>↗</span></button><div className="banner-orb" /></section>
      </main>
      <footer><a className="brand footer-brand" href="#"><span className="brand-mark">L</span><span>LLizym<span className="brand-dot">.</span></span></a><span>Mais vantagens. Mais possibilidades.</span><span>© {new Date().getFullYear()} LLizym</span></footer>

      {mode && !session && <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setMode(null); }}>
        <section className="access-modal" role="dialog" aria-modal="true" aria-labelledby="access-title">
          <button className="modal-close" onClick={() => setMode(null)} aria-label="Fechar">×</button>
          <div className="brand modal-brand"><span className="brand-mark">L</span><span>LLizym<span className="brand-dot">.</span></span></div>
          <div className="eyebrow">{mode === 'signup' ? 'JUNTE-SE À LLIZYM' : mode === 'reset' ? 'RECUPERAÇÃO DE ACESSO' : 'BEM-VINDO DE VOLTA'}</div>
          <h2 id="access-title">{mode === 'signup' ? 'Crie sua conta.' : mode === 'reset' ? 'Recupere sua senha.' : 'Entre na sua conta.'}</h2>
          <p>{mode === 'signup' ? 'Cadastre-se para começar sua jornada de vantagens.' : mode === 'reset' ? 'Informe seu e-mail e enviaremos as instruções, se houver uma conta associada.' : 'Acesse sua carteira e acompanhe suas possibilidades.'}</p>
          <form className="access-form" onSubmit={submitAccess}>
            {mode === 'signup' && <label>Nome completo<input autoComplete="name" value={fullName} onChange={(e) => setFullName(e.target.value)} required /></label>}
            <label>E-mail<input type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></label>
            {mode !== 'reset' && <label>Senha<input type="password" autoComplete={mode === 'signup' ? 'new-password' : 'current-password'} minLength="6" value={password} onChange={(e) => setPassword(e.target.value)} required /></label>}
            {message && <p className="form-message" role="status">{message}</p>}
            <button className="button modal-button" type="submit" disabled={loading}>{loading ? 'Aguarde...' : mode === 'signup' ? 'Criar minha conta' : mode === 'reset' ? 'Enviar instruções' : 'Entrar'}</button>
          </form>
          <div className="access-switch">{mode === 'signup' ? <>Já tem conta? <button onClick={() => openAccess('login')}>Entrar</button></> : mode === 'reset' ? <button onClick={() => openAccess('login')}>Voltar para entrar</button> : <><button onClick={() => openAccess('reset')}>Esqueci minha senha</button><span> · </span><button onClick={() => openAccess('signup')}>Criar conta</button></>}</div>
        </section>
      </div>}
    </div>
  );
}

export default App;
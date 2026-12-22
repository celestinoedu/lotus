/* Fluxograma do case de agentes: desenha as ligações entre os nós (data-to) e percorre as etapas,
   acendendo os nós e as ligações de cada uma. Os botões da história à esquerda escolhem a etapa. */
(() => {
  const flow = document.querySelector('.flow');
  if (!flow) return;
  const svgNS = 'http://www.w3.org/2000/svg';
  const lines = flow.querySelector('.flow-lines');
  const nodes = Object.fromEntries([...flow.querySelectorAll('[data-node]')].map(n => [n.dataset.node, n]));
  const steps = [...document.querySelectorAll('.case-steps button')];
  const log = flow.querySelector('.flow-log');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // etapa → nós acesos, ligações acesas (origem>destino) e mensagens do registro
  const STAGES = [
    { nodes: ['email', 'orders', 'routine'], edges: ['email>bot', 'orders>bot', 'routine>bot'],
      log: [['Entrada', 'Novo pedido no marketplace, e-mail de fornecedor e a rotina da manhã chegam ao mesmo tempo']] },
    { nodes: ['bot', 'cos'], edges: ['bot>cos'],
      log: [['Agente CoS', 'Entende cada demanda, define prioridades e distribui para os especialistas']] },
    { nodes: ['fin', 'cre', 'mkt', 'more'], edges: ['cos>fin', 'cos>cre', 'cos>mkt', 'cos>more'],
      log: [['Agente Financeiro', 'Cuida das rotinas financeiras do dia no Bling'], ['Agente de Criativos', 'Cria as artes e os textos dos anúncios'], ['Agente de Marketplaces', 'Gerencia as contas e os anúncios nos marketplaces']] },
    { nodes: ['bling', 'mail', 'market', 'cos'], edges: ['fin>bling', 'fin>mail', 'cre>market', 'mkt>market', 'mkt>bling', 'more>mail'],
      log: [['Ferramentas', 'Bling, e-mail e marketplaces atualizados'], ['Agente CoS', 'Consolida o que foi feito e envia o resumo do dia ao time']] },
  ];

  const edges = {};
  const draw = () => {
    const box = flow.getBoundingClientRect();
    lines.setAttribute('viewBox', `0 0 ${box.width} ${box.height}`);
    Object.values(nodes).forEach(from => (from.dataset.to || '').split(' ').filter(Boolean).forEach(toId => {
      const to = nodes[toId]; if (!to) return;
      const key = `${from.dataset.node}>${toId}`;
      const a = from.getBoundingClientRect(), b = to.getBoundingClientRect();
      const x1 = a.left - box.left + a.width / 2, y1 = a.bottom - box.top;
      const x2 = b.left - box.left + b.width / 2, y2 = b.top - box.top;
      const my = (y1 + y2) / 2;
      const d = `M${x1.toFixed(1)} ${y1.toFixed(1)} C${x1.toFixed(1)} ${my.toFixed(1)} ${x2.toFixed(1)} ${my.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
      if (!edges[key]) {
        const path = document.createElementNS(svgNS, 'path');
        path.id = `edge-${key.replace('>', '-')}`;
        const dot = document.createElementNS(svgNS, 'circle');
        dot.setAttribute('r', '3.2');
        const motion = document.createElementNS(svgNS, 'animateMotion');
        motion.setAttribute('dur', '1.4s'); motion.setAttribute('repeatCount', 'indefinite');
        const mpath = document.createElementNS(svgNS, 'mpath');
        mpath.setAttribute('href', `#${path.id}`);
        motion.append(mpath); dot.append(motion);
        lines.append(path, dot);
        edges[key] = { path, dot };
      }
      edges[key].path.setAttribute('d', d);
    }));
  };

  let current = -1, logTimer = null;
  const show = i => {
    current = i;
    const st = STAGES[i];
    Object.entries(nodes).forEach(([id, n]) => n.classList.toggle('on', st.nodes.includes(id)));
    Object.entries(edges).forEach(([k, e]) => { const on = st.edges.includes(k); e.path.classList.toggle('on', on); e.dot.classList.toggle('on', on); });
    steps.forEach((b, j) => b.setAttribute('aria-current', j === i ? 'step' : 'false'));
    clearInterval(logTimer);
    let m = 0;
    const write = () => { const [who, what] = st.log[m % st.log.length]; log.innerHTML = `<span><em>${who}</em>${what}</span>`; m++; };
    write();
    if (st.log.length > 1) logTimer = setInterval(write, 1500);
  };

  let timer = null, visible = false, pausedUntil = 0;
  const DUR = 4600;
  const tick = () => { if (Date.now() >= pausedUntil) show((current + 1) % STAGES.length); };
  const play = () => { clearInterval(timer); if (visible && !reduced) timer = setInterval(tick, DUR); };
  steps.forEach((b, i) => b.addEventListener('click', () => { pausedUntil = Date.now() + DUR * 2; show(i); play(); }));

  new ResizeObserver(() => draw()).observe(flow);
  draw();
  show(0);
  if (reduced) {
    Object.values(nodes).forEach(n => n.classList.add('on'));
  }
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; play(); }, { threshold: .25 }).observe(flow);
  // a fonte pode mudar o tamanho dos nós depois do carregamento
  document.fonts?.ready.then(draw);
  // e a animação de entrada (escala) altera as medidas enquanto acontece
  flow.addEventListener('transitionend', e => { if (e.target === flow) draw(); });
})();

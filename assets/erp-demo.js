/* Demonstração animada dos ERPs Lotus: telas desenhadas em código (dados fictícios), com um roteiro
   que se repete enquanto a vitrine está visível: nova ordem entra, cartão avança no quadro,
   notificação aparece. Cada vitrine declara o app em data-erp="nexlab|nexwash|nexgarage". */
(() => {
  const ICON = {
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13"/><circle cx="3.5" cy="6" r="1"/><circle cx="3.5" cy="12" r="1"/><circle cx="3.5" cy="18" r="1"/>',
    board: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18M15 3v18"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14.8c2 .7 3.2 2.5 3.6 5.2"/>',
    box: '<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>',
    wallet: '<rect x="3" y="6" width="18" height="14" rx="2.5"/><path d="M3 10h18M16 15h2"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    car: '<path d="M5 16V11l2-5h10l2 5v5"/><path d="M3 16h18v3H3z"/><circle cx="7.5" cy="13" r=".8"/><circle cx="16.5" cy="13" r=".8"/>',
    plus: '<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>',
    file: '<path d="M14 3H6v18h12V7z"/><path d="M14 3v4h4M9 12h6M9 16h4"/>',
    tool: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/>',
  };
  const svg = p => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICON[p]}</svg>`;

  const APPS = {
    nexlab: {
      name: 'NexLab', side: '#0a403f', pri: '#0e7c79', acc: '#ee9524', tenant: 'Laboratório Demonstração',
      nav: [['grid', 'Painel'], ['board', 'Ordens de Serviço'], ['users', 'Clientes'], ['list', 'Produção'], ['box', 'Estoque'], ['wallet', 'Financeiro'], ['chart', 'Relatórios']],
      boardNav: 1, newLabel: '+ Nova OS', boardTitle: 'Ordens de Serviço', listTitle: 'Últimas ordens',
      kpis: [['OS em aberto', 38, '', '+4 esta semana'], ['Em produção', 21, '', '7 com prova marcada'], ['Entregas hoje', 9, '', '3 já saíram'], ['A receber', 18420, 'R$', 'vencendo em 7 dias']],
      bumpKpi: 0, chartTitle: 'OS concluídas por semana', bars: [42, 55, 48, 63, 58, 71, 80], barLabels: ['S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'S7'],
      rows: [['1284', 'Coroa em zircônia', 'Dr. Rodrigo Peixoto · dente 26', 'Em produção', 2], ['1283', 'Protocolo superior', 'Clínica Odonto Excelência', 'Prova', 3], ['1281', 'Faceta e-max', 'Dra. Ana Lima · 4 elementos', 'Pronto', 4], ['1279', 'Prótese total', 'Clínica Sorrir', 'Recebido', 1]],
      newRow: ['1285', 'Ponte fixa 3 elementos', 'Clínica Sorrir · entrada agora', 'Recebido', 1],
      cols: [['Recebido', '#f5a93f'], ['Em produção', '#0e7c79'], ['Prova', '#2d6cdf'], ['Pronto', '#1e9e6b']],
      cards: [[0, '1285', 'Ponte fixa', 'Clínica Sorrir', 10], [0, '1279', 'Prótese total', 'Clínica Sorrir', 15], [1, '1284', 'Coroa em zircônia', 'Dr. Rodrigo Peixoto', 60], [1, '1280', 'Placa miorrelaxante', 'Dra. Ana Lima', 85], [2, '1283', 'Protocolo superior', 'Odonto Excelência', 70], [3, '1281', 'Faceta e-max', 'Dra. Ana Lima', 100]],
      move: '1280', t1: ['OS #1285 criada', 'Ponte fixa · Clínica Sorrir'], t2: ['OS #1280 pronta', 'Dra. Ana Lima avisada no WhatsApp'],
    },
    nexwash: {
      name: 'NexWash', side: '#082f49', pri: '#0369a1', acc: '#22d3ee', tenant: 'Lava Rápido Aurora',
      nav: [['grid', 'Visão geral'], ['board', 'Atendimentos'], ['plus', 'Novo atendimento'], ['users', 'Clientes'], ['car', 'Veículos'], ['list', 'Parceiros'], ['wallet', 'Financeiro']],
      boardNav: 1, newLabel: '+ Novo atendimento', boardTitle: 'Atendimentos', listTitle: 'Atendimentos recentes',
      kpis: [['Faturamento hoje', 2860, 'R$', '+18% vs. ontem'], ['Atendimentos hoje', 23, '', '5 na fila agora'], ['Ticket médio', 124, 'R$', 'últimos 30 dias'], ['Clientes para retornar', 12, '', 'sem visita há 30 dias']],
      bumpKpi: 1, chartTitle: 'Movimento da semana', bars: [18, 22, 19, 27, 31, 44, 38], barLabels: ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'],
      rows: [['184', 'Jeep Compass · <span class="plate">RTA4J21</span>', 'Lavagem detalhada · Mariana Alves', 'Lavando', 2], ['183', 'Onix Plus · <span class="plate">QWE2B44</span>', 'Lavagem simples + cera', 'Secagem', 3], ['182', 'HR-V · <span class="plate">FGH8C10</span>', 'Higienização interna', 'Pronto', 4], ['181', 'Hilux · <span class="plate">BRA2E19</span>', 'Lavagem completa', 'Na fila', 1]],
      newRow: ['185', 'Corolla · <span class="plate">PLM5D32</span>', 'Polimento · entrada agora', 'Na fila', 1],
      cols: [['Na fila', '#f5a93f'], ['Lavando', '#0369a1'], ['Secagem', '#22d3ee'], ['Pronto', '#1e9e6b']],
      cards: [[0, '185', 'Corolla · PLM5D32', 'Polimento', 5], [0, '181', 'Hilux · BRA2E19', 'Lavagem completa', 10], [1, '184', 'Jeep Compass · RTA4J21', 'Lavagem detalhada', 55], [1, '180', 'Kicks · JKL3F77', 'Lavagem + cera', 90], [2, '183', 'Onix Plus · QWE2B44', 'Simples + cera', 75], [3, '182', 'HR-V · FGH8C10', 'Higienização', 100]],
      move: '180', t1: ['Atendimento #185 aberto', 'Corolla · polimento'], t2: ['Pagamento recebido', 'Kicks · R$ 140,00 no Pix'],
    },
    nexgarage: {
      name: 'NexGarage', side: '#0d2230', pri: '#1f4f69', acc: '#f26a1b', tenant: 'Auto Center Demonstração',
      nav: [['grid', 'Painel'], ['plus', 'Atendimento'], ['file', 'Orçamentos'], ['board', 'Ordens de Serviço'], ['users', 'Clientes'], ['car', 'Veículos'], ['box', 'Peças e serviços']],
      boardNav: 3, newLabel: '+ Novo orçamento', boardTitle: 'Ordens de Serviço', listTitle: 'Últimos orçamentos e OS',
      kpis: [['OS abertas', 17, '', '6 aguardando peças'], ['Orçamentos pendentes', 6, '', '2 enviados hoje'], ['Veículos no pátio', 11, '', 'capacidade 14'], ['Orçamentos aprovados', 82, '%', 'últimos 30 dias']],
      bumpKpi: 1, chartTitle: 'Ordens concluídas por semana', bars: [21, 26, 24, 30, 28, 35, 39], barLabels: ['S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'S7'],
      rows: [['412', 'Gol 1.6 · <span class="plate">FKD3B21</span>', 'Troca de embreagem · Paulo Souza', 'Em execução', 2], ['411', 'Civic · <span class="plate">GHT7A02</span>', 'Revisão 60 mil km', 'Aprovado', 3], ['409', 'Strada · <span class="plate">MNB4C56</span>', 'Suspensão dianteira', 'Pronto', 4], ['219', 'Fox · <span class="plate">DVC1E83</span>', 'Orçamento · freios', 'Orçamento', 1]],
      newRow: ['220', 'Renegade · <span class="plate">RQS6F14</span>', 'Orçamento · correia dentada', 'Orçamento', 1],
      cols: [['Orçamento', '#f5a93f'], ['Aprovado', '#2d6cdf'], ['Em execução', '#1f4f69'], ['Pronto', '#1e9e6b']],
      cards: [[0, '220', 'Renegade · RQS6F14', 'Correia dentada', 0], [0, '219', 'Fox · DVC1E83', 'Freios', 0], [1, '411', 'Civic · GHT7A02', 'Revisão 60 mil km', 20], [2, '412', 'Gol 1.6 · FKD3B21', 'Embreagem', 60], [2, '410', 'Corolla · LKJ9B90', 'Troca de óleo e filtros', 90], [3, '409', 'Strada · MNB4C56', 'Suspensão', 100]],
      move: '410', t1: ['Orçamento #220 enviado', 'Renegade · aprovação pelo WhatsApp'], t2: ['OS #410 pronta', 'Peças baixadas do estoque'],
    },
  };

  const fmt = (n, unit) => unit === 'R$' ? `R$ ${Math.round(n).toLocaleString('pt-BR')}` : unit === '%' ? `${Math.round(n)}%` : `${Math.round(n)}`;
  const rowHTML = ([id, t, s, st, p], cls = '') => `<div class="mk-item ${cls}"><span class="id">${id}</span><span><b>${t}</b><small>${s}</small></span><span class="mk-pill p${p}">${st}</span></div>`;
  const kpiHTML = ([label, v, unit, note], i) => `<div class="mk-kpi" data-k="${i}"><small>${label}<i></i></small><b data-to="${v}" data-unit="${unit}">${fmt(0, unit)}</b><em>${note}</em></div>`;

  const buildDesktop = a => {
    const el = document.createElement('div');
    el.className = 'mk';
    el.setAttribute('aria-hidden', 'true');
    el.style.cssText = `--side:${a.side};--pri:${a.pri};--acc:${a.acc}`;
    const date = new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' });
    el.innerHTML = `
      <aside class="mk-side">
        <div class="mk-brand"><span class="mk-logo">N<i></i></span>${a.name}</div>
        <div class="mk-tenant"><small>Empresa</small>${a.tenant}</div>
        <div class="mk-navlabel">Operação</div>
        <span class="mk-navhi"></span>
        ${a.nav.map(([ic, label], i) => `<span class="mk-nav${i ? '' : ' on'}" data-i="${i}">${svg(ic)}${label}</span>`).join('')}
        <div class="mk-sidefoot"><b>Tudo em dia</b>Backup e sincronização automáticos</div>
      </aside>
      <div class="mk-main">
        <header class="mk-top"><div><small>${date}</small><h4 class="mk-title">${a.nav[0][1]}</h4></div><span class="mk-search">Buscar</span><button class="mk-new" type="button" tabindex="-1">${a.newLabel}</button><span class="mk-av">EC</span></header>
        <div class="mk-views">
          <section class="mk-view mk-dash on">
            <div class="mk-kpis">${a.kpis.map(kpiHTML).join('')}</div>
            <div class="mk-row2">
              <div class="mk-card"><h5>${a.chartTitle}<span>últimas 7</span></h5><div class="mk-chart">${a.bars.map((v, i) => `<div class="mk-bar"><i data-h="${v}"></i><span>${a.barLabels[i]}</span></div>`).join('')}</div></div>
              <div class="mk-card"><h5>${a.listTitle}<span>ver todos</span></h5><div class="mk-list">${a.rows.map(r => rowHTML(r)).join('')}</div></div>
            </div>
          </section>
          <section class="mk-view mk-board">
            ${a.cols.map(([t, dot], ci) => `<div class="mk-col" data-c="${ci}" style="--dot:${dot}"><h6><em>${t}</em><span>${a.cards.filter(c => c[0] === ci).length}</span></h6>
              ${a.cards.filter(c => c[0] === ci).map(([, id, t2, s, prog]) => `<div class="mk-k" data-id="${id}"><div class="top"><span>#${id}</span><span>${s.length > 18 ? '' : 'hoje'}</span></div><b>${t2}</b><small>${s}</small><div class="bar"><i style="width:${prog}%"></i></div></div>`).join('')}</div>`).join('')}
          </section>
        </div>
      </div>
      <div class="mk-toasts"></div>
`;
    return el;
  };

  const buildPhone = a => {
    const el = document.createElement('div');
    el.className = 'mp';
    el.setAttribute('aria-hidden', 'true');
    el.style.cssText = `--side:${a.side};--pri:${a.pri};--acc:${a.acc}`;
    el.innerHTML = `
      <div class="mp-notif"><i>N</i><span><b></b><small></small></span></div>
      <div class="mp-head"><div class="row"><span class="mk-logo">N<i></i></span>${a.name}<span class="menu"></span></div><small>${a.tenant}</small><h5>Bom dia!</h5></div>
      <div class="mp-kpis">${a.kpis.slice(0, 4).map(kpiHTML).join('')}</div>
      <h6>${a.listTitle}</h6>
      <div class="mp-list">${a.rows.slice(0, 3).map(r => rowHTML(r)).join('')}</div>
      <nav class="mp-tab"><span></span><span></span><span></span><span></span></nav>`;
    return el;
  };

  const fit = (frame, el, w) => {
    const apply = () => { el.style.transform = `scale(${frame.clientWidth / w})`; };
    new ResizeObserver(apply).observe(frame);
    apply();
  };

  const countUp = (b, to, unit, dur = 1300) => {
    const from = parseFloat(b.dataset.now || 0), t0 = performance.now();
    b.dataset.now = to;
    const step = now => {
      const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 4);
      b.textContent = fmt(from + (to - from) * e, unit);
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.querySelectorAll('[data-erp]').forEach(card => {
    const a = APPS[card.dataset.erp];
    const lap = card.querySelector('.laptop .screen'), ph = card.querySelector('.phone .screen');
    if (!a || !lap || !ph) return;
    const D = buildDesktop(a), P = buildPhone(a);
    lap.append(D); ph.append(P);
    fit(lap, D, 1200); fit(ph, P, 390);

    const $ = s => D.querySelector(s);
    const scale = () => lap.clientWidth / 1200;
    const hi = $('.mk-navhi'), title = $('.mk-title');
    const navs = [...D.querySelectorAll('.mk-nav')];
    const dash = $('.mk-dash'), board = $('.mk-board');

    // posição de um elemento no sistema de coordenadas da tela simulada (antes da escala)
    const pos = (el, fx = .5, fy = .5) => {
      const r = el.getBoundingClientRect(), o = D.getBoundingClientRect(), s = scale();
      return [(r.left - o.left + r.width * fx) / s, (r.top - o.top + r.height * fy) / s];
    };
    // o elemento acionado pisca e afunda de leve antes da transição
    const moveCursor = () => sleep(450);
    const click = async el => {
      el.animate([{ transform: 'scale(1)', filter: 'brightness(1)' }, { transform: 'scale(.94)', filter: 'brightness(1.25)' }, { transform: 'scale(1)', filter: 'brightness(1)' }], { duration: 380, easing: 'cubic-bezier(.16,1,.3,1)' });
      await sleep(320);
    };
    const setNav = i => {
      navs.forEach((n, j) => n.classList.toggle('on', j === i));
      hi.style.transform = `translateY(${navs[i].offsetTop}px)`;
      title.textContent = a.nav[i][1];
    };
    const showView = v => {
      [dash, board].forEach(x => { x.classList.toggle('on', x === v); x.classList.toggle('out', x !== v && x.classList.contains('on')); });
      setTimeout(() => [dash, board].forEach(x => x !== v && x.classList.remove('out')), 700);
    };
    const toast = ([t, s], ms = 3200) => {
      const el = document.createElement('div'); el.className = 'mk-toast';
      el.innerHTML = `<i>✓</i><span><b>${t}</b><small>${s}</small></span>`;
      $('.mk-toasts').append(el);
      setTimeout(() => { el.classList.add('bye'); setTimeout(() => el.remove(), 500); }, ms);
      const n = P.querySelector('.mp-notif');
      n.querySelector('b').textContent = `${a.name} · ${t}`; n.querySelector('small').textContent = s;
      n.classList.add('on'); setTimeout(() => n.classList.remove('on'), ms - 400);
    };
    const kpisIn = () => {
      [D, P].forEach(root => root.querySelectorAll('.mk-kpi b').forEach(b => countUp(b, +b.dataset.to, b.dataset.unit)));
      D.querySelectorAll('.mk-bar i').forEach((i, n) => setTimeout(() => { i.style.height = `${i.dataset.h}%`; }, n * 70));
    };
    const reset = () => {
      setNav(0); showView(dash);
      D.querySelectorAll('.mk-item.new').forEach(r => r.remove());
      P.querySelectorAll('.mk-item.new').forEach(r => r.remove());
      [D, P].forEach(root => root.querySelectorAll('.mk-kpi b').forEach(b => {
        const to = a.kpis[b.parentElement.dataset.k][1];
        b.dataset.to = to;
        if (firstIn && +b.dataset.now !== to) countUp(b, to, b.dataset.unit, 500);
      }));
      // devolve o cartão que avançou para a coluna de origem
      const k = board.querySelector(`[data-id="${a.move}"]`), orig = a.cards.find(c => c[1] === a.move);
      if (k && orig) { board.querySelector(`[data-c="${orig[0]}"]`).append(k); k.querySelector('.bar i').style.width = `${orig[4]}%`; }
      updateCounts();
    };
    const updateCounts = () => board.querySelectorAll('.mk-col').forEach(c => { c.querySelector('h6 span').textContent = c.querySelectorAll('.mk-k').length; });

    const addRow = () => {
      D.querySelector('.mk-list').insertAdjacentHTML('afterbegin', rowHTML(a.newRow, 'new'));
      D.querySelector('.mk-list').lastElementChild.remove();
      P.querySelector('.mp-list').insertAdjacentHTML('afterbegin', rowHTML(a.newRow, 'new'));
      P.querySelector('.mp-list').lastElementChild.remove();
      [D, P].forEach(root => {
        const k = root.querySelector(`.mk-kpi[data-k="${a.bumpKpi}"]`); if (!k) return;
        const b = k.querySelector('b'); const to = +b.dataset.to + 1; b.dataset.to = to;
        countUp(b, to, b.dataset.unit, 700); k.classList.remove('bump'); void k.offsetWidth; k.classList.add('bump');
      });
    };
    // FLIP: o cartão "voa" da coluna de origem para Pronto
    const advanceCard = async () => {
      const k = board.querySelector(`[data-id="${a.move}"]`); if (!k) return;
      const s = scale(), before = k.getBoundingClientRect();
      board.querySelector('[data-c="3"] h6').after(k);
      const after = k.getBoundingClientRect();
      k.classList.add('lift');
      k.animate([{ transform: `translate(${(before.left - after.left) / s}px,${(before.top - after.top) / s}px) rotate(0deg)` }, { transform: `translate(${(before.left - after.left) / s * .5}px,${(before.top - after.top) / s * .5 - 30}px) rotate(3deg)`, offset: .5 }, { transform: 'none' }], { duration: 1100, easing: 'cubic-bezier(.65,0,.35,1)' });
      updateCounts();
      await sleep(1100);
      k.classList.remove('lift'); k.querySelector('.bar i').style.width = '100%';
      k.classList.add('done'); setTimeout(() => k.classList.remove('done'), 1700);
    };

    let running = false, visible = false, firstIn = false;
    const loop = async () => {
      if (running) return; running = true;
      while (visible) {
        reset();
        await sleep(1400); if (!visible) break;
        await moveCursor($('.mk-new')); await click($('.mk-new'));
        addRow(); toast(a.t1);
        await sleep(2600); if (!visible) break;
        await moveCursor(navs[a.boardNav], .35); await click(navs[a.boardNav]);
        setNav(a.boardNav); showView(board);
        await sleep(1300); if (!visible) break;
        await sleep(400);
        await advanceCard(); toast(a.t2);
        await sleep(2800); if (!visible) break;
        await moveCursor(navs[0], .35); await click(navs[0]);
        setNav(0); showView(dash);
        await sleep(2200);
      }
      running = false;
    };

    new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !firstIn) { firstIn = true; setTimeout(kpisIn, 250); }
      if (visible && !reduced) setTimeout(loop, 600);
    }, { threshold: .3 }).observe(card);
    if (reduced) requestAnimationFrame(() => { setNav(0); kpisIn(); });
    else requestAnimationFrame(() => setNav(0));
  });
})();

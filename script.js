/* =========================================================
   ✏️ PERSONALIZE AQUI
   ========================================================= */
const CONFIG = {
  senha: 'violet',
  // nomes que mostram a mensagem "seu nome nas cartas"
  nomesCartas: ['hylary', 'hilary', 'ayla', 'helery', 'hylary helery'],

  // Música de fundo via YouTube (ID do vídeo, título exibido na etiqueta e volume em %)
  youtubeVideoId: '6PVfroghwYg',
  youtubeTitulo: 'Claire George — Where Do You Go?',
  musicaVolume: 45,

  // Opcional: seu número no WhatsApp com DDI+DDD (ex.: '5511999999999').
  // Se deixar vazio '', abre o WhatsApp para ela escolher o contato com a mensagem pronta.
  whatsapp: '',
  opcoesEncontro: ['Jantar 🍝', 'Cinema 🍿', 'Sorvete 🍨', 'Você escolhe ✨'],

  // Data de nascimento dela (ano, mês-1, dia): 17/11/2005
  dataInicio: new Date(2005, 10, 17, 0, 0, 0),

  // Foto especial que fica sozinha na última fileira, em tamanho maior
  fotoDestaque: '20240601_153650',
  legendaDestaque: '01 de junho de 2024 — nosso maior presente 💙',

  // Opcional: legendas personalizadas por ID da foto (ex.: 'IMG_0044': 'nosso dia')
  legendasPersonalizadas: {},

  // Frases carinhosas usadas nas fotos que não têm data gravada no arquivo
  frasesSemData: [
    'esse sorriso 💙',
    'meu lugar favorito',
    'linda sem esforço ✨',
    'aquele olhar...',
    'guardada no peito 💙',
    'minha Violet ✨',
    'momento nosso 🤍',
    'inesquecível 💙',
  ],

  carta: [
    'Querida Violet,',
    '',
    'Às vezes eu fico pensando em como alguém consegue deixar o mundo mais bonito só por existir. Aí eu lembro de você, e tudo faz sentido.',
    'Seu jeito, sua risada, a forma como você enxerga as coisas... tudo em você tem um brilho que é só seu.',
    'Este site é pequeno perto do que eu sinto, mas cada detalhe dele foi pensado em você. Obrigado por cada momento, cada conversa e cada lembrança.',
    'Que a gente ainda encha muitos varais de fotos juntos.',
  ],

  lembrancas: [
    {
      data: 'o começo',
      titulo: 'A primeira conversa',
      texto: 'Eu não sabia ainda, mas ali começava uma das melhores partes da minha vida.',
      cor: '#fff9c9',
    },
    {
      data: 'um dia qualquer',
      titulo: 'Aquela risada',
      texto: 'Você riu de algo bobo e eu percebi que queria ouvir aquilo para sempre.',
      cor: '#d9e7ff',
    },
    {
      data: 'inesquecível',
      titulo: 'Nosso primeiro encontro',
      texto: 'Nervosismo, frio na barriga e a certeza de que valia a pena.',
      cor: '#ffe1ec',
    },
    {
      data: 'sempre',
      titulo: 'As mensagens de boa noite',
      texto: 'O melhor jeito de terminar qualquer dia é com você.',
      cor: '#e2f7ee',
    },
    {
      data: 'em breve',
      titulo: 'O próximo capítulo',
      texto: 'Esse espaço está guardado para a nossa próxima lembrança... 💙',
      cor: '#efe6ff',
    },
  ],

  motivos: [
    'Seu sorriso conserta qualquer dia ruim.',
    'Você é a pessoa mais linda que eu conheço — por dentro e por fora.',
    'O jeito que você fala das coisas que ama.',
    'Você me faz querer ser alguém melhor.',
    'Sua risada é minha música favorita.',
    'Você é calma e tempestade ao mesmo tempo, e eu amo as duas.',
    'Porque com você até o silêncio é bom.',
    'Você é a minha Violet. Só minha. 💙',
    'Seus olhos dizem coisas que nenhuma palavra consegue.',
    'Porque você existe — e isso já é muito.',
    'O seu abraço tem o poder de desligar todos os problemas do mundo.',
    'A forma como você ilumina qualquer lugar assim que chega.',
    'Cada detalhe seu que eu reparo mesmo quando você acha que não notei.',
    'Porque até os momentos simples viram lembrança boa do seu lado.',
    'Sua voz tem o dom de acalmar meu dia inteiro.',
    'O jeito único como você enxerga beleza nas pequenas coisas.',
    'Porque pensar em você sempre arranca um sorriso meu do nada.',
    'A sua presença faz qualquer lugar parecer casa.',
    'O brilho nos seus olhos quando alguma coisa te deixa feliz.',
    'Porque escolher você é a decisão mais fácil da minha vida. 💙',
  ],

  frasesNao: [
    'Tem certeza? 🥺',
    'Pensa direitinho...',
    'O botão está fugindo de você 👀',
    'Esse botão está quebrado, tenta o outro 💙',
    'Eu vou chorar...',
    'Última chance de mudar de ideia!',
  ],
};

/* =========================================================
   UTILITÁRIOS
   ========================================================= */
const $ = s => document.querySelector(s);
const normalizar = t =>
  t
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/\s+/g, ' ');

// Corações flutuando ao fundo
const simbolos = ['💙', '♡', '🤍', '✦', '♥'];
function criarCoracao() {
  const c = document.createElement('span');
  c.className = 'coracao-flutuante';
  c.textContent = simbolos[Math.floor(Math.random() * simbolos.length)];
  c.style.left = Math.random() * 100 + 'vw';
  c.style.fontSize = 14 + Math.random() * 22 + 'px';
  c.style.animationDuration = 9 + Math.random() * 9 + 's';
  $('#coracoes').appendChild(c);
  setTimeout(() => c.remove(), 19000);
}
setInterval(criarCoracao, 900);
for (let i = 0; i < 6; i++) setTimeout(criarCoracao, i * 300);

/* =========================================================
   MÚSICA DE FUNDO (YOUTUBE IFRAME API, VOLUME 45% + MUDO)
   ========================================================= */
let ytPlayer = null;
let ytPronto = false;
let ytErro = false;
let musicaAtivada = false;
let musicaMutada = false;

const btnMusica = $('#musica');
const musicaControleEl = $('#musicaControle');
const etiquetaMusicaEl = $('#etiquetaMusica');
let timerEtiquetaMusica = null;

function mostrarEtiquetaMusica(texto, duracaoMs = 4500) {
  if (!musicaControleEl || !etiquetaMusicaEl) return;
  etiquetaMusicaEl.textContent = texto;
  musicaControleEl.classList.add('mostrar-etiqueta');
  clearTimeout(timerEtiquetaMusica);
  timerEtiquetaMusica = setTimeout(() => {
    musicaControleEl.classList.remove('mostrar-etiqueta');
  }, duracaoMs);
}

function atualizarBotaoMusica() {
  if (!btnMusica) return;
  if (ytErro) {
    btnMusica.textContent = '🔇';
    btnMusica.classList.remove('tocando');
    btnMusica.classList.add('mudo');
    btnMusica.setAttribute('aria-pressed', 'true');
    btnMusica.setAttribute('aria-label', 'Música indisponível neste modo');
    btnMusica.title = 'Música indisponível offline ou neste navegador';
    if (etiquetaMusicaEl) etiquetaMusicaEl.textContent = '🔇 Música indisponível neste modo';
    return;
  }

  btnMusica.classList.toggle('mudo', musicaMutada);
  btnMusica.classList.toggle('tocando', musicaAtivada && !musicaMutada);
  btnMusica.textContent = musicaMutada ? '🔇' : '🔊';
  btnMusica.setAttribute('aria-pressed', String(musicaMutada));
  const rotulo = musicaMutada ? 'Ativar som da música' : 'Silenciar música';
  btnMusica.setAttribute('aria-label', rotulo);
  btnMusica.title = rotulo;
  if (etiquetaMusicaEl) {
    etiquetaMusicaEl.textContent = musicaMutada
      ? '🔇 Som silenciado'
      : `🎵 ${CONFIG.youtubeTitulo}`;
  }
}

function aplicarEstadoAudio() {
  if (!ytPlayer || !ytPronto || ytErro) return;
  ytPlayer.setVolume(CONFIG.musicaVolume);
  if (musicaMutada) {
    ytPlayer.mute();
  } else {
    ytPlayer.unMute();
  }
  if (musicaAtivada) {
    ytPlayer.playVideo();
  }
}

function iniciarMusica() {
  musicaAtivada = true;
  atualizarBotaoMusica();
  aplicarEstadoAudio();
}

function alternarMudo() {
  if (!musicaAtivada) musicaAtivada = true;
  const estado =
    ytPronto && ytPlayer && typeof ytPlayer.getPlayerState === 'function' ? ytPlayer.getPlayerState() : -1;

  if (!musicaMutada && ytPronto && !ytErro && estado !== 1 && estado !== 3) {
    ytPlayer.setVolume(CONFIG.musicaVolume);
    ytPlayer.unMute();
    ytPlayer.playVideo();
    atualizarBotaoMusica();
    return;
  }

  musicaMutada = !musicaMutada;
  atualizarBotaoMusica();
  mostrarEtiquetaMusica(musicaMutada ? '🔇 Som silenciado' : `🎵 ${CONFIG.youtubeTitulo}`, 3000);
  if (!ytPlayer || !ytPronto || ytErro) return;

  ytPlayer.setVolume(CONFIG.musicaVolume);
  if (musicaMutada) {
    ytPlayer.mute();
    return;
  }

  ytPlayer.unMute();
  if (estado !== 1 && estado !== 3) {
    ytPlayer.playVideo();
  }
}

function tentarRetomarNoGesto() {
  if (!musicaAtivada || musicaMutada || !ytPlayer || !ytPronto || ytErro) return;
  const estado = typeof ytPlayer.getPlayerState === 'function' ? ytPlayer.getPlayerState() : -1;
  if (estado !== 1 && estado !== 3) {
    ytPlayer.setVolume(CONFIG.musicaVolume);
    ytPlayer.unMute();
    ytPlayer.playVideo();
  }
}

function carregarApiYoutube() {
  if (!CONFIG.youtubeVideoId) return;
  if (window.YT && typeof window.YT.Player === 'function') {
    window.onYouTubeIframeAPIReady();
    return;
  }
  const tag = document.createElement('script');
  tag.src = 'https://www.youtube.com/iframe_api';
  tag.async = true;
  tag.onerror = () => {
    ytErro = true;
    atualizarBotaoMusica();
  };
  document.head.appendChild(tag);
}

window.onYouTubeIframeAPIReady = function () {
  if (ytPlayer || !CONFIG.youtubeVideoId) return;

  const playerVars = {
    autoplay: 0,
    controls: 0,
    disablekb: 1,
    fs: 0,
    iv_load_policy: 3,
    modestbranding: 1,
    playsinline: 1,
    loop: 1,
    playlist: CONFIG.youtubeVideoId,
    rel: 0,
    enablejsapi: 1,
  };

  if (window.location.protocol === 'http:' || window.location.protocol === 'https:') {
    playerVars.origin = window.location.origin;
  }

  ytPlayer = new window.YT.Player('ytPlayer', {
    width: '240',
    height: '135',
    videoId: CONFIG.youtubeVideoId,
    playerVars,
    events: {
      onReady: event => {
        ytPronto = true;
        event.target.setVolume(CONFIG.musicaVolume);
        if (musicaAtivada) {
          aplicarEstadoAudio();
        }
        atualizarBotaoMusica();
      },
      onStateChange: event => {
        if (!window.YT || !window.YT.PlayerState) return;
        if (event.data === window.YT.PlayerState.ENDED && musicaAtivada) {
          event.target.playVideo();
        }
        if (event.data === window.YT.PlayerState.PLAYING) {
          event.target.setVolume(CONFIG.musicaVolume);
          if (musicaMutada) event.target.mute();
          else event.target.unMute();
          atualizarBotaoMusica();
        }
      },
      onError: () => {
        ytErro = true;
        atualizarBotaoMusica();
      },
    },
  });
};

if (btnMusica) {
  btnMusica.addEventListener('click', alternarMudo);
}
carregarApiYoutube();
atualizarBotaoMusica();

/* =========================================================
   PORTAL DE ENTRADA
   ========================================================= */
function mostrarMensagemCartas(msg) {
  msg.replaceChildren(
    document.createTextNode('💌 Esse é o seu nome nas cartas...'),
    document.createElement('br'),
    document.createTextNode('mas aqui dentro você tem outro nome. Tenta de novo, flor.')
  );
}

$('#formNome').addEventListener('submit', e => {
  e.preventDefault();
  const nome = normalizar($('#campoNome').value);
  const msg = $('#msgPortal');
  msg.className = 'mensagem-portal';

  if (!nome) {
    msg.classList.add('erro');
    msg.textContent = 'Escreva seu nome primeiro 💙';
    sacudir();
    return;
  }

  if (nome === CONFIG.senha) {
    msg.classList.add('carta');
    msg.textContent = 'Bem-vinda, Violet... eu estava te esperando. 💙';
    iniciarMusica();
    setTimeout(entrar, 1400);
    return;
  }

  const ehNomeCartas =
    CONFIG.nomesCartas.includes(nome) || nome.split(' ').some(p => CONFIG.nomesCartas.includes(p));

  if (ehNomeCartas) {
    msg.classList.add('carta');
    mostrarMensagemCartas(msg);
    sacudir();
    return;
  }

  msg.classList.add('erro');
  msg.textContent = 'Hmm... esse lugar não foi feito para esse nome. 🔒';
  sacudir();
});

function sacudir() {
  const c = $('#cartaoPortal');
  c.classList.remove('tremer');
  void c.offsetWidth;
  c.classList.add('tremer');
}

function entrar() {
  $('#portal').classList.add('sumir');
  document.body.classList.remove('travado');
  $('#conteudo').classList.add('visivel');
  musicaControleEl?.classList.add('visivel');
  btnMusica?.classList.add('visivel');
  atualizarBotaoMusica();
  if (!musicaMutada && !ytErro) {
    mostrarEtiquetaMusica(`🎵 ${CONFIG.youtubeTitulo}`, 5000);
  }
  if (window.history && typeof window.history.replaceState === 'function') {
    window.history.replaceState({ pagina: 'inicio' }, '', '#inicio');
  }
  explosaoCoracoes(window.innerWidth / 2, window.innerHeight / 2, 24);
  iniciarRevelar();
}

/* =========================================================
   TROCA ANIMADA ENTRE PÁGINAS (INÍCIO <-> SURPRESA)
   ========================================================= */
let paginaAtual = 'inicio';
let transicionandoPagina = false;
const paginaInicioEl = $('#paginaInicio');
const paginaSurpresaEl = $('#paginaSurpresa');
const transicaoPaginaEl = $('#transicaoPagina');
const btnTopoEl = $('#btnTopo');

function prefereMovimentoReduzido() {
  return (
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

function irParaPagina(destino, { atualizarHistorico = true } = {}) {
  if (destino === paginaAtual || transicionandoPagina) return;
  const origemEl = paginaAtual === 'inicio' ? paginaInicioEl : paginaSurpresaEl;
  const destinoEl = destino === 'surpresa' ? paginaSurpresaEl : paginaInicioEl;
  if (!origemEl || !destinoEl) return;

  transicionandoPagina = true;
  $('#lightbox')?.classList.remove('aberto');
  if (destino !== 'surpresa') btnTopoEl?.classList.remove('visivel');

  const scrollAtual = window.scrollY || window.pageYOffset || 0;
  const centroY = scrollAtual + (window.innerHeight || 720) * 0.45;
  origemEl.style.transformOrigin = `50% ${Math.round(centroY)}px`;

  const reduzido = prefereMovimentoReduzido();
  const atrasoTroca = reduzido ? 25 : 410;
  const atrasoFim = reduzido ? 50 : 560;

  origemEl.classList.add('saindo');
  transicaoPaginaEl?.classList.add('ativa');

  setTimeout(() => {
    origemEl.hidden = true;
    origemEl.classList.remove('pagina-ativa', 'saindo');
    origemEl.style.transformOrigin = '';

    window.scrollTo({ top: 0, behavior: 'auto' });

    destinoEl.style.transformOrigin = '50% 45vh';
    destinoEl.hidden = false;
    destinoEl.classList.add('pagina-ativa', 'entrando');
    paginaAtual = destino;

    iniciarRevelar();

    if (destino === 'surpresa') {
      atualizarPillAtiva('galeria');
      explosaoCoracoes(window.innerWidth / 2, window.innerHeight / 3, 14);
    }

    if (atualizarHistorico && window.history && typeof window.history.pushState === 'function') {
      window.history.pushState({ pagina: destino }, '', `#${destino}`);
    }

    transicaoPaginaEl?.classList.remove('ativa');

    setTimeout(() => {
      destinoEl.classList.remove('entrando');
      destinoEl.style.transformOrigin = '';
      transicionandoPagina = false;
    }, atrasoFim);
  }, atrasoTroca);
}

$('#btnComecar')?.addEventListener('click', () => {
  tentarRetomarNoGesto();
  irParaPagina('surpresa');
});

$('#btnVoltarInicio')?.addEventListener('click', () => {
  irParaPagina('inicio');
});

const barraSurpresaEl = $('#barraSurpresa');
const secoesNavegacao = ['galeria', 'carta', 'lembrancas', 'pedido'];
const botoesSecao = {};
if (barraSurpresaEl) {
  secoesNavegacao.forEach(id => {
    const btn = barraSurpresaEl.querySelector(`[data-secao="${id}"]`);
    if (btn) botoesSecao[id] = btn;
  });
}

function atualizarPillAtiva(idAtivo) {
  secoesNavegacao.forEach(id => {
    const btn = botoesSecao[id];
    if (!btn) return;
    const ativo = id === idAtivo;
    btn.classList.toggle('ativo', ativo);
    if (ativo) btn.setAttribute('aria-current', 'location');
    else btn.removeAttribute('aria-current');
  });
}

function atualizarSecaoAtiva() {
  if (paginaAtual !== 'surpresa' || !paginaSurpresaEl || paginaSurpresaEl.hidden) {
    btnTopoEl?.classList.remove('visivel');
    return;
  }

  const docEl = document.documentElement;
  const scrollAtual = window.scrollY || window.pageYOffset || docEl.scrollTop || 0;
  const alturaVisivel = window.innerHeight || docEl.clientHeight || 0;
  const alturaTotal = docEl.scrollHeight || 0;

  btnTopoEl?.classList.toggle('visivel', scrollAtual > 450);

  if (alturaTotal > 0 && scrollAtual + alturaVisivel >= alturaTotal - 24) {
    atualizarPillAtiva(secoesNavegacao[secoesNavegacao.length - 1]);
    return;
  }

  const barraRect = barraSurpresaEl ? barraSurpresaEl.getBoundingClientRect() : null;
  const linhaRef = Math.max(
    (barraRect ? barraRect.bottom : 60) + 48,
    alturaVisivel * 0.32
  );

  let secaoAtiva = secoesNavegacao[0];
  for (const id of secoesNavegacao) {
    const sec = document.getElementById(id);
    if (!sec) continue;
    if (sec.getBoundingClientRect().top <= linhaRef) {
      secaoAtiva = id;
    }
  }
  atualizarPillAtiva(secaoAtiva);
}

let scrollSpyAgendado = false;
function agendarScrollSpy() {
  if (scrollSpyAgendado || paginaAtual !== 'surpresa') return;
  scrollSpyAgendado = true;
  requestAnimationFrame(() => {
    scrollSpyAgendado = false;
    atualizarSecaoAtiva();
  });
}

window.addEventListener('scroll', agendarScrollSpy, { passive: true });
window.addEventListener('resize', agendarScrollSpy, { passive: true });

barraSurpresaEl?.addEventListener('click', e => {
  const botao = e.target.closest('[data-secao]');
  if (!botao) return;
  const id = botao.dataset.secao;
  atualizarPillAtiva(id);
  const alvo = document.getElementById(id);
  alvo?.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

btnTopoEl?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

window.addEventListener('popstate', e => {
  if (!$('#conteudo')?.classList.contains('visivel')) return;
  const destino = e.state?.pagina || (window.location.hash === '#surpresa' ? 'surpresa' : 'inicio');
  if (destino === 'inicio' || destino === 'surpresa') {
    irParaPagina(destino, { atualizarHistorico: false });
  }
});

/* =========================================================
   CONTADOR (desde que ela nasceu: 17/11/2005)
   ========================================================= */
const contadorEl = $('#contador');
const subTempoEl = $('#subTempo');
const unidadesContador = ['anos', 'dias', 'horas', 'min', 'seg'];
const valoresContador = {};

if (contadorEl) {
  unidadesContador.forEach(unidade => {
    const caixa = document.createElement('div');
    const numero = document.createElement('b');
    const legenda = document.createElement('span');
    numero.textContent = '0';
    legenda.textContent = unidade;
    caixa.append(numero, legenda);
    contadorEl.appendChild(caixa);
    valoresContador[unidade] = numero;
  });
}

function atualizarContador() {
  if (!CONFIG.dataInicio) {
    $('#blocoTempo').style.display = 'none';
    return;
  }
  const agora = new Date();
  const inicio = CONFIG.dataInicio;
  const diff = Math.max(0, agora.getTime() - inicio.getTime());
  const totalDias = Math.floor(diff / 864e5);

  // calcula anos completos + dias restantes desde o último aniversário
  let anos = agora.getFullYear() - inicio.getFullYear();
  let ultimoAniv = new Date(
    agora.getFullYear(),
    inicio.getMonth(),
    inicio.getDate(),
    inicio.getHours(),
    inicio.getMinutes(),
    inicio.getSeconds()
  );
  if (agora < ultimoAniv) {
    anos--;
    ultimoAniv = new Date(
      agora.getFullYear() - 1,
      inicio.getMonth(),
      inicio.getDate(),
      inicio.getHours(),
      inicio.getMinutes(),
      inicio.getSeconds()
    );
  }
  let resto = Math.max(0, agora.getTime() - ultimoAniv.getTime());
  const dias = Math.floor(resto / 864e5);
  resto %= 864e5;
  const horas = Math.floor(resto / 36e5);
  resto %= 36e5;
  const min = Math.floor(resto / 6e4);
  const seg = Math.floor((resto % 6e4) / 1000);

  if (valoresContador.anos) valoresContador.anos.textContent = String(anos);
  if (valoresContador.dias) valoresContador.dias.textContent = String(dias);
  if (valoresContador.horas) valoresContador.horas.textContent = String(horas);
  if (valoresContador.min) valoresContador.min.textContent = String(min);
  if (valoresContador.seg) valoresContador.seg.textContent = String(seg);

  const dia = String(inicio.getDate()).padStart(2, '0');
  const mes = String(inicio.getMonth() + 1).padStart(2, '0');
  const ano = inicio.getFullYear();
  subTempoEl.textContent = `Desde ${dia}/${mes}/${ano} • ${totalDias.toLocaleString('pt-BR')} dias iluminando o mundo 💙`;
}

atualizarContador();
setInterval(atualizarContador, 1000);

/* =========================================================
   GALERIA (todas as fotos ordenadas por data + destaque final)
   ========================================================= */
const MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];

function formatarDataFoto(iso) {
  if (!iso) return null;
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso);
  if (!m) return null;
  return `${m[3]} ${MESES[parseInt(m[2], 10) - 1]} ${m[1]}`;
}

const listaBruta = Array.isArray(window.FOTOS) ? window.FOTOS : [];
const comData = listaBruta
  .filter(f => f.id !== CONFIG.fotoDestaque && f.data)
  .sort((a, b) => a.data.localeCompare(b.data) || a.original.localeCompare(b.original));
const semData = listaBruta
  .filter(f => f.id !== CONFIG.fotoDestaque && !f.data)
  .sort((a, b) => a.original.localeCompare(b.original));
const itemDestaque = listaBruta.find(f => f.id === CONFIG.fotoDestaque);

let idxSemData = 0;
const TODAS_FOTOS = [...comData, ...semData, ...(itemDestaque ? [itemDestaque] : [])].map(f => {
  const ehDestaque = f.id === CONFIG.fotoDestaque;
  const personalizada = CONFIG.legendasPersonalizadas[f.id] || CONFIG.legendasPersonalizadas[f.original];
  let legenda = personalizada;
  if (!legenda) {
    if (ehDestaque) legenda = CONFIG.legendaDestaque;
    else if (f.data) legenda = `${formatarDataFoto(f.data)} 💙`;
    else legenda = CONFIG.frasesSemData[idxSemData++ % CONFIG.frasesSemData.length];
  }
  return {
    ...f,
    ehDestaque,
    mini: `fotos-web/mini/${f.id}.jpg`,
    grande: `fotos-web/grande/${f.id}.jpg`,
    fallback: `fotos/${f.original}`,
    legenda,
  };
});

function criarPlaceholder(indice) {
  const placeholder = document.createElement('div');
  placeholder.className = 'placeholder';
  const icone = document.createElement('span');
  icone.className = 'c';
  icone.textContent = '📷';
  placeholder.append(icone, document.createTextNode(`foto ${indice + 1}`));
  return placeholder;
}

function criarImagemComFallback(srcPrincipal, fallback, legenda, lazy, aoFalharTudo) {
  const img = document.createElement('img');
  img.src = srcPrincipal;
  if (lazy) img.loading = 'lazy';
  img.decoding = 'async';
  img.alt = legenda;

  img.addEventListener('error', () => {
    if (!img.dataset.tentouFallback && fallback) {
      img.dataset.tentouFallback = '1';
      img.src = fallback;
      return;
    }
    if (typeof aoFalharTudo === 'function') {
      aoFalharTudo(img);
    }
  });

  return img;
}

function criarPolaroid(foto, i) {
  const el = document.createElement('div');
  el.className = 'polaroid' + (foto.ehDestaque ? ' destaque' : '');
  el.style.setProperty('--r', foto.ehDestaque ? '-1.2deg' : (i % 2 ? 2.5 : -2.5) + 'deg');
  el.style.animationDelay = (i % 12) * -0.5 + 's';

  const moldura = document.createElement('div');
  moldura.className = 'img';
  const srcInicial = foto.ehDestaque ? foto.grande : foto.mini;
  const img = criarImagemComFallback(srcInicial, foto.fallback, foto.legenda, i >= 12, () => {
    moldura.replaceChildren(criarPlaceholder(i));
  });
  moldura.appendChild(img);

  const legendaEl = document.createElement('p');
  legendaEl.textContent = foto.legenda;

  el.append(moldura, legendaEl);
  el.addEventListener('click', () => abrirLightbox(i));
  return el;
}

const containerFotos = $('#fotos');
const filtrosGaleriaEl = $('#filtrosGaleria');
let filtroAtivo = 'todas';
let fotosExibidas = TODAS_FOTOS;

function obterAnoFoto(foto) {
  return foto.data ? foto.data.slice(0, 4) : 'sem-data';
}

function construirFiltrosGaleria() {
  if (!filtrosGaleriaEl) return;
  const contagens = new Map();
  TODAS_FOTOS.forEach(f => {
    const chave = obterAnoFoto(f);
    contagens.set(chave, (contagens.get(chave) || 0) + 1);
  });

  const anos = [...contagens.keys()].filter(k => k !== 'sem-data').sort();
  const opcoes = [{ id: 'todas', rotulo: `Todas (${TODAS_FOTOS.length})` }];
  anos.forEach(ano => opcoes.push({ id: ano, rotulo: `${ano} (${contagens.get(ano)})` }));
  if (contagens.has('sem-data')) {
    opcoes.push({ id: 'sem-data', rotulo: `Sem data (${contagens.get('sem-data')})` });
  }

  const botoes = opcoes.map(op => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'filtro-btn' + (op.id === filtroAtivo ? ' ativo' : '');
    btn.dataset.filtro = op.id;
    btn.setAttribute('role', 'tab');
    btn.setAttribute('aria-selected', String(op.id === filtroAtivo));
    btn.textContent = op.rotulo;
    return btn;
  });
  filtrosGaleriaEl.replaceChildren(...botoes);
}

function renderizarGaleria(filtro = 'todas') {
  filtroAtivo = filtro;
  fotosExibidas =
    filtro === 'todas'
      ? TODAS_FOTOS
      : TODAS_FOTOS.filter(f => obterAnoFoto(f) === filtro);

  if (filtrosGaleriaEl) {
    filtrosGaleriaEl.querySelectorAll('.filtro-btn').forEach(btn => {
      const ativo = btn.dataset.filtro === filtro;
      btn.classList.toggle('ativo', ativo);
      btn.setAttribute('aria-selected', String(ativo));
    });
  }

  const fragmento = document.createDocumentFragment();
  fotosExibidas.forEach((foto, i) => {
    if (foto.ehDestaque) {
      const linha = document.createElement('div');
      linha.className = 'linha-destaque';

      const selo = document.createElement('button');
      selo.type = 'button';
      selo.className = 'selo-destaque';
      selo.title = 'Toque aqui 💙';
      selo.textContent = '✨ Nosso momento em destaque ✨';

      const segredo = document.createElement('span');
      segredo.className = 'selo-segredo';
      segredo.textContent = 'Minha parte favorita de qualquer dia é você 💙';

      selo.addEventListener('click', e => {
        segredo.classList.toggle('visivel');
        explosaoCoracoes(e.clientX, e.clientY, 12);
      });

      linha.append(selo, segredo, criarPolaroid(foto, i));
      fragmento.appendChild(linha);
    } else {
      fragmento.appendChild(criarPolaroid(foto, i));
    }
  });

  containerFotos.replaceChildren(fragmento);
}

construirFiltrosGaleria();
renderizarGaleria('todas');

filtrosGaleriaEl?.addEventListener('click', e => {
  const btn = e.target.closest('[data-filtro]');
  if (!btn || btn.dataset.filtro === filtroAtivo) return;
  renderizarGaleria(btn.dataset.filtro);
});

let indiceAtualLb = 0;
function abrirLightbox(i) {
  if (!fotosExibidas.length) return;
  indiceAtualLb = (i + fotosExibidas.length) % fotosExibidas.length;
  const foto = fotosExibidas[indiceAtualLb];
  const caixaImg = $('#lightboxImg');
  const img = criarImagemComFallback(foto.grande, foto.fallback, foto.legenda, false, () => {
    caixaImg.replaceChildren(criarPlaceholder(indiceAtualLb));
  });
  caixaImg.replaceChildren(img);
  $('#lightboxLegenda').textContent = foto.legenda;
  $('#lightboxContador').textContent = `Foto ${indiceAtualLb + 1} de ${fotosExibidas.length}`;
  $('#lightbox').classList.add('aberto');
}

$('#lbAnt').addEventListener('click', e => {
  e.stopPropagation();
  abrirLightbox(indiceAtualLb - 1);
});
$('#lbProx').addEventListener('click', e => {
  e.stopPropagation();
  abrirLightbox(indiceAtualLb + 1);
});
$('#lbQuadro').addEventListener('click', e => e.stopPropagation());
$('#lightbox').addEventListener('click', () => $('#lightbox').classList.remove('aberto'));
document.addEventListener('keydown', e => {
  if (!$('#lightbox').classList.contains('aberto')) return;
  if (e.key === 'ArrowLeft') abrirLightbox(indiceAtualLb - 1);
  else if (e.key === 'ArrowRight') abrirLightbox(indiceAtualLb + 1);
  else if (e.key === 'Escape') $('#lightbox').classList.remove('aberto');
});

let toqueX = null;
$('#lightbox').addEventListener(
  'touchstart',
  e => {
    toqueX = e.changedTouches[0].clientX;
  },
  { passive: true }
);
$('#lightbox').addEventListener(
  'touchend',
  e => {
    if (toqueX === null) return;
    const dx = e.changedTouches[0].clientX - toqueX;
    if (Math.abs(dx) > 45) abrirLightbox(indiceAtualLb + (dx < 0 ? 1 : -1));
    toqueX = null;
  },
  { passive: true }
);

/* =========================================================
   CARTA (envelope + máquina de escrever)
   ========================================================= */
let cartaAberta = false;
$('#envelope').addEventListener('click', () => {
  if (cartaAberta) return;
  cartaAberta = true;
  $('#envelope').classList.add('aberto');
  setTimeout(() => {
    $('#envelopeArea').style.display = 'none';
    $('#papel').classList.add('visivel');
    escreverCarta();
  }, 900);
});

function renderizarTextoComQuebras(alvo, texto, incluirCursor) {
  const fragmentos = [];
  const linhas = texto.split('\n');
  linhas.forEach((linha, indice) => {
    if (indice > 0) fragmentos.push(document.createElement('br'));
    if (linha) fragmentos.push(document.createTextNode(linha));
  });
  if (incluirCursor) {
    const cursor = document.createElement('span');
    cursor.className = 'cursor';
    fragmentos.push(cursor);
  }
  alvo.replaceChildren(...fragmentos);
}

function escreverCarta() {
  const alvo = $('#textoCarta');
  const texto = CONFIG.carta.join('\n');
  let i = 0;
  (function digitar() {
    if (i <= texto.length) {
      renderizarTextoComQuebras(alvo, texto.slice(0, i), true);
      const ch = texto[i - 1];
      i++;
      setTimeout(digitar, ch === '.' || ch === ',' ? 220 : ch === '\n' ? 350 : 32);
    } else {
      renderizarTextoComQuebras(alvo, texto, false);
      $('#assinatura').classList.add('visivel');
    }
  })();
}

/* =========================================================
   LINHA DO TEMPO
   ========================================================= */
CONFIG.lembrancas.forEach((l, i) => {
  const el = document.createElement('div');
  el.className = 'momento revelar';

  const nota = document.createElement('div');
  nota.className = 'nota';
  nota.style.background = l.cor;
  nota.style.setProperty('--r', `${i % 2 ? -1.5 : 1.5}deg`);

  const data = document.createElement('div');
  data.className = 'data';
  data.textContent = l.data;

  const titulo = document.createElement('h3');
  titulo.textContent = l.titulo;

  const texto = document.createElement('p');
  texto.textContent = l.texto;

  nota.append(data, titulo, texto);
  el.appendChild(nota);
  $('#linhaTempo').appendChild(el);
});

/* =========================================================
   POTE DE MOTIVOS
   ========================================================= */
const pote = $('#pote');
for (let i = 0; i < 22; i++) {
  const b = document.createElement('span');
  b.className = 'bolinha';
  b.textContent = ['💙', '🤍', '💌', '⭐'][i % 4];
  b.style.left = 8 + Math.random() * 75 + '%';
  b.style.bottom = Math.floor(i / 5) * 18 + Math.random() * 10 + '%';
  b.style.transform = `rotate(${Math.random() * 60 - 30}deg)`;
  pote.appendChild(b);
}

let motivosRestantes = [];
pote.addEventListener('click', e => {
  if (!motivosRestantes.length) motivosRestantes = [...CONFIG.motivos].sort(() => Math.random() - 0.5);
  const motivo = motivosRestantes.pop();
  const numeroAtual = CONFIG.motivos.length - motivosRestantes.length;

  const textoEl = document.createElement('span');
  textoEl.className = 'bilhete-texto';
  textoEl.textContent = motivo;

  const contadorElBilhete = document.createElement('span');
  contadorElBilhete.className = 'bilhete-contador';
  contadorElBilhete.textContent = `Motivo ${numeroAtual} de ${CONFIG.motivos.length} 💙`;

  const bilhete = $('#bilhete');
  bilhete.classList.remove('mostrar');
  void bilhete.offsetWidth;
  bilhete.replaceChildren(textoEl, contadorElBilhete);
  bilhete.classList.add('mostrar');
  explosaoCoracoes(e.clientX, e.clientY, 8);
});

/* =========================================================
   PEDIDO DE ENCONTRO
   ========================================================= */
let tentativasNao = 0;
const btnNao = $('#btnNao');
const btnSim = $('#btnSim');

function fugir() {
  const caixa = $('#caixaPedido').getBoundingClientRect();
  const b = btnNao.getBoundingClientRect();
  const maxX = caixa.width / 2 - b.width / 2 - 10;
  const maxY = caixa.height / 2 - b.height / 2 - 10;
  btnNao.style.transform = `translate(${(Math.random() * 2 - 1) * maxX}px, ${(Math.random() * 2 - 1) * maxY * 0.6}px)`;
  $('#fraseNao').textContent = CONFIG.frasesNao[tentativasNao % CONFIG.frasesNao.length];
  tentativasNao++;
  btnSim.style.transform = `scale(${Math.min(1 + tentativasNao * 0.12, 1.8)})`;
  if (tentativasNao >= 8) btnNao.style.display = 'none';
}

btnNao.addEventListener('mouseenter', fugir);
btnNao.addEventListener('click', e => {
  e.preventDefault();
  fugir();
});
btnNao.addEventListener(
  'touchstart',
  e => {
    e.preventDefault();
    fugir();
  },
  { passive: false }
);

const opcoesEncontroEl = $('#opcoesEncontro');
const resumoPlanoEl = $('#resumoPlano');
const btnWhatsappEl = $('#btnWhatsapp');
let planoSelecionado = '';

function atualizarLinkWhatsapp() {
  if (!btnWhatsappEl) return;
  const numero = String(CONFIG.whatsapp || '').replace(/\D/g, '');
  const base = numero ? `https://wa.me/${numero}` : 'https://wa.me/';
  const texto = planoSelecionado
    ? `Oi! Eu aceitei o convite 💙🎟️ E quero: ${planoSelecionado}`
    : 'Oi! Eu aceitei o convite para sair com você 💙🎟️';
  btnWhatsappEl.href = `${base}?text=${encodeURIComponent(texto)}`;
}

if (opcoesEncontroEl && Array.isArray(CONFIG.opcoesEncontro)) {
  const botoesPlano = CONFIG.opcoesEncontro.map(opcao => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'opcao-encontro';
    btn.textContent = opcao;
    btn.addEventListener('click', e => {
      planoSelecionado = opcao;
      opcoesEncontroEl.querySelectorAll('.opcao-encontro').forEach(b => {
        b.classList.toggle('ativo', b === btn);
      });
      if (resumoPlanoEl) resumoPlanoEl.textContent = `Plano escolhido: ${opcao}`;
      atualizarLinkWhatsapp();
      explosaoCoracoes(e.clientX, e.clientY, 6);
    });
    return btn;
  });
  opcoesEncontroEl.replaceChildren(...botoesPlano);
}
atualizarLinkWhatsapp();

let estrelasCriadas = false;
btnSim.addEventListener('click', () => {
  atualizarLinkWhatsapp();
  const f = $('#final');
  f.classList.add('ativo');
  document.body.classList.add('travado');
  if (!estrelasCriadas) {
    estrelasCriadas = true;
    for (let i = 0; i < 60; i++) {
      const s = document.createElement('div');
      s.className = 'estrela';
      s.style.left = Math.random() * 100 + '%';
      s.style.top = Math.random() * 100 + '%';
      s.style.animationDelay = Math.random() * 2 + 's';
      f.appendChild(s);
    }
  }
  chuvaConfete();
});

function chuvaConfete() {
  const f = $('#final');
  const itens = ['💙', '🤍', '💖', '✨', '💌', '🎉'];
  let n = 0;
  const intervalo = setInterval(() => {
    const c = document.createElement('span');
    c.className = 'confete';
    c.textContent = itens[Math.floor(Math.random() * itens.length)];
    c.style.left = Math.random() * 100 + 'vw';
    c.style.fontSize = 16 + Math.random() * 22 + 'px';
    c.style.animationDuration = 3 + Math.random() * 3 + 's';
    f.appendChild(c);
    setTimeout(() => c.remove(), 6500);
    if (++n > 160) clearInterval(intervalo);
  }, 70);
}

$('#btnVoltar').addEventListener('click', () => {
  $('#final').classList.remove('ativo');
  document.body.classList.remove('travado');
  btnNao.style.display = '';
  btnNao.style.transform = '';
  btnSim.style.transform = '';
  tentativasNao = 0;
  $('#fraseNao').textContent = '';
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* =========================================================
   EFEITOS GERAIS
   ========================================================= */
function explosaoCoracoes(x, y, qtd) {
  for (let i = 0; i < qtd; i++) {
    const c = document.createElement('span');
    c.textContent = '💙';
    Object.assign(c.style, {
      position: 'fixed',
      left: x + 'px',
      top: y + 'px',
      zIndex: 80,
      pointerEvents: 'none',
      fontSize: 12 + Math.random() * 16 + 'px',
      transition: 'transform 1.1s ease-out, opacity 1.1s',
    });
    document.body.appendChild(c);
    const ang = Math.random() * Math.PI * 2;
    const dist = 60 + Math.random() * 140;
    requestAnimationFrame(() => {
      c.style.transform = `translate(${Math.cos(ang) * dist}px, ${Math.sin(ang) * dist}px) scale(.6)`;
      c.style.opacity = 0;
    });
    setTimeout(() => c.remove(), 1200);
  }
}

// corações ao tocar em qualquer lugar da página (e retoma música se bloqueada antes do onReady)
document.addEventListener('click', e => {
  tentarRetomarNoGesto();
  if ((e.clientX > 0 || e.clientY > 0) && Date.now() - ultimoToqueTapMs > 400) {
    explosaoBorboletas(e.clientX, e.clientY, 3);
  }
  if ($('#conteudo').classList.contains('visivel') && !e.target.closest('button, .pote, .polaroid, .envelope, a')) {
    explosaoCoracoes(e.clientX, e.clientY, 5);
  }
});

/* =========================================================
   RASTRO DE BORBOLETAS (mouse sem clicar / toque / clique)
   ========================================================= */
const BORBOLETAS_RASTRO = [
  { emoji: '🦋', filtro: 'none' },
  { emoji: '🦋', filtro: 'hue-rotate(34deg) saturate(1.15)' },
  { emoji: '🦋', filtro: 'hue-rotate(72deg) saturate(1.1)' },
  { emoji: '🦋', filtro: 'hue-rotate(118deg) brightness(1.08)' },
  { emoji: '🦋', filtro: 'hue-rotate(-24deg) brightness(1.12)' },
  { emoji: '🦋', filtro: 'grayscale(1) brightness(1.38)' },
];
const MAX_BORBOLETAS_RASTRO = 60;
const rastroEl = $('#rastroBorboletas');
let ultimoRastroX = -999;
let ultimoRastroY = -999;
let ultimoRastroMs = 0;
let ultimoToqueTapMs = 0;
let toqueMoveu = false;
let indiceBorboleta = 0;

function criarBorboletaRastro(x, y, { forcar = false, dispersao = 0 } = {}) {
  if (!rastroEl || !Number.isFinite(x) || !Number.isFinite(y)) return;

  const agora = Date.now();
  if (!forcar) {
    const dx = x - ultimoRastroX;
    const dy = y - ultimoRastroY;
    if (agora - ultimoRastroMs < 18 || dx * dx + dy * dy < 36) return;
  }

  ultimoRastroX = x;
  ultimoRastroY = y;
  ultimoRastroMs = agora;

  while (rastroEl.children.length >= MAX_BORBOLETAS_RASTRO) {
    rastroEl.firstElementChild?.remove();
  }

  const modelo = BORBOLETAS_RASTRO[indiceBorboleta % BORBOLETAS_RASTRO.length];
  indiceBorboleta++;

  const duracao = Math.round(820 + Math.random() * 340);
  const rotInicial = Math.round(Math.random() * 40 - 20);
  const rotMeio = rotInicial + Math.round(Math.random() * 24 - 12);
  const rotFinal = rotInicial + Math.round(Math.random() * 48 - 24);
  const escala = (0.95 + Math.random() * 0.45).toFixed(2);
  const moveX = (Math.random() * 2 - 1) * (34 + dispersao);
  const moveY = -18 - Math.random() * (44 + dispersao);

  const borboleta = document.createElement('span');
  borboleta.className = 'borboleta-rastro';
  borboleta.textContent = modelo.emoji;
  borboleta.style.left = `${x}px`;
  borboleta.style.top = `${y}px`;
  borboleta.style.fontSize = `${18 + Math.random() * 12}px`;
  if (modelo.filtro !== 'none') {
    borboleta.style.filter = modelo.filtro;
  }

  const tfInicio = `translate(-50%, -50%) scale(0.7) rotate(${rotInicial}deg)`;
  const tfMeio = `translate(-50%, -50%) translate3d(${(moveX * 0.4).toFixed(1)}px, ${(moveY * 0.4).toFixed(1)}px, 0) scale(${escala}) rotate(${rotMeio}deg)`;
  const tfFim = `translate(-50%, -50%) translate3d(${moveX.toFixed(1)}px, ${moveY.toFixed(1)}px, 0) scale(0.45) rotate(${rotFinal}deg)`;

  borboleta.style.opacity = '0.96';
  borboleta.style.transform = tfInicio;
  borboleta.style.setProperty('--duracao', `${duracao}ms`);
  rastroEl.appendChild(borboleta);

  const remover = () => borboleta.remove();
  if (typeof borboleta.animate === 'function') {
    const anim = borboleta.animate(
      [
        { opacity: 0.96, transform: tfInicio, offset: 0 },
        { opacity: 1, transform: tfMeio, offset: 0.35 },
        { opacity: 0, transform: tfFim, offset: 1 },
      ],
      { duration: duracao, easing: 'ease-out', fill: 'forwards' }
    );
    anim.onfinish = remover;
  } else {
    void borboleta.offsetWidth;
    requestAnimationFrame(() => {
      borboleta.style.transform = tfFim;
      borboleta.style.opacity = '0';
    });
  }

  setTimeout(remover, duracao + 120);
}

function explosaoBorboletas(x, y, qtd) {
  for (let i = 0; i < qtd; i++) {
    criarBorboletaRastro(x, y, { forcar: true, dispersao: 32 });
  }
}

window.addEventListener(
  'pointermove',
  e => {
    criarBorboletaRastro(e.clientX, e.clientY);
  },
  { capture: true, passive: true }
);

window.addEventListener(
  'mousemove',
  e => {
    criarBorboletaRastro(e.clientX, e.clientY);
  },
  { capture: true, passive: true }
);

window.addEventListener(
  'touchstart',
  e => {
    toqueMoveu = false;
    const toque = (e.touches && e.touches[0]) || (e.changedTouches && e.changedTouches[0]);
    if (toque) criarBorboletaRastro(toque.clientX, toque.clientY, { forcar: true });
  },
  { capture: true, passive: true }
);

window.addEventListener(
  'touchmove',
  e => {
    toqueMoveu = true;
    const toque = (e.touches && e.touches[0]) || (e.changedTouches && e.changedTouches[0]);
    if (toque) criarBorboletaRastro(toque.clientX, toque.clientY);
  },
  { capture: true, passive: true }
);

window.addEventListener(
  'touchend',
  e => {
    if (toqueMoveu) return;
    const toque = e.changedTouches && e.changedTouches[0];
    if (toque) {
      ultimoToqueTapMs = Date.now();
      explosaoBorboletas(toque.clientX, toque.clientY, 2);
    }
  },
  { capture: true, passive: true }
);

let observadorRevelar = null;

function iniciarRevelar() {
  const alvos = document.querySelectorAll('.revelar:not(.ativo)');
  if (!('IntersectionObserver' in window)) {
    alvos.forEach(el => el.classList.add('ativo'));
    return;
  }
  if (!observadorRevelar) {
    observadorRevelar = new IntersectionObserver(
      entradas => {
        entradas.forEach(en => {
          if (en.isIntersecting) {
            en.target.classList.add('ativo');
            observadorRevelar.unobserve(en.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: '0px 0px -20px 0px' }
    );
  }
  alvos.forEach(el => observadorRevelar.observe(el));
}

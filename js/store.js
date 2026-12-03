/* ============================================================
   Bora Ali — camada de dados do protótipo
   Persistência local (localStorage) simulando o banco Neon.tech
   ============================================================ */

const DB_KEY = "boraali_db_v1";
const ADMIN_USER = "admin";
const ADMIN_PASS = "bora123";
const PIX_KEY = "pagamentos@boraali.com.br";

/* ---------- Dados iniciais (seed) ---------- */

const SEED = {
  destinos: [
    { id: "d1", nome: "Fernando de Noronha", estado: "Pernambuco", grad: ["#0b6e8f", "#12b3a8"], icon: "palms" },
    { id: "d2", nome: "Porto de Galinhas", estado: "Pernambuco", grad: ["#0e7ea0", "#31c9c2"], icon: "sun" },
    { id: "d3", nome: "Foz do Iguaçu", estado: "Paraná", grad: ["#136f63", "#3aa76d"], icon: "falls" },
    { id: "d4", nome: "Jericoacoara", estado: "Ceará", grad: ["#31589e", "#7d9fd4"], icon: "sun" },
    { id: "d5", nome: "Rio de Janeiro", estado: "Rio de Janeiro", grad: ["#1c4373", "#5b8db8"], icon: "mountain" },
    { id: "d6", nome: "Gramado", estado: "Rio Grande do Sul", grad: ["#3c5a5b", "#a8927a"], icon: "mountain" },
    { id: "d7", nome: "Bonito", estado: "Mato Grosso do Sul", grad: ["#0d7f6e", "#5bc8a6"], icon: "falls" },
    { id: "d8", nome: "Maragogi", estado: "Alagoas", grad: ["#0a6f9e", "#43cad9"], icon: "palms" }
  ],
  pacotes: [
    {
      id: "p1", destinoId: "d1", titulo: "Noronha Essencial — 5 noites",
      categoria: "Praia", noites: 5, preco: 4890, vagas: 8,
      saida: "2027-01-17", novo: true, destaque: true,
      descricao: "Cinco noites no paraíso pernambucano, com passeio de barco ao redor do arquipélago, mergulho de superfície na Baía do Sancho e tempo livre para explorar as praias mais bonitas do Brasil. Hospedagem em pousada charmosa com café da manhã incluído.",
      inclui: ["Passagem aérea ida e volta", "Transfer aeroporto / pousada", "5 noites com café da manhã", "Passeio de barco com mergulho", "Ingresso do Parque Nacional", "Taxa de preservação ambiental"]
    },
    {
      id: "p2", destinoId: "d4", titulo: "Jericoacoara Wind & Sun — 4 noites",
      categoria: "Praia", noites: 4, preco: 3250, vagas: 12,
      saida: "2027-01-24", novo: true, destaque: false,
      descricao: "Pôr do sol na Duna, banho de lama, lagoas de água doce e as famosas redes sobre a água. Um roteiro tranquilo para quem quer desconectar e aproveitar a vila com pegada rústica.",
      inclui: ["Passagem aérea até Fortaleza", "Transfer Fortaleza / Jeri", "4 noites com café da manhã", "Passeio às lagoas de Jeri", "Passeio Pedra Furada"]
    },
    {
      id: "p3", destinoId: "d3", titulo: "Cataratas completas — 3 noites",
      categoria: "Aventura", noites: 3, preco: 2390, vagas: 15,
      saida: "2027-02-07", novo: false, destaque: true,
      descricao: "Cataratas do Iguaçu pelo lado brasileiro e argentino, Parque das Aves e Macuco Safari. Roteiro ideal para famílias que querem natureza forte com conforto.",
      inclui: ["Passagem aérea ida e volta", "3 noites com café da manhã", "Ingressos Cataratas BR e AR", "Parque das Aves", "Macuco Safari (barco)"]
    },
    {
      id: "p4", destinoId: "d5", titulo: "Rio Clássico — 4 noites",
      categoria: "Cidade", noites: 4, preco: 2980, vagas: 20,
      saida: "2027-02-14", novo: false, destaque: false,
      descricao: "Cristo Redentor, Pão de Açúcar, escadaria Selarón e uma noite de samba na Lapa. O Rio de sempre, com o conforto de hotel bem localizado em Copacabana.",
      inclui: ["Passagem aérea ida e volta", "4 noites em Copacabana", "Cristo Redentor + Pão de Açúcar", "City tour com guia", "Noite de samba na Lapa"]
    },
    {
      id: "p5", destinoId: "d6", titulo: "Gramado & Canela a dois — 3 noites",
      categoria: "Romântico", noites: 3, preco: 2760, vagas: 10,
      saida: "2027-03-06", novo: true, destaque: false,
      descricao: "Chocolate quente, lago Negro, Vinícola Aurora e jantar típico em cafeteria aconchegante. Pacote pensado para casais, com hotel com lareira e café colonial.",
      inclui: ["Passagem aérea ida e volta", "3 noites com café da manhã", "Jantar típico colonial", "Visita a vinícolas", "Tour Vale dos Vinhedos opcional"]
    },
    {
      id: "p6", destinoId: "d7", titulo: "Bonito Natureza Viva — 4 noites",
      categoria: "Aventura", noites: 4, preco: 3540, vagas: 9,
      saida: "2027-03-20", novo: false, destaque: false,
      descricao: "Flutuação no Rio Sucuri, gruta do Lago Azul, balneário do Rio Formoso e rafting. O melhor do ecoturismo brasileiro com guias especializados.",
      inclui: ["Passagem aérea ida e volta", "4 noites com café da manhã", "Flutuação Rio Sucuri", "Gruta do Lago Azul", "Rafting no Rio Formoso"]
    },
    {
      id: "p7", destinoId: "d2", titulo: "Porto de Galinhas All Inclusive — 5 noites",
      categoria: "Praia", noites: 5, preco: 4120, vagas: 6,
      saida: "2027-01-10", novo: false, destaque: true,
      descricao: "Cinco noites em resort all inclusive na praia mais famosa de Pernambuco, com passeio de jangada às piscinas naturais e passeio de buggy nas praias do litoral sul.",
      inclui: ["Passagem aérea ida e volta", "5 noites all inclusive", "Jangada às piscinas naturais", "Passeio de buggy (rota do litoral sul)", "Fraldinho kids no resort"]
    },
    {
      id: "p8", destinoId: "d8", titulo: "Caribe Brasileiro Maragogi — 4 noites",
      categoria: "Praia", noites: 4, preco: 2990, vagas: 14,
      saida: "2027-02-28", novo: false, destaque: false,
      descricao: "As piscinas naturais de Maragogi, passeio de catamarã e dias livres na praia. Complemento perfeito para quem busca mar verde-turquesa sem sair do Brasil.",
      inclui: ["Passagem aérea ida e volta", "4 noites com café da manhã", "Catamarã às Galés", "Transfer Recife / Maragogi", "City tour Maceió opcional"]
    }
  ],
  passagens: []
};

/* ---------- Utilidades ---------- */

function loadDB() {
  const raw = localStorage.getItem(DB_KEY);
  if (!raw) {
    localStorage.setItem(DB_KEY, JSON.stringify(SEED));
    return JSON.parse(JSON.stringify(SEED));
  }
  try {
    return JSON.parse(raw);
  } catch (e) {
    localStorage.setItem(DB_KEY, JSON.stringify(SEED));
    return JSON.parse(JSON.stringify(SEED));
  }
}

function saveDB(db) {
  localStorage.setItem(DB_KEY, JSON.stringify(db));
}

function newId(prefix) {
  return prefix + Date.now().toString(36) + Math.floor(Math.random() * 1e4).toString(36);
}

function escapeHtml(str) {
  return String(str == null ? "" : str)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

function formatBRL(v) {
  return Number(v || 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function formatDate(iso) {
  if (!iso) return "—";
  const [y, m, d] = iso.split("-");
  return `${d}/${m}/${y}`;
}

function qsParam(name) {
  return new URLSearchParams(window.location.search).get(name);
}

/* ---------- Ícones (SVG inline) ---------- */

const ICONS = {
  plane: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/></svg>',
  palms: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21c0-7 0-9 0-12"/><path d="M12 9C9 6 5.5 6 3.5 8.5 6 8.8 8 9.2 12 9zM12 9c3-3 6.5-3 8.5-.5C18 8.8 16 9.2 12 9zM12 9C10 5.5 12 3 12 3s2 2.5 0 6zM12 12c-3 1-5 4-4.5 7 2-2.5 3-4 4.5-5.5zM12 12c3 1 5 4 4.5 7-2-2.5-3-4-4.5-5.5z"/></svg>',
  sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
  falls: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 20h18M5 20c0-4 0-8 3-10 2 3 2 7 2 10M14 20c0-5 0-9 3-11 2 3 2 8 2 11M9 20c0-3 0-5 1.5-7 1.5 2 1.5 4 1.5 7"/></svg>',
  mountain: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="m8 3 4 8 5-5 5 15H2L8 3z"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
  users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/></svg>',
  moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/></svg>',
  tag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.6 13.4 12 22 2 12V2h10l8.6 8.6a2 2 0 0 1 0 2.8z"/><circle cx="7" cy="7" r="1.5"/></svg>',
  ticket: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9V6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v3a3 3 0 0 0 0 6v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-3a3 3 0 0 0 0-6z"/><path d="M13 5v2M13 11v2M13 17v2"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
  box: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8 12 3 3 8v8l9 5 9-5V8zM3 8l9 5 9-5M12 13v9"/></svg>',
  gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.9 2.9l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.2a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.9-2.9l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.2a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.9-2.9l.1.1a1.7 1.7 0 0 0 1.9.3h.1a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.2a1.7 1.7 0 0 0 1 1.5h.1a1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.9 2.9l-.1.1a1.7 1.7 0 0 0-.3 1.9v.1a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.2a1.7 1.7 0 0 0-1.5 1z"/></svg>',
  wallet: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 7H4a2 2 0 0 1 0-4h14v4M20 7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5"/><path d="M17 13h.01"/></svg>'
};

function icon(name) {
  return ICONS[name] || "";
}

/* ---------- Repositórios ---------- */

const Store = {
  db: null,

  init() {
    this.db = loadDB();
    return this;
  },

  /* Destinos */
  destinos() { return this.db.destinos; },
  destino(id) { return this.db.destinos.find((d) => d.id === id); },
  salvarDestino(d) {
    if (d.id) {
      const i = this.db.destinos.findIndex((x) => x.id === d.id);
      if (i >= 0) this.db.destinos[i] = d;
    } else {
      d.id = newId("d");
      d.grad = d.grad || ["#1c4373", "#5b8db8"];
      d.icon = d.icon || "sun";
      this.db.destinos.push(d);
    }
    saveDB(this.db);
  },
  excluirDestino(id) {
    this.db.destinos = this.db.destinos.filter((d) => d.id !== id);
    saveDB(this.db);
  },

  /* Pacotes */
  pacotes() { return this.db.pacotes; },
  pacote(id) { return this.db.pacotes.find((p) => p.id === id); },
  pacotesNovos() { return this.db.pacotes.filter((p) => p.novo); },
  pacotesDestaque() { return this.db.pacotes.filter((p) => p.destaque); },
  salvarPacote(p) {
    if (p.id) {
      const i = this.db.pacotes.findIndex((x) => x.id === p.id);
      if (i >= 0) this.db.pacotes[i] = p;
    } else {
      p.id = newId("p");
      this.db.pacotes.push(p);
    }
    saveDB(this.db);
  },
  excluirPacote(id) {
    this.db.pacotes = this.db.pacotes.filter((p) => p.id !== id);
    saveDB(this.db);
  },

  /* Passagens (pedidos) */
  passagens() { return this.db.passagens; },
  passagensPorEmail(email) {
    return this.db.passagens.filter((p) => String(p.email).toLowerCase() === String(email).toLowerCase());
  },
  criarPassagem(dados) {
    const passagem = {
      id: newId("t"),
      codigo: "BA-" + new Date().getFullYear() + "-" + Math.floor(1000 + Math.random() * 9000),
      pacoteId: dados.pacoteId,
      pacoteTitulo: dados.pacoteTitulo,
      destinoNome: dados.destinoNome,
      saida: dados.saida,
      nome: dados.nome,
      email: dados.email,
      telefone: dados.telefone,
      qtd: dados.qtd,
      total: dados.total,
      forma: "Pix (sem taxa)",
      dataCompra: new Date().toISOString().slice(0, 10),
      status: "Confirmada"
    };
    // Consome vaga
    const pacote = this.pacote(dados.pacoteId);
    if (pacote && pacote.vagas >= dados.qtd) {
      pacote.vagas -= dados.qtd;
    }
    this.db.passagens.unshift(passagem);
    saveDB(this.db);
    return passagem;
  },
  atualizarStatusPassagem(id, status) {
    const p = this.db.passagens.find((x) => x.id === id);
    if (p) {
      p.status = status;
      saveDB(this.db);
    }
  }
};

/* QR Code fictício (padrão decorativo em SVG) — no sistema real, gerado pela API Pix */
function fakeQR() {
  let rects = "";
  const n = 21;
  let seed = 42;
  const rnd = () => {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    return seed / 2147483648;
  };
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const inFinder =
        (x < 7 && y < 7) || (x >= n - 7 && y < 7) || (x < 7 && y >= n - 7);
      const on = inFinder
        ? !((x > 1 && x < 5 && y > 1 && y < 5) === false && (x === 0 || x === 6 || y === 0 || y === 6)) ||
          (x >= 2 && x <= 4 && y >= 2 && y <= 4)
        : rnd() > 0.5;
      if (on) rects += `<rect x="${x}" y="${y}" width="1" height="1"/>`;
    }
  }
  return `<svg viewBox="0 0 ${n} ${n}" shape-rendering="crispEdges" fill="#0d2137" xmlns="http://www.w3.org/2000/svg">${rects}</svg>`;
}

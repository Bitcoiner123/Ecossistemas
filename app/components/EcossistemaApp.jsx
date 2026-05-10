"use client";
import { useState, useEffect, useRef } from "react";

// ─── DADOS DOS MÓDULOS ────────────────────────────────────────────────────────
const MODS = [
  {
    id: "structure", title: "Estrutura dos Ecossistemas", sub: "Componentes, organização hierárquica e propriedades emergentes",
    diff: "Fundamentos", sim: null, color: "#0F6E56", bg: "#E1F5EE", icon: "🌿",
    theory: [
      { h: "O que é um Ecossistema?", p: "Um ecossistema é uma unidade funcional formada pela interação entre comunidades bióticas (seres vivos) e o ambiente abiótico (físico-químico). O termo foi cunhado por Arthur Tansley em 1935 — uma virada paradigmática: ao invés de estudar organismos isolados, passou-se a estudar o sistema como um todo integrado.\n\nEcossistemas são sistemas abertos que trocam matéria e energia com o exterior, e variam em escala de uma poça d'água a um oceano inteiro, compartilhando os mesmos princípios organizacionais fundamentais." },
      { h: "Componentes Abióticos", p: "Os fatores abióticos definem as condições físico-químicas do habitat:\n\n• Clima: temperatura, precipitação, umidade e sazonalidade\n• Substrato: tipo de solo, rocha ou sedimento\n• Radiação: intensidade luminosa, fotoperiodo e penetração (especialmente em ambientes aquáticos)\n• Disponibilidade de nutrientes: N, P, K e micronutrientes\n• pH e química da água e do solo — determinam a dissolubilidade dos nutrientes\n• Regime de distúrbios naturais: fogo, inundações, ventos\n\nEsses fatores atuam como filtros que determinam quais espécies podem existir — distinção entre nicho fundamental (potencial abiótico) e nicho realizado (presença efetiva após interações bióticas)." },
      { h: "Componentes Bióticos", p: "A biota é organizada por função ecológica:\n\n• Produtores (autotróficos): convertem energia solar ou química em matéria orgânica. Plantas, algas e algumas bactérias.\n• Consumidores (heterotróficos): herbívoros (1°), carnívoros primários (2°), secundários (3°) e onívoros\n• Decompositores: bactérias e fungos que mineralizam matéria orgânica morta, fechando ciclos biogeoquímicos\n• Detritívoros: fragmentadores que processam fisicamente a matéria orgânica (minhocas, cupins, isópodos)\n\nA distinção entre decompositores e detritívoros é funcional e crucial para entender o destino da matéria nos ecossistemas." },
      { h: "Hierarquia Ecológica e Propriedades Emergentes", p: "A ecologia opera em múltiplos níveis com propriedades emergentes em cada um:\n\nIndivíduo → População → Comunidade → Ecossistema → Paisagem → Bioma → Biosfera\n\nCada nível possui atributos inexistentes no nível abaixo. Uma comunidade tem diversidade e estrutura trófica — atributos que um indivíduo sozinho não possui. Compreender as escalas temporais e espaciais de cada nível é fundamental para a ecologia de sistemas." },
      { h: "Estabilidade: Resistência e Resiliência", p: "Ecossistemas possuem propriedades estabilizadoras:\n\n• Resistência: capacidade de manter o estado original sob pressão externa\n• Resiliência: velocidade de retorno ao estado original após uma perturbação\n• Engenheiros de ecossistemas: espécies que criam ou modificam habitat (castores, elefantes, corais)\n• Espécies-chave (keystone species): impacto desproporcional ao seu tamanho populacional — a lontra-marinha controla ouriços-do-mar que controlam florestas de kelp\n\nBiodiversidade tende a aumentar ambas as propriedades." },
    ],
  },
  {
    id: "energy", title: "Fluxo de Energia", sub: "Cadeias tróficas, pirâmides e eficiência ecológica",
    diff: "Intermediário", sim: "pyramid", color: "#BA7517", bg: "#FAEEDA", icon: "⚡",
    theory: [
      { h: "Leis Termodinâmicas nos Ecossistemas", p: "O fluxo de energia obedece às leis da termodinâmica:\n\n• 1ª Lei: energia não se cria nem se destrói. A energia solar é convertida em energia química pela fotossíntese.\n• 2ª Lei: em cada transformação, parte é dissipada como calor (entropia aumenta). Por isso, a energia flui em uma única direção — solar → calor — enquanto a matéria circula.\n\nEssa diferença fundamental explica por que ecossistemas dependem de input solar contínuo, e por que a vida está termodinamicamente longe do equilíbrio." },
      { h: "Produção Primária Bruta e Líquida", p: "A Produção Primária Bruta (PPB) é toda energia fixada pelos autotróficos. A PPL desconta a respiração dos próprios produtores:\n\nPPL = PPB − Respiração dos Produtores\n\nA PPL varia entre biomas (g C/m²/ano):\n• Florestas tropicais: ~2000\n• Savanas tropicais: ~700\n• Desertos: ~90\n• Oceano aberto: ~140\n• Recifes de coral: ~2500\n• Estuários: ~1800\n\nO principal limitante da PPL em ecossistemas terrestres é a água; em aquáticos, frequentemente o fósforo ou o nitrogênio." },
      { h: "Eficiência Ecológica e Regra dos 10%", p: "A eficiência de transferência entre níveis tróficos varia entre 5–20%, com média de ~10%. Se há 10.000 kcal nos produtores, restam ~1.000 nos herbívoros, ~100 nos carnívoros primários e ~10 nos secundários.\n\nEndotérmicos (aves, mamíferos): menor eficiência (5–10%). Ectotérmicos (répteis, peixes): mais eficientes (10–20%). Essa cascata explica por que cadeias tróficas raramente ultrapassam 4–5 níveis." },
      { h: "Pirâmides Ecológicas", p: "As pirâmides representam a estrutura trófica:\n\n• De números: pode ser invertida (ex: muitos parasitas em um único hospedeiro)\n• De biomassa: pode ser invertida em oceanos (fitoplâncton se reproduz muito rapidamente)\n• De energia: NUNCA invertida — padrão ouro para comparações entre ecossistemas. Expressa em kcal/m²/ano." },
      { h: "Via de Pastagem vs. Via Detritívora", p: "A energia flui por duas vias principais:\n\nVia de pastagem: Produtores → Herbívoros → Carnívoros. Dominante em ecossistemas com alta PPL e baixas defesas vegetais.\n\nVia detritívora: Matéria orgânica morta → Decompositores → Detritívoros. Dominante na maioria dos ecossistemas terrestres — até 90% da NPP em florestas entra por esta via.\n\nEm oceanos, o microbial loop é fundamental: bactérias capturam DOC e o reintroduzem na cadeia planctônica via protozoários." },
    ],
  },
  {
    id: "cycles", title: "Ciclos Biogeoquímicos", sub: "Carbono, nitrogênio, fósforo, água e enxofre",
    diff: "Intermediário", sim: null, color: "#185FA5", bg: "#E6F1FB", icon: "🔄",
    theory: [
      { h: "Princípios Gerais dos Ciclos", p: "Ao contrário da energia, a matéria circula em ciclos nos ecossistemas e na biosfera. Os ciclos biogeoquímicos descrevem o movimento de elementos entre reservatórios bióticos e abióticos (atmosfera, litosfera, hidrosfera).\n\nElementos essenciais: C, H, O, N, P, S (macroelementos), mais Fe, Ca, Mg, K e micronutrientes. Cada ciclo tem características quanto ao reservatório principal — gasoso/atmosférico vs. sedimentar/mineral — e ao tempo de residência em cada compartimento, de segundos a milhões de anos." },
      { h: "Ciclo do Carbono", p: "Reservatórios principais (em Pg C):\n• Combustíveis fósseis: ~10.000\n• Oceanos: ~38.000 (principalmente CO₂ dissolvido e HCO₃⁻)\n• Solos: ~1.600 (maior reservatório terrestre de C orgânico)\n• Vegetação terrestre: ~550\n• Atmosfera: ~860 (crescendo ~2,5 ppm/ano)\n\nAtividade humana emite ~10 Pg C/ano. Feedback positivo preocupante: degelo do permafrost libera CH₄ e CO₂ → aquecimento → mais degelo." },
      { h: "Ciclo do Nitrogênio", p: "O N₂ atmosférico (78% do ar) é inerte para a maioria dos organismos. Transformações microbianas essenciais:\n\n• Fixação: N₂ → NH₃ (por Rhizobium em leguminosas, cianobactérias livres)\n• Amonificação: proteínas mortas → NH₄⁺ (decompositores)\n• Nitrificação: NH₄⁺ → NO₂⁻ → NO₃⁻ (Nitrosomonas, Nitrobacter) — processo aeróbio\n• Desnitrificação: NO₃⁻ → N₂ ou N₂O (anaeróbio; devolve N à atmosfera)\n\nA fixação industrial Haber-Bosch (~120 Tg N/ano) dobrou a entrada de N reativo na biosfera, causando eutrofização e acidificação de solos." },
      { h: "Ciclo do Fósforo", p: "O fósforo não tem fase gasosa — é um ciclo sedimentar. Isso o torna o principal limitante em muitos ecossistemas aquáticos (Lei de Liebig do Mínimo).\n\nReservatório principal: rochas fosfáticas (mineração pode esgotar em ~300–400 anos). Em ambientes aquáticos, P pode ser liberado dos sedimentos sob anoxia (liberação interna) — mecanismo central na eutrofização crônica." },
      { h: "Ciclo da Água", p: "A floresta amazônica transpira ~8 milhões de toneladas/hora, criando 'rios voadores' que irrigam o Sudeste brasileiro e a bacia do Prata.\n\nDesmatamento quebra esse ciclo: menos transpiração → menos precipitação regional → feedback positivo que pode empurrar ecossistemas para pontos de inflexão (tipping points) irreversíveis." },
    ],
  },
  {
    id: "population", title: "Dinâmica Populacional", sub: "Crescimento, interações, competição e predação",
    diff: "Avançado", sim: "lotka", color: "#534AB7", bg: "#EEEDFE", icon: "📊",
    theory: [
      { h: "Modelos de Crescimento Populacional", p: "O crescimento de uma população:\n\ndN/dt = rN (crescimento exponencial de Malthus)\n\nO modelo logístico de Verhulst incorpora a capacidade de suporte K:\n\ndN/dt = rN(K−N)/K\n\nA curva sigmoide 'S' resultante é ubíqua na natureza e no manejo de populações pesqueiras, florestais e de pragas." },
      { h: "Tabelas de Vida e Estratégias r/K", p: "Tabelas de vida sistematizam sobrevivência e fecundidade por classe etária:\n\n• lx: probabilidade de sobreviver até a idade x\n• mx: fecundidade média na idade x\n• R₀ = Σ(lx×mx): taxa líquida de reprodução. Se R₀ > 1, a população cresce.\n\nr-estrategistas: alta reprodução, vida curta, baixo investimento parental (ervas, insetos). K-estrategistas: reprodução lenta, longa vida, alto investimento parental (elefantes, baleias). Muito mais vulneráveis à caça e à perda de habitat." },
      { h: "Interações Interespecíficas", p: "Interações classificadas pelo efeito sobre cada participante (+ benefício, − malefício, 0 neutro):\n\n• Predação/herbivoria/parasitismo: (+/−)\n• Competição: (−/−)\n• Mutualismo: (+/+)\n• Comensalismo: (+/0)\n• Amensalismo: (0/−)\n\nMuitas são contextuais e podem mudar de sinal com as condições ambientais." },
      { h: "Predação: Equações de Lotka-Volterra", p: "dN/dt = rN − αNP  (presa N)\ndP/dt = βNP − qP  (predador P)\n\nr = crescimento da presa; q = mortalidade do predador; α = taxa de captura; β = eficiência de conversão.\n\nO modelo prevê oscilações cíclicas. Observado empiricamente no ciclo lince-lebre no Canadá (~10 anos)." },
      { h: "Exclusão Competitiva e Coexistência", p: "Princípio de Gause: duas espécies que competem pelo mesmo recurso limitante não podem coexistir indefinidamente.\n\nO Paradoxo do Plâncton de Hutchinson: como centenas de espécies coexistem num habitat aparentemente homogêneo? Soluções: diferenciação de nicho, distúrbios intermediários (hipótese de Connell), dinâmica de não-equilíbrio, efeito de prioridade.\n\nA teoria neutra de Hubbell (2001) propõe que a diversidade é sustentada por deriva ecológica." },
    ],
  },
  {
    id: "biomes", title: "Biomas e Biogeografia", sub: "Padrões globais de biodiversidade e clima",
    diff: "Intermediário", sim: null, color: "#3B6D11", bg: "#EAF3DE", icon: "🌍",
    theory: [
      { h: "Determinantes dos Biomas", p: "Biomas são grandes unidades ecológicas definidas pelo tipo de vegetação dominante e associadas a padrões climáticos específicos. O diagrama de Whittaker (temperatura × precipitação) organiza os principais biomas mundiais. Biomas com condições climáticas similares em continentes diferentes desenvolvem fisionomias vegetais convergentes mas com espécies taxonomicamente distintas — exemplo notável de evolução convergente." },
      { h: "Florestas Tropicais", p: "Cobrindo ~7% da superfície terrestre e abrigando 50–70% das espécies terrestres:\n\n• Temperatura estável (~25°C), alta precipitação (>2000 mm/ano)\n• Estrutura vertical complexa: emergentes, dossel, sub-bosque, herbácea\n• Solos geralmente pobres (latossolos): nutrientes ciclam rapidamente na biomassa viva\n• Alta PPL mas ecossistema 'apertado' — baixa exportação de nutrientes\n\nA biodiversidade tropical é sustentada por estabilidade climática evolutiva, maior área e maiores taxas de especiação." },
      { h: "Cerrado e Savanas Tropicais", p: "O Cerrado brasileiro é o maior bioma savânico do mundo e um dos hotspots mais ameaçados:\n\n• Sazonalidade marcada: 5–7 meses secos + estação chuvosa\n• Fogo como agente estruturador natural (a cada 3–5 anos)\n• Árvores com casca espessa e raízes que atingem 20m de profundidade\n• ~12.000 espécies de plantas com alta taxa de endemismo\n\nJá perdeu ~55% de sua cobertura original. Alimenta 8 das 12 maiores bacias hidrográficas do Brasil." },
      { h: "Padrões Globais de Biodiversidade", p: "Padrões biogeográficos quase universais:\n\n• Gradiente latitudinal de diversidade: mais espécies nos trópicos\n• Relação espécies-área: S = cA^z (z ≈ 0,2–0,35) — base da teoria de biogeografia de ilhas\n• Biogeografia histórica: deriva continental, glaciações e vicariância moldaram distribuições\n• Linha de Wallace: barreira biogeográfica entre fauna asiática e australiana\n• 36 hotspots de biodiversidade incluindo Cerrado, Mata Atlântica e Andes tropicais" },
    ],
  },
  {
    id: "aquatic", title: "Ecologia Aquática", sub: "Lagos, rios, estuários e oceanos",
    diff: "Intermediário", sim: null, color: "#0F6E56", bg: "#E1F5EE", icon: "💧",
    theory: [
      { h: "Zonação em Lagos", p: "Lagos são estratificados em zonas com características ecológicas distintas:\n\nHorizontalmente: litoral (macrófitas enraizadas), limnético (coluna iluminada), profundal (abaixo da zona fótica), bêntico (sedimento).\n\nVerticalmente (estratificação térmica): Epilimnion (superficial, quente, bem oxigenado), Termoclina (gradiente térmico acentuado, barreira à mistura), Hipolimnion (frio, denso, frequentemente anóxico).\n\nTurnover outonal: esfriamento superficial quebra estratificação → mistura camadas → aera o fundo e traz nutrientes à superfície." },
      { h: "Eutrofização", p: "Eutrofização é o enriquecimento por nutrientes (P e N), levando a uma sequência de degradação:\n\n1. Floração de algas (bloom) — especialmente cianobactérias toxigênicas\n2. Sombreamento e morte de macrófitas subaquáticas\n3. Decomposição da biomassa morta → consumo de O₂\n4. Hipoxia/anoxia → morte de peixes\n5. Liberação de P dos sedimentos sob anoxia (feedback positivo — eutrofização interna)" },
      { h: "Recifes de Coral", p: "Coral (cnidário) + Zooxantelas (dinoflagelados nos tecidos do coral):\n• Zooxantelas fornecem até 90% da energia do coral via fotossíntese\n• Essa simbiose permite crescimento em águas oligotróficas tropicais — o 'paradoxo do coral'\n\nBranqueamento: temperatura sobe >1°C por semanas → coral expulsa zooxantelas → pode morrer por inanição. Eventos em massa em 1998, 2010, 2016, 2020 e 2024 destruíram ~50% dos recifes globais." },
      { h: "Conceito do Contínuo Fluvial (RCC)", p: "O River Continuum Concept (Vannote et al., 1980) descreve como a estrutura trófica muda ao longo de um rio:\n\n• Cabeceiras (ordem 1–3): entrada de matéria terrestre (CPOM). Fragmentadores e coletores dominam.\n• Trecho médio (4–6): maior abertura de dossel → fotossíntese instream. Raspadores e coletores de FPOM.\n• Trecho baixo (7+): alto transporte de FPOM em suspensão. Coletores e predadores." },
    ],
  },
  {
    id: "soil", title: "Ecologia do Solo", sub: "Microbioma, decomposição, micorriza e fertilidade",
    diff: "Avançado", sim: null, color: "#854F0B", bg: "#FAEEDA", icon: "🪱",
    theory: [
      { h: "Solo como Ecossistema", p: "O solo é o ecossistema mais biodiverso por unidade de volume: 1g de solo saudável pode conter 10⁹ bactérias (~50.000 espécies), além de fungos, protistas, nematóides, ácaros e colêmbolos.\n\nServiços ecossistêmicos do solo:\n• Decomposição e ciclagem de nutrientes\n• Filtração e purificação de água\n• Sequestro de carbono (~1.600 Pg C mundialmente — mais que a atmosfera)\n• Controle de erosão e regulação hidrológica\n• Plataforma para produção de alimentos" },
      { h: "Redes Tróficas do Solo", p: "A soil food web tem dois canais de energia:\n\nCanal bacteriano: detritos → bactérias → protozoários → nematóides bacterívoros → predadores topo\n\nCanal fúngico: detritos → fungos → colêmbolos e ácaros fungívoros → mesopredadores → predadores topo\n\nO canal fúngico domina em solos florestais e pH baixo, com matéria orgânica recalcitrante. O canal bacteriano domina em solos agrícolas revolvidos." },
      { h: "Micorriza: A Internet da Floresta", p: "Fungos micorrízicos formam associações mutualísticas com ~90% das plantas terrestres:\n\nEctomicorriza (ECM): envolvem raízes externamente, dominam em coníferas e fagáceas. Formam redes extensas (Wood Wide Web) conectando árvores da mesma espécie.\n\nMicorriza arbuscular (MA): penetram células radiculares, dominam em gramíneas e florestas tropicais.\n\nBenefícios: absorção de P, Zn, Cu — hifas acessam microporos inacessíveis a raízes; resistência a patógenos; transferência de carbono e sinais de defesa entre plantas." },
      { h: "Matéria Orgânica e Estabilidade do C", p: "A formação de 1 cm de solo leva 200–1.000 anos. Frações da MOS:\n\n• Fração lábil (ativa): resíduos frescos, turnover de meses\n• MOS associada a minerais (MAOM): estabilizada por adsorção em argilo-minerais e óxidos de Fe/Al, turnover de décadas a séculos\n• Carbono recalcitrante: biocarvão, turnover de milênios\n\nParadigma recente (Lehmann & Kleber, 2015): a estabilidade do C no solo depende principalmente de proteção física e química, não de recalcitrância molecular." },
    ],
  },
  {
    id: "human", title: "Impacto Humano e Conservação", sub: "Extinção, fragmentação, mudanças climáticas e soluções",
    diff: "Aplicado", sim: null, color: "#993C1D", bg: "#FAECE7", icon: "🏭",
    theory: [
      { h: "A Sexta Extinção em Massa", p: "Estamos vivendo a sexta extinção em massa da história da Terra, e a primeira causada por uma única espécie. Taxas de extinção atuais: 100–1.000x acima da taxa de fundo natural, com ~1 milhão de espécies ameaçadas.\n\nPrincipais ameaças (HIPPO):\n• Habitat loss: destruição e fragmentação (maior driver global)\n• Invasive species: espécies exóticas invasoras\n• Pollution: poluição química, sonora e luminosa\n• Population growth/overexploitation: sobreexplotação\n• Overheating (climate change): mudanças climáticas" },
      { h: "Fragmentação e Biogeografia de Ilhas", p: "A fragmentação aplica os princípios da Teoria de Biogeografia de Ilhas (MacArthur & Wilson, 1967):\n\n• Fragmentos menores suportam menos espécies (relação S-A: S = cA^z)\n• Efeito de borda: condições distintas do interior\n• Populações pequenas são vulneráveis à estocasticidade demográfica e à depressão endogâmica\n• Corredores ecológicos permitem movimento entre fragmentos: estratégia central de conservação de paisagens" },
      { h: "Mudanças Climáticas e Ecossistemas", p: "O aquecimento global modifica ecossistemas:\n\n• Fenologia: floração e migração mais precoces. Mismatch entre pico de larvas de insetos e chegada de aves migratórias.\n• Distribuição de espécies: deslocamento de ~17 km/década em direção aos polos.\n• Tipping points:\n  – Colapso da floresta amazônica (~40% desmatamento é o limiar; já chegamos a ~20%)\n  – Degelo de Groenlândia\n  – Desestabilização de clathrates de metano" },
      { h: "Soluções Baseadas na Natureza", p: "Soluções Baseadas na Natureza (SBN) usam ecossistemas para enfrentar desafios socioambientais:\n\n• Restauração ecológica: Acordo Kunming-Montreal (COP15, 2022) — restaurar 30% de ecossistemas degradados até 2030\n• Reflorestamento: potencial teórico de ~200 Pg C, mas monocultura ≠ floresta nativa\n• PSE e REDD+: remuneração à conservação florestal nos países em desenvolvimento\n• Rewilding: reintrodução de espécies-chave. Lobos em Yellowstone restauraram vegetação ripária e morfologia de rios (Ripple & Beschta, 2012)" },
    ],
  },
  {
    id: "modeling", title: "Modelagem de Ecossistemas", sub: "EDOs, modelos compartimentais e análise de sistemas",
    diff: "Avançado", sim: "lotka", color: "#534AB7", bg: "#EEEDFE", icon: "📐",
    theory: [
      { h: "Por que Modelar Ecossistemas?", p: "Modelos são simplificações intencionais criadas para:\n• Testar hipóteses quando experimentos reais são inviáveis ou antiéticos\n• Prever respostas a perturbações e cenários futuros\n• Identificar variáveis críticas via análise de sensibilidade\n• Comunicar conhecimento de forma precisa e quantitativa\n• Guiar monitoramento e coleta de dados\n\nBox (1976): 'All models are wrong, but some are useful.' A escolha do modelo depende da questão científica." },
      { h: "Modelos Compartimentais", p: "O framework compartimental organiza o ecossistema em reservatórios conectados por fluxos descritos por EDOs. Exemplo — modelo de C do solo (tipo CENTURY):\n\ndC_litter/dt = NPP − k₁·C_litter\ndC_active/dt = k₁·C_litter − k₂·C_active\ndC_slow/dt = f·k₂·C_active − k₃·C_slow\ndC_passive/dt = g·k₃·C_slow − k₄·C_passive\n\nOs parâmetros kᵢ respondem à temperatura via Arrhenius e à umidade via função de atenuação." },
      { h: "Análise de Sensibilidade e Incerteza", p: "Métodos de análise de sensibilidade:\n• One-at-a-time (OAT): simples, ignora interações entre parâmetros\n• Morris screening: identifica os parâmetros mais influentes eficientemente\n• Análise de Sobol: decompõe a variância do output em contribuições de primeira e segunda ordem — padrão em modelagem de ecossistemas\n\nPropagação de incerteza via Monte Carlo: gera distribuições para cada parâmetro e propaga ao output → distribuição de probabilidade das previsões." },
      { h: "Pontos de Inflexão e Estados Alternativos", p: "Ecossistemas exibem comportamentos não-lineares fundamentais:\n\nEstados alternativos estáveis: lago oligotrófico ↔ eutrófico; floresta tropical ↔ savana. Uma vez no estado degradado, é necessária perturbação muito maior para reverter (histerese).\n\nDetecção de tipping points: critical slowing down — antes de uma transição, o sistema leva mais tempo para se recuperar de pequenas perturbações.\n\nComportamento caótico: equação logística com r > 3,57 — sensibilidade extrema a condições iniciais." },
    ],
  },
];

// ─── FUNÇÃO CENTRAL: CHAMADA À API LOCAL ────────────────────────────────────
async function callClaude(body) {
  const res = await fetch("/api/claude", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  return res.json();
}

// ─── SIMULAÇÃO: LOTKA-VOLTERRA ───────────────────────────────────────────────
function LVSim() {
  const [p, setP] = useState({ r: 0.6, alpha: 0.02, beta: 0.008, q: 0.3 });
  const [data, setData] = useState([{ t: 0, N: 80, P: 10 }]);
  const [running, setRunning] = useState(false);
  const iref = useRef(null);

  useEffect(() => {
    if (running) {
      iref.current = setInterval(() => {
        setData(prev => {
          if (prev.length >= 600) { setRunning(false); return prev; }
          const l = prev[prev.length - 1];
          const dt = 0.1;
          const dN = p.r * l.N - p.alpha * l.N * l.P;
          const dP = p.beta * l.N * l.P - p.q * l.P;
          const N = Math.max(0.1, l.N + dN * dt);
          const P = Math.max(0.01, l.P + dP * dt);
          if (!isFinite(N) || !isFinite(P)) return prev;
          return [...prev, { t: +(l.t + dt).toFixed(1), N: +N.toFixed(2), P: +P.toFixed(2) }];
        });
      }, 25);
    } else clearInterval(iref.current);
    return () => clearInterval(iref.current);
  }, [running, p]);

  const reset = () => { setData([{ t: 0, N: 80, P: 10 }]); setRunning(false); };

  const W = 560, H = 180;
  const maxN = Math.max(...data.map(d => d.N), 1);
  const maxP = Math.max(...data.map(d => d.P), 1);
  const maxT = Math.max(...data.map(d => d.t), 1);
  const sx = t => (t / maxT) * (W - 40) + 20;
  const syN = n => H - 8 - (n / (maxN * 1.15)) * (H - 20);
  const syP = pp => H - 8 - (pp / (maxP * 1.15)) * (H - 20);
  const pathN = data.map((d, i) => `${i === 0 ? "M" : "L"}${sx(d.t)},${syN(d.N)}`).join(" ");
  const pathP = data.map((d, i) => `${i === 0 ? "M" : "L"}${sx(d.t)},${syP(d.P)}`).join(" ");
  const last = data[data.length - 1];

  return (
    <div>
      <p style={{ color: "#666", fontSize: 13, marginBottom: 12 }}>Simulação interativa de predador–presa. Ajuste os parâmetros e observe as oscilações cíclicas em tempo real.</p>
      <svg width="100%" viewBox={`0 0 ${W} ${H}`} style={{ background: "#f8f9fa", borderRadius: 8, border: "1px solid #e0e0e0", display: "block" }}>
        {data.length > 1 && <><path d={pathN} fill="none" stroke="#1D9E75" strokeWidth="2.5" /><path d={pathP} fill="none" stroke="#D85A30" strokeWidth="2.5" /></>}
        <rect x="16" y="8" width="110" height="16" rx="4" fill="white" opacity="0.9" />
        <text x="22" y="20" fill="#1D9E75" fontSize="11" fontWeight="bold">● Presa N: {last.N.toFixed(0)}</text>
        <rect x="134" y="8" width="120" height="16" rx="4" fill="white" opacity="0.9" />
        <text x="140" y="20" fill="#D85A30" fontSize="11" fontWeight="bold">● Predador P: {last.P.toFixed(0)}</text>
      </svg>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px 20px", marginTop: 14 }}>
        {[
          { k: "r", label: "Crescimento da presa (r)", min: 0.1, max: 1.5, step: 0.05 },
          { k: "alpha", label: "Taxa de predação (α)", min: 0.001, max: 0.05, step: 0.001 },
          { k: "beta", label: "Conversão presa→predador (β)", min: 0.001, max: 0.02, step: 0.001 },
          { k: "q", label: "Mortalidade do predador (q)", min: 0.05, max: 0.8, step: 0.05 },
        ].map(({ k, label, min, max, step }) => (
          <div key={k}>
            <label style={{ fontSize: 12, color: "#555", display: "block", marginBottom: 3 }}>{label}: <b>{p[k]}</b></label>
            <input type="range" min={min} max={max} step={step} value={p[k]}
              onChange={e => { setP(pp => ({ ...pp, [k]: +e.target.value })); reset(); }}
              style={{ width: "100%", accentColor: "#534AB7" }} />
          </div>
        ))}
      </div>
      <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
        <button onClick={() => setRunning(r => !r)} style={{ background: running ? "#7f1d1d" : "#14532d", color: "white", border: "none", padding: "8px 18px", borderRadius: 6, cursor: "pointer", fontWeight: 500, fontSize: 14 }}>
          {running ? "⏸ Pausar" : "▶ Rodar"}
        </button>
        <button onClick={reset} style={{ background: "#f1f1f1", color: "#333", border: "1px solid #ddd", padding: "8px 18px", borderRadius: 6, cursor: "pointer", fontSize: 14 }}>
          ↺ Reiniciar
        </button>
      </div>
    </div>
  );
}

// ─── SIMULAÇÃO: PIRÂMIDE DE ENERGIA ─────────────────────────────────────────
function EnergyPyramid() {
  const [eff, setEff] = useState(10);
  const base = 10000;
  const cols = ["#1D9E75", "#639922", "#BA7517", "#D85A30"];
  const labels = ["Produtores", "Herbívoros (1°)", "Carnívoros (2°)", "Carnívoros (3°)"];
  const energies = [base, base * (eff / 100), base * (eff / 100) ** 2, base * (eff / 100) ** 3];

  return (
    <div>
      <p style={{ color: "#666", fontSize: 13, marginBottom: 14 }}>Ajuste a eficiência de transferência entre níveis tróficos e observe como isso afeta a energia disponível em cada nível.</p>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, marginBottom: 20 }}>
        {[...labels].reverse().map((lbl, i) => {
          const idx = labels.length - 1 - i;
          const w = Math.max(8, (energies[idx] / base) * 100);
          return (
            <div key={lbl} style={{ width: `${w}%`, minWidth: 150, background: cols[idx] + "22", border: `2px solid ${cols[idx]}`, borderRadius: 6, padding: "7px 14px", textAlign: "center", transition: "width 0.3s ease" }}>
              <span style={{ color: cols[idx], fontSize: 13, fontWeight: 700 }}>{lbl}</span>
              <span style={{ color: cols[idx], fontSize: 12, marginLeft: 8, opacity: 0.8 }}>
                {energies[idx] < 1 ? energies[idx].toFixed(2) : energies[idx].toFixed(0)} kcal/m²/ano
              </span>
            </div>
          );
        })}
      </div>
      <label style={{ fontSize: 13, color: "#444", fontWeight: 500 }}>
        Eficiência de transferência: <span style={{ color: "#534AB7", fontWeight: 700 }}>{eff}%</span>
      </label>
      <input type="range" min={2} max={25} value={eff} onChange={e => setEff(+e.target.value)}
        style={{ width: "100%", marginTop: 8, accentColor: "#534AB7" }} />
      <p style={{ fontSize: 12, color: "#888", marginTop: 6 }}>
        {eff <= 5 ? "⚠ Muito baixa — típica de endotérmicos com alta atividade metabólica." :
          eff <= 12 ? "✓ Faixa típica para a maioria dos ecossistemas (5–15%)." :
            "📈 Eficiência alta — possível em ectotérmicos ou sistemas com baixo custo de manutenção."}
      </p>
    </div>
  );
}

// ─── ABA QUIZ ────────────────────────────────────────────────────────────────
function QuizTab({ mod, onProgress }) {
  const [qs, setQs] = useState([]);
  const [ans, setAns] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  // Carregar histórico de quiz do localStorage
  const storageKey = `quiz_best_${mod.id}`;
  const [bestScore, setBestScore] = useState(() => {
    try { return parseInt(localStorage.getItem(storageKey) || "0"); } catch { return 0; }
  });

  const gen = async () => {
    setLoading(true); setErr(""); setQs([]); setAns({}); setSubmitted(false);
    try {
      const d = await callClaude({
        model: "claude-sonnet-4-20250514",
        max_tokens: 1000,
        system: 'Você é professor universitário de ecologia. Gere exatamente 4 questões de múltipla escolha em português em formato JSON puro sem markdown, sem texto antes ou depois. Formato exato: {"questions":[{"q":"pergunta aqui","options":["A) opção","B) opção","C) opção","D) opção"],"answer":0}]} sendo answer o índice 0-3 da opção correta. Nível universitário avançado, testando compreensão profunda e aplicação.',
        messages: [{ role: "user", content: `Gere 4 questões avançadas sobre: ${mod.title}. Tópicos: ${mod.theory.map(t => t.h).join(", ")}.` }],
      });
      const txt = d.content.map(b => b.text || "").join("");
      const parsed = JSON.parse(txt.replace(/```json|```/g, "").trim());
      setQs(parsed.questions || []);
    } catch (e) { setErr("Erro ao gerar questões. Tente novamente."); }
    setLoading(false);
  };

  const handleSubmit = () => {
    if (Object.keys(ans).length !== qs.length) return;
    setSubmitted(true);
    const s = qs.filter((q, i) => ans[i] === q.answer).length;
    if (s > bestScore) {
      setBestScore(s);
      try { localStorage.setItem(storageKey, s); } catch {}
    }
    onProgress(mod.id, s, qs.length);
  };

  const score = submitted ? qs.filter((q, i) => ans[i] === q.answer).length : 0;

  return (
    <div>
      {bestScore > 0 && !submitted && (
        <div style={{ background: "#f0fdf4", border: "1px solid #86efac", borderRadius: 8, padding: "8px 14px", marginBottom: 16, fontSize: 13, color: "#166534" }}>
          🏆 Melhor pontuação neste módulo: <b>{bestScore}/4</b>
        </div>
      )}
      {!qs.length && !loading && (
        <div style={{ textAlign: "center", padding: "32px 0" }}>
          <p style={{ color: "#555", marginBottom: 16, lineHeight: 1.6 }}>Quiz de 4 questões gerado por IA com nível universitário avançado sobre <b>{mod.title}</b>.</p>
          <button onClick={gen} style={{ background: "#534AB7", color: "white", border: "none", padding: "10px 28px", borderRadius: 8, cursor: "pointer", fontSize: 15, fontWeight: 500 }}>Gerar quiz</button>
          {err && <p style={{ color: "#c0392b", marginTop: 12, fontSize: 13 }}>{err}</p>}
        </div>
      )}
      {loading && <div style={{ textAlign: "center", padding: 40, color: "#888" }}>⏳ Gerando questões...</div>}
      {qs.length > 0 && (
        <div>
          {qs.map((q, qi) => (
            <div key={qi} style={{ marginBottom: 20, background: "#f8f9fa", borderRadius: 10, padding: 18, border: "1px solid #e0e0e0" }}>
              <p style={{ fontWeight: 600, marginBottom: 12, lineHeight: 1.6, color: "#1a1a1a" }}>{qi + 1}. {q.q}</p>
              <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
                {q.options.map((opt, oi) => {
                  let bg = "white", border = "1px solid #ddd", color = "#333";
                  if (ans[qi] === oi) { bg = "#ede9fc"; border = "2px solid #534AB7"; color = "#3730a3"; }
                  if (submitted && oi === q.answer) { bg = "#d1fae5"; border = "2px solid #059669"; color = "#065f46"; }
                  if (submitted && ans[qi] === oi && oi !== q.answer) { bg = "#fee2e2"; border = "2px solid #dc2626"; color = "#991b1b"; }
                  return (
                    <button key={oi} onClick={() => !submitted && setAns(a => ({ ...a, [qi]: oi }))}
                      style={{ background: bg, border, color, padding: "9px 14px", borderRadius: 7, textAlign: "left", cursor: submitted ? "default" : "pointer", fontSize: 14, lineHeight: 1.5, transition: "all 0.15s", fontFamily: "inherit" }}>
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
          {!submitted && (
            <div style={{ display: "flex", gap: 10 }}>
              <button onClick={handleSubmit}
                style={{ background: Object.keys(ans).length === qs.length ? "#534AB7" : "#ccc", color: "white", border: "none", padding: "10px 22px", borderRadius: 8, cursor: Object.keys(ans).length === qs.length ? "pointer" : "default", fontSize: 14, fontWeight: 500 }}>
                Verificar respostas
              </button>
              <button onClick={gen} style={{ background: "white", color: "#534AB7", border: "1px solid #534AB7", padding: "10px 22px", borderRadius: 8, cursor: "pointer", fontSize: 14 }}>
                Novo quiz
              </button>
            </div>
          )}
          {submitted && (
            <div style={{ background: "#f0fdf4", border: "1px solid #86efac", borderRadius: 10, padding: 24, textAlign: "center" }}>
              <p style={{ fontSize: 28, marginBottom: 6 }}>{score === qs.length ? "🎉" : score >= qs.length / 2 ? "✅" : "📚"}</p>
              <p style={{ fontSize: 20, fontWeight: 700, color: "#1a1a1a" }}>{score}/{qs.length} corretas</p>
              <p style={{ color: "#555", fontSize: 13, marginTop: 6 }}>
                {score === qs.length ? "Excelente domínio do conteúdo!" :
                  score >= qs.length * 0.75 ? "Bom desempenho. Revise os erros." :
                    score >= qs.length / 2 ? "Razoável. Recomendo revisar a teoria antes de repetir." :
                      "Volte à seção de teoria antes de tentar novamente."}
              </p>
              <button onClick={gen} style={{ marginTop: 14, background: "#534AB7", color: "white", border: "none", padding: "9px 22px", borderRadius: 8, cursor: "pointer", fontSize: 14, fontWeight: 500 }}>
                Tentar novamente
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ─── ABA TUTOR ───────────────────────────────────────────────────────────────
function TutorTab({ mod }) {
  const storageKey = `tutor_history_${mod.id}`;

  const [msgs, setMsgs] = useState(() => {
    try { return JSON.parse(localStorage.getItem(storageKey) || "[]"); } catch { return []; }
  });
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const botRef = useRef(null);

  useEffect(() => botRef.current?.scrollIntoView({ behavior: "smooth" }), [msgs]);

  const saveHistory = (newMsgs) => {
    try { localStorage.setItem(storageKey, JSON.stringify(newMsgs.slice(-30))); } catch {}
  };

  const send = async (txt) => {
    const q = txt || input.trim();
    if (!q || loading) return;
    setInput("");
    const next = [...msgs, { role: "user", content: q }];
    setMsgs(next);
    setLoading(true);
    try {
      const d = await callClaude({
        model: "claude-sonnet-4-20250514",
        max_tokens: 1000,
        system: `Você é professor universitário especialista em ecologia, com doutorado e extensa pesquisa de campo. Módulo atual: "${mod.title}" — ${mod.sub}. Responda em português com profundidade de pós-graduação. Use exemplos concretos, mencione pesquisadores e estudos relevantes. Seja preciso cientificamente.`,
        messages: next,
      });
      const reply = d.content.map(b => b.text || "").join("");
      const updated = [...next, { role: "assistant", content: reply }];
      setMsgs(updated);
      saveHistory(updated);
    } catch (e) {
      const updated = [...next, { role: "assistant", content: "Erro na conexão. Tente novamente." }];
      setMsgs(updated);
    }
    setLoading(false);
  };

  const clearHistory = () => {
    setMsgs([]);
    try { localStorage.removeItem(storageKey); } catch {}
  };

  const sugs = [
    `Explique o conceito mais importante de ${mod.title} com profundidade`,
    `Quais os maiores debates científicos atuais sobre este tema?`,
    `Dê um exemplo clássico de pesquisa de campo nesta área`,
    `Como esses conceitos se aplicam ao contexto brasileiro?`,
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", height: 520 }}>
      {msgs.length > 0 && (
        <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 8 }}>
          <button onClick={clearHistory} style={{ background: "none", border: "none", color: "#aaa", cursor: "pointer", fontSize: 12 }}>
            🗑 Limpar histórico
          </button>
        </div>
      )}
      <div style={{ flex: 1, overflowY: "auto", paddingRight: 4, marginBottom: 12 }}>
        {msgs.length === 0 && (
          <div>
            <p style={{ color: "#666", fontSize: 13, marginBottom: 12 }}>
              Tire dúvidas, aprofunde conceitos ou peça exemplos. Tutor especializado em <b>{mod.title}</b>.
              <span style={{ color: "#aaa", fontSize: 11, display: "block", marginTop: 4 }}>
                💾 Histórico salvo automaticamente no seu navegador.
              </span>
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {sugs.map((s, i) => (
                <button key={i} onClick={() => send(s)}
                  style={{ background: "white", border: "1px solid #e0e0e0", color: "#444", padding: "9px 14px", borderRadius: 8, cursor: "pointer", textAlign: "left", fontSize: 13, lineHeight: 1.5, fontFamily: "inherit" }}>
                  {s} →
                </button>
              ))}
            </div>
          </div>
        )}
        {msgs.map((m, i) => (
          <div key={i} style={{ display: "flex", justifyContent: m.role === "user" ? "flex-end" : "flex-start", marginBottom: 10 }}>
            <div style={{ maxWidth: "85%", background: m.role === "user" ? "#ede9fc" : "#f4f4f4", border: `1px solid ${m.role === "user" ? "#c4b5fd" : "#e0e0e0"}`, padding: "10px 14px", borderRadius: 10, fontSize: 14, lineHeight: 1.75, whiteSpace: "pre-wrap", color: "#1a1a1a" }}>
              {m.content}
            </div>
          </div>
        ))}
        {loading && (
          <div style={{ display: "flex", justifyContent: "flex-start", marginBottom: 10 }}>
            <div style={{ background: "#f4f4f4", border: "1px solid #e0e0e0", padding: "10px 14px", borderRadius: 10, fontSize: 14, color: "#888" }}>● ● ●</div>
          </div>
        )}
        <div ref={botRef} />
      </div>
      <div style={{ display: "flex", gap: 8 }}>
        <input value={input} onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && !e.shiftKey && send()}
          placeholder="Faça uma pergunta..."
          style={{ flex: 1, border: "1px solid #ddd", borderRadius: 8, padding: "10px 14px", fontSize: 14, outline: "none", fontFamily: "inherit" }} />
        <button onClick={() => send()} disabled={loading || !input.trim()}
          style={{ background: "#534AB7", color: "white", border: "none", padding: "10px 18px", borderRadius: 8, cursor: loading || !input.trim() ? "default" : "pointer", fontSize: 16, opacity: loading || !input.trim() ? 0.5 : 1 }}>
          →
        </button>
      </div>
    </div>
  );
}

// ─── VIEW DO MÓDULO ──────────────────────────────────────────────────────────
function ModuleView({ mod, onBack, onProgress }) {
  const [tab, setTab] = useState("teoria");
  const tabs = [{ id: "teoria", lbl: "📖 Teoria" }, { id: "simulacao", lbl: "🔬 Simulação" }, { id: "quiz", lbl: "✏️ Quiz" }, { id: "tutor", lbl: "🤖 Tutor IA" }];

  return (
    <div style={{ maxWidth: 800, margin: "0 auto", padding: "0 4px" }}>
      <button onClick={onBack} style={{ background: "none", border: "none", color: mod.color, cursor: "pointer", fontSize: 14, marginBottom: 20, padding: 0, fontWeight: 500 }}>
        ← Todos os módulos
      </button>
      <div style={{ display: "flex", alignItems: "flex-start", gap: 14, marginBottom: 20 }}>
        <div style={{ width: 52, height: 52, background: mod.bg, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, flexShrink: 0, border: `2px solid ${mod.color}33` }}>
          {mod.icon}
        </div>
        <div>
          <h1 style={{ fontSize: 20, fontWeight: 700, margin: "0 0 4px", color: mod.color }}>{mod.title}</h1>
          <p style={{ fontSize: 13, color: "#666", margin: "0 0 8px" }}>{mod.sub}</p>
          <span style={{ background: mod.bg, color: mod.color, fontSize: 11, padding: "3px 10px", borderRadius: 20, border: `1px solid ${mod.color}44`, fontWeight: 600 }}>{mod.diff}</span>
        </div>
      </div>
      <div style={{ display: "flex", borderBottom: "2px solid #f0f0f0", marginBottom: 24, gap: 2 }}>
        {tabs.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)}
            style={{ background: "none", border: "none", borderBottom: tab === t.id ? `3px solid ${mod.color}` : "3px solid transparent", color: tab === t.id ? mod.color : "#888", padding: "10px 14px", cursor: "pointer", fontWeight: tab === t.id ? 700 : 400, fontSize: 14, marginBottom: -2, whiteSpace: "nowrap", fontFamily: "inherit" }}>
            {t.lbl}
          </button>
        ))}
      </div>
      {tab === "teoria" && (
        <div>
          {mod.theory.map((s, i) => (
            <div key={i} style={{ marginBottom: 28 }}>
              <h2 style={{ fontSize: 17, fontWeight: 700, color: mod.color, marginBottom: 10 }}>{s.h}</h2>
              <p style={{ lineHeight: 1.85, whiteSpace: "pre-line", color: "#2a2a2a", fontSize: 15, margin: 0 }}>{s.p}</p>
              {i < mod.theory.length - 1 && <hr style={{ border: "none", borderTop: "1px solid #f0f0f0", marginTop: 24 }} />}
            </div>
          ))}
        </div>
      )}
      {tab === "simulacao" && (
        <div style={{ background: "#f8f9fa", borderRadius: 12, padding: 24, border: "1px solid #e0e0e0" }}>
          {(mod.id === "population" || mod.id === "modeling") && <LVSim />}
          {mod.id === "energy" && <EnergyPyramid />}
          {!["population", "modeling", "energy"].includes(mod.id) && (
            <div style={{ textAlign: "center", padding: 32 }}>
              <p style={{ fontSize: 32, marginBottom: 12 }}>🔬</p>
              <p style={{ color: "#555", marginBottom: 6, fontSize: 15 }}>Simulação visual em desenvolvimento</p>
              <p style={{ color: "#888", fontSize: 13 }}>Use o Tutor IA para explorar cenários conceituais guiados sobre <b>{mod.title}</b>.</p>
              <button onClick={() => setTab("tutor")} style={{ marginTop: 16, background: mod.color, color: "white", border: "none", padding: "9px 22px", borderRadius: 8, cursor: "pointer", fontSize: 14, fontWeight: 500 }}>
                Ir para o Tutor IA →
              </button>
            </div>
          )}
        </div>
      )}
      {tab === "quiz" && <QuizTab mod={mod} onProgress={onProgress} />}
      {tab === "tutor" && <TutorTab mod={mod} />}
    </div>
  );
}

// ─── TELA INICIAL ────────────────────────────────────────────────────────────
function HomeScreen({ onSelect, quizProgress }) {
  const total = MODS.length;
  const done = Object.keys(quizProgress).length;

  return (
    <div style={{ maxWidth: 860, margin: "0 auto" }}>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 26, fontWeight: 800, margin: "0 0 6px", color: "#1a1a1a" }}>Ecossistemas</h1>
        <p style={{ color: "#666", fontSize: 14, margin: "0 0 14px" }}>Guia de estudo completo e interativo — nível universitário ao avançado. Teoria, simulações, quizzes e tutor IA em cada módulo.</p>
        <div style={{ background: "#f0f0f0", borderRadius: 8, height: 8, overflow: "hidden" }}>
          <div style={{ background: "#534AB7", width: `${(done / total) * 100}%`, height: "100%", borderRadius: 8, transition: "width 0.4s ease" }} />
        </div>
        <p style={{ fontSize: 12, color: "#888", marginTop: 6 }}>{done}/{total} módulos com quiz feito</p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 12 }}>
        {MODS.map(m => {
          const prog = quizProgress[m.id];
          return (
            <button key={m.id} onClick={() => onSelect(m)}
              style={{ background: "white", border: "1px solid #e0e0e0", borderRadius: 12, padding: 18, textAlign: "left", cursor: "pointer", transition: "all 0.15s", fontFamily: "inherit", position: "relative" }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = m.color; e.currentTarget.style.boxShadow = `0 2px 12px ${m.color}22`; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "#e0e0e0"; e.currentTarget.style.boxShadow = "none"; }}>
              {prog && (
                <div style={{ position: "absolute", top: 12, right: 12, background: prog.score === prog.total ? "#d1fae5" : "#ede9fc", color: prog.score === prog.total ? "#059669" : "#534AB7", fontSize: 11, fontWeight: 700, padding: "2px 7px", borderRadius: 20 }}>
                  {prog.score}/{prog.total}
                </div>
              )}
              <div style={{ width: 40, height: 40, background: m.bg, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, marginBottom: 12 }}>
                {m.icon}
              </div>
              <p style={{ fontSize: 13, fontWeight: 700, color: m.color, margin: "0 0 4px", lineHeight: 1.3 }}>{m.title}</p>
              <p style={{ fontSize: 11, color: "#888", margin: "0 0 10px", lineHeight: 1.5 }}>{m.sub}</p>
              <span style={{ background: m.bg, color: m.color, fontSize: 10, padding: "2px 8px", borderRadius: 20, fontWeight: 700 }}>{m.diff}</span>
            </button>
          );
        })}
      </div>
      <div style={{ marginTop: 20, background: "#f8f9fa", borderRadius: 10, padding: "12px 18px", border: "1px solid #e8e8e8" }}>
        <p style={{ color: "#888", fontSize: 12, margin: 0, textAlign: "center" }}>
          ℹ️ Cada módulo tem teoria aprofundada, simulação interativa, quiz gerado por IA e tutor especializado. O histórico do tutor e pontuações dos quizzes são salvos no seu navegador.
        </p>
      </div>
    </div>
  );
}

// ─── ROOT ────────────────────────────────────────────────────────────────────
export default function EcossistemaApp() {
  const [sel, setSel] = useState(null);
  const [quizProgress, setQuizProgress] = useState(() => {
    try { return JSON.parse(localStorage.getItem("quiz_progress") || "{}"); } catch { return {}; }
  });

  const handleProgress = (moduleId, score, total) => {
    const updated = { ...quizProgress, [moduleId]: { score, total, date: new Date().toISOString() } };
    setQuizProgress(updated);
    try { localStorage.setItem("quiz_progress", JSON.stringify(updated)); } catch {}
  };

  return (
    <div style={{ fontFamily: "system-ui, -apple-system, sans-serif", color: "#1a1a1a", padding: "24px 16px", minHeight: "100vh", background: "white" }}>
      {sel
        ? <ModuleView mod={sel} onBack={() => setSel(null)} onProgress={handleProgress} />
        : <HomeScreen onSelect={setSel} quizProgress={quizProgress} />
      }
    </div>
  );
}

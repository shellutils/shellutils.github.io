/* shell-utils — traduções do site (EN padrão · PT · ES)
   Todas as strings visíveis vivem aqui: interface, terminal do hero,
   explorador do CLI e catálogo. O main.js só consome este dicionário. */
window.SHELL_UTILS_I18N = {
  en: {
    locale: "en-US",
    htmlLang: "en",
    ui: {
      "meta.title": "shell-utils — your terminal, with memory",
      "meta.description": "shell-utils: an educational framework for bash, zsh and fish. 3,779 catalogued entries, one CLI to discover everything without running anything.",
      "nav.cli": "The CLI",
      "nav.catalog": "Catalog",
      "nav.shells": "Shells",
      "nav.security": "Security",
      "aria.lang": "Language",
      "aria.heroTerm": "shell-utils CLI demo",
      "aria.chips": "CLI commands",
      "aria.search": "Search the catalog",
      "aria.filters": "Filter by type",
      "hero.prompt": "$ <b>whoami</b> → the framework that has lived in your terminal for years",
      "hero.title": 'Your terminal,<br />with <span class="hl">memory</span>.<span class="cursor" aria-hidden="true"></span>',
      "hero.sub": "<strong>3,779 catalogued tools</strong> — scripts, aliases, functions, tutorials and themes — for <strong>bash, zsh and fish</strong>, discovered through a single command. Years of learning that refused to evaporate.",
      "hero.install": "Install now",
      "hero.explore": "Explore the CLI",
      "copy": "copy",
      "copied": "copied ✓",
      "stats.1": "catalogued entries<br />with a risk level",
      "stats.2": "documented scripts<br />ready to use",
      "stats.3": "aliases that shorten<br />your day to day",
      "stats.4": "colors in the framework's<br />ANSI palette",
      "stats.5": "commits of history<br />in the repository",
      "cli.title": "One CLI to discover everything. Without running anything.",
      "cli.sub": "Big collections die forgotten. <strong>shell-utils</strong> turns 3,779 entries into a searchable catalog, with a risk level on every item — and a clear contract: <strong>discovering never executes</strong>. Click the commands and see.",
      "cat.cmd": "$ shell-utils search &lt;term&gt;",
      "cat.title": "Search. Find. Only then run.",
      "cat.sub": "Image scripts, interactive tutorials, ASCII themes, Docker help, a spritesheet generator… Try searching a <strong>sample of the catalog</strong>:",
      "cat.placeholder": "sprite, theme, help…",
      "cat.note": "Illustrative sample with real names from the framework. In your terminal, <code>shell-utils catalog</code> lists all <strong>3,779 entries</strong> — and <code>shell-utils show &lt;name&gt;</code> opens the full record before anything runs.",
      "cat.empty": "no entries in the sample — the full catalog has 3,779.",
      "shells.title": "Three shells. One framework. Zero friction.",
      "shells.sub": "Bash, zsh and fish maintained in parallel, with the same scripts, aliases and functions — and a load that <strong>does no network, rewrites no rc and touches no history</strong>.",
      "bash.role": "The universal classic, on any machine.",
      "load.label": "load time",
      "bash.li1": "Deterministic loaders, no side effects",
      "bash.li2": "A broken module is reported by name and skipped",
      "bash.li3": "Stable PATH: reloading never multiplies entries",
      "zsh.role": "Absurd speed, from login to prompt.",
      "zsh.li1": "Completion that never executes what you type",
      "zsh.li2": 'Ghost completion without touching your <span class="mono">.zshrc</span>',
      "zsh.li3": "ASCII theme starts if you configured it",
      "fish.role": "Friendly by nature, powerful inside.",
      "fish.li1": "Twin aliases and functions, generated — not copied by hand",
      "fish.li2": "Same catalog, same CLI, same contract",
      "fish.li3": "Your theme config is the opt-in, as it always was",
      "startup.big": "Clean startup,<br />on principle.",
      "startup.p": "No network, clone or ASCII art unless you ask. If the file <code>~/.config/shell_utils/ascii_themes_select.conf</code> exists, the theme starts — because <strong>your configuration is already the opt-in</strong>. Force it with <code>SHELL_UTILS_ASCII=1</code> or turn it off with <code>=0</code>.",
      "sec.title": "Powerful for you. Predictable for anyone.",
      "sec.sub": "A framework a person — or an AI — can use every day without fear: every command declares what it does, the risk it carries and the exit code it returns.",
      "p1.num": "principle 01",
      "p1.title": "Discovering does not execute",
      "p1.body": "<code>list</code>, <code>search</code> and <code>show</code> only read the catalog. Exploring all 3,779 entries is always safe — nothing runs unless you say so.",
      "p2.num": "principle 02",
      "p2.title": "Destructive requires confirmation",
      "p2.body": "High-risk commands refuse to run without an explicit <code>--yes</code>. The risk level shows on every entry record, before you decide.",
      "p3.num": "principle 03",
      "p3.title": "Machine contract",
      "p3.body": "Pure <code>--json</code> on every command and honest exit codes — <code>0</code> success, <code>1</code> error, <code>2</code> misuse, <code>3</code> refused. Scripts and AI agents consume it without guessing.",
      "p4.num": "principle 04",
      "p4.title": "Your system stays yours",
      "p4.body": "<code>curl</code> stays <code>curl</code>. The framework helpers live under their own names — <code>curl_help</code>, <code>clear_art</code>, <code>reboot_wait</code> — hijacking no command at all.",
      "struct.title": "Your customizations survive any update.",
      "struct.sub": "The architecture that was always right: the framework updates via Git, <strong>what is yours stays untouched</strong>.",
      "struct.termTitle": "persistent structure",
      "struct.termBody": '<span class="dim">~/.shell_utils/</span>              <span class="dim"># the framework (updates via Git)</span>\n<span class="dim">~/.local/share/shell_utils/</span>  <span class="ok"># what is yours (never overwritten)</span>\n├── functions/    <span class="dim"># your functions</span>\n├── variables/    <span class="dim"># your variables</span>\n├── aliases/      <span class="dim"># your aliases</span>\n├── priority/     <span class="dim"># priority loading</span>\n└── scripts/\n    ├── utils/    <span class="dim"># your utilities</span>\n    └── helps/    <span class="dim"># your documentation</span>',
      "persist.title": "Framework first.<br />You on top.",
      "persist.p": "Load order is deterministic: first the framework, then your customizations — which always win on conflict.",
      "persist.li1": "<strong>Fearless updates</strong> — your files are never overwritten",
      "persist.li2": "<strong>Help that grows with you</strong> — create a <code>function.sh</code> in <code>scripts/helps/</code> and <code>help_shell</code> starts listing it",
      "persist.li3": "<strong>Educational inside</strong> — readable FAQs, tutorials and examples: you can learn shell by reading the repository",
      "inst.title": "Install seeing exactly what changes.",
      "inst.sub": "The installer detects your shell, shows the plan before touching any file and never replaces your whole rc — it only adds a marked block, removable at any time.",
      "inst.card1.title": "One command",
      "inst.card1.p": "For anyone who wants the new terminal in under a minute.",
      "inst.doctorComment": "# checks the installation, item by item",
      "inst.card2.title": "Manual, with dry-run",
      "inst.card2.p": "For anyone who prefers to read before trusting. Recommended.",
      "inst.dryComment": "# see what would change, touching nothing",
      "inst.searchComment": "# your first discovery",
      "inst.tip": 'Framework test suite: <strong>27/27</strong> — syntax, CLI contract, install and uninstall in an isolated HOME, loading in all three shells.<br /><span class="mono" style="font-size:13.5px">2.0 is in final testing: the command above installs the current repository version, and the <strong>shell-utils</strong> CLI arrives with it.</span>',
      "final.cmd": '<span class="p">$</span> shell-utils search<br />anything',
      "final.p": "If there is a faster way to do it in the terminal, it is probably already catalogued here — waiting for you to discover it.",
      "final.github": "View on GitHub ↗",
      "final.install": "Install shell-utils",
      "foot.meta": 'Educational framework by Felipe Facundes · GPL-3.0 license · <a href="https://shellutils.github.io/" target="_blank" rel="noopener">shellutils.github.io</a>',
      "foot.cli": "The CLI",
      "foot.catalog": "Catalog",
      "foot.install": "Install",
      "foot.repo": "Repository ↗",
      "foot.download": "Download this site (.tar.gz)"
    },
    scenes: [
      {
        cmd: "shell-utils search sprite",
        out: '<span class="ok">spritesheet-generator</span>  <span class="dim">script · low risk</span>\n<span class="ok">spritesheet-slicer</span>     <span class="dim">script · low risk</span>\n<span class="dim">2 of 3,779 entries · discovering executes nothing</span>'
      },
      {
        cmd: "shell-utils doctor",
        out: '<span class="ok">✓</span> bash / zsh / fish loaders\n<span class="ok">✓</span> stable PATH, no duplicates\n<span class="ok">✓</span> catalog intact: 3,779 entries\n<span class="dim">all good over here.</span>'
      },
      {
        cmd: "shell-utils run reboot_wait",
        out: '<span class="amb">⚠ high risk:</span> this command requires confirmation.\n<span class="dim">run it with</span> --yes <span class="dim">if you really mean it. (exit 3)</span>'
      },
      {
        cmd: "shell-utils search theme --json",
        out: '<span class="dim">[{"name":"ascii-theme-select","type":"theme",\n  "risk":"low","shells":["bash","zsh","fish"]}]</span>'
      }
    ],
    commands: [
      {
        name: "search", usage: "shell-utils search <term> [--json]",
        desc: "Searches name and description across the whole catalog. It is the front door: you discover what exists without running absolutely anything.",
        tags: [{ t: "read-only", safe: true }, { t: "safe", safe: true }],
        out: '<span class="p">$</span> shell-utils search image\n<span class="ok">spritesheet-generator</span>  <span class="dim">script · low risk</span>\n<span class="ok">spritesheet-slicer</span>     <span class="dim">script · low risk</span>\n<span class="ok">android-vector2svg</span>     <span class="dim">script · low risk</span>\n<span class="dim">3 results · no command executed</span>'
      },
      {
        name: "list", usage: "shell-utils list [--type script|alias|function]",
        desc: "Lists the whole catalog or filters it by type. 3,779 entries, each with its declared risk level.",
        tags: [{ t: "read-only", safe: true }, { t: "safe", safe: true }],
        out: '<span class="p">$</span> shell-utils list --type script\n<span class="dim">439 scripts · 2,634 aliases · 706 functions and variables</span>\n<span class="ok">alarm</span>            <span class="dim">low risk</span>\n<span class="ok">ascii-theme-select</span> <span class="dim">low risk</span>\n<span class="ok">password-generate</span>  <span class="dim">low risk</span>\n<span class="dim">… and 436 more</span>'
      },
      {
        name: "show", usage: "shell-utils show <name>",
        desc: "Opens the full record of an entry: what it does, where it lives, which shells it runs on and what the risk is — before any decision.",
        tags: [{ t: "read-only", safe: true }, { t: "safe", safe: true }],
        out: '<span class="p">$</span> shell-utils show spritesheet-slicer\n<span class="ok">spritesheet-slicer</span>\n<span class="dim">slices a spritesheet into individual frames\nusage: -l rows -c columns (or -t COLUMNSxROWS)\nshells: bash · zsh · fish    risk: low</span>'
      },
      {
        name: "run", usage: "shell-utils run <name> [--yes] [args…]",
        desc: "Runs a catalog entry by name. If the risk is high, it refuses without an explicit --yes and returns exit 3 — never runs by accident.",
        tags: [{ t: "executes", safe: false }, { t: "high risk requires --yes", safe: false }],
        out: '<span class="p">$</span> shell-utils run reboot_wait\n<span class="amb">⚠ high risk:</span> confirmation required.\n<span class="dim">nothing was executed. (exit 3)</span>\n<span class="p">$</span> shell-utils run spritesheet-generator ./frames\n<span class="ok">✓</span> spritesheet generated: sheet.png'
      },
      {
        name: "doctor", usage: "shell-utils doctor",
        desc: "Installation diagnostics: loaders, PATH, rc integration, catalog integrity. It says what is right and what is missing, item by item.",
        tags: [{ t: "read-only", safe: true }, { t: "safe", safe: true }],
        out: '<span class="p">$</span> shell-utils doctor\n<span class="ok">✓</span> deterministic bash / zsh / fish loaders\n<span class="ok">✓</span> stable PATH after reload\n<span class="ok">✓</span> no system command hijacked\n<span class="ok">✓</span> catalog: 3,779 intact entries'
      },
      {
        name: "lint", usage: "shell-utils lint",
        desc: "Validates the whole catalog: metadata, declared risk, names that never collide with system commands. Clean across all 3,779 entries.",
        tags: [{ t: "read-only", safe: true }, { t: "safe", safe: true }],
        out: '<span class="p">$</span> shell-utils lint\n<span class="dim">checking 3,779 entries…</span>\n<span class="ok">✓</span> 0 errors · 0 collisions with the system\n<span class="dim">catalog approved.</span>'
      },
      {
        name: "bench", usage: "shell-utils bench",
        desc: "Measures each shell load time with the framework active. No guessing: a number on screen, comparable after every change.",
        tags: [{ t: "read-only", safe: true }, { t: "safe", safe: true }],
        out: '<span class="p">$</span> shell-utils bench\n<span class="dim">bash</span>   <span class="ok">289 ms</span>\n<span class="dim">zsh</span>    <span class="ok">31 ms</span>\n<span class="dim">fish</span>   <span class="ok">486 ms</span>'
      },
      {
        name: "completion", usage: "shell-utils completion <bash|zsh|fish>",
        desc: "Generates CLI completion for your shell. Completing never executes what you typed — TAB is just TAB.",
        tags: [{ t: "generates a file", safe: false }, { t: "safe", safe: true }],
        out: '<span class="p">$</span> shell-utils completion zsh\n<span class="dim"># completion generated for zsh</span>\n<span class="ok">✓</span> commands, flags and catalog names\n<span class="dim">none of your code runs while completing</span>'
      },
      {
        name: "new", usage: "shell-utils new <name>",
        desc: "Creates a new entry already in catalog format, inside your persistent structure — born catalogued, documented and safe from updates.",
        tags: [{ t: "writes to your structure", safe: false }],
        out: '<span class="p">$</span> shell-utils new my-shortcut\n<span class="ok">✓</span> created in ~/.local/share/shell_utils/\n<span class="ok">✓</span> already shows up in shell-utils search\n<span class="dim">framework updates never touch it</span>'
      },
      {
        name: "test", usage: "shell-utils test",
        desc: "Runs the framework suite: syntax, CLI contract, install and uninstall in an isolated HOME, loading in all three shells. 27/27.",
        tags: [{ t: "read-only", safe: true }, { t: "safe", safe: true }],
        out: '<span class="p">$</span> shell-utils test\n<span class="ok">✓</span> bash / zsh / fish syntax\n<span class="ok">✓</span> CLI contract and exit codes\n<span class="ok">✓</span> install / uninstall in an isolated HOME\n<span class="ok">27/27 tests passing</span>'
      }
    ],
    catalogTypes: { all: "all", script: "script", help: "help", theme: "theme" },
    catalogRisks: { baixo: "low risk", medio: "medium risk", alto: "high risk" },
    catalogDesc: [
      "Generates a spritesheet from several images. 100% working, in the author's words.",
      "Slices a spritesheet into individual frames, by rows and columns.",
      "Selects and starts the terminal ASCII theme. Your config is the opt-in.",
      "Lists the help functions and tutorials — including the ones you create.",
      "Quick, interactive tutorial for Docker commands.",
      "curl help without hijacking curl: the system command stays intact.",
      "Clears the screen with ASCII art. The original clear stays clear.",
      "Generates truly strong passwords, from a cryptographic source.",
      "Command-line client for the DeepSeek API.",
      "Converts Android vector drawables to SVG.",
      "Archive extractors, with no command injection.",
      "Reboots with a wait and a warning. High risk: requires --yes to run."
    ]
  },
  pt: {
    locale: "pt-BR",
    htmlLang: "pt-BR",
    ui: {
      "meta.title": "shell-utils — seu terminal, com memória",
      "meta.description": "shell-utils: framework educacional para bash, zsh e fish. 3.779 entradas catalogadas, um CLI para descobrir tudo sem executar nada.",
      "nav.cli": "O CLI",
      "nav.catalog": "Catálogo",
      "nav.shells": "Shells",
      "nav.security": "Segurança",
      "aria.lang": "Idioma",
      "aria.heroTerm": "Demonstração do CLI shell-utils",
      "aria.chips": "Comandos do CLI",
      "aria.search": "Buscar no catálogo",
      "aria.filters": "Filtrar por tipo",
      "hero.prompt": "$ <b>whoami</b> → o framework que mora no seu terminal há anos",
      "hero.title": 'Seu terminal,<br />com <span class="hl">memória</span>.<span class="cursor" aria-hidden="true"></span>',
      "hero.sub": "<strong>3.779 ferramentas catalogadas</strong> — scripts, aliases, funções, tutoriais e temas — para <strong>bash, zsh e fish</strong>, descobertas por um único comando. Anos de aprendizado que se recusaram a evaporar.",
      "hero.install": "Instalar agora",
      "hero.explore": "Explorar o CLI",
      "copy": "copiar",
      "copied": "copiado ✓",
      "stats.1": "entradas catalogadas<br />com nível de risco",
      "stats.2": "scripts documentados<br />e prontos para usar",
      "stats.3": "aliases que encurtam<br />o seu dia a dia",
      "stats.4": "cores na paleta ANSI<br />do framework",
      "stats.5": "commits de história<br />no repositório",
      "cli.title": "Um CLI para descobrir tudo. Sem executar nada.",
      "cli.sub": "Coleções grandes morrem esquecidas. O <strong>shell-utils</strong> transforma 3.779 entradas num catálogo pesquisável, com nível de risco em cada item — e um contrato claro: <strong>descobrir nunca executa</strong>. Clique nos comandos e veja.",
      "cat.cmd": "$ shell-utils search &lt;termo&gt;",
      "cat.title": "Procure. Ache. Só então rode.",
      "cat.sub": "Scripts de imagem, tutoriais interativos, temas ASCII, ajudas de Docker, gerador de spritesheet… Experimente a busca numa <strong>amostra do catálogo</strong>:",
      "cat.placeholder": "sprite, tema, ajuda…",
      "cat.note": "Amostra ilustrativa com nomes reais do framework. No seu terminal, <code>shell-utils catalog</code> lista as <strong>3.779 entradas</strong> — e <code>shell-utils show &lt;nome&gt;</code> abre a ficha completa antes de qualquer execução.",
      "cat.empty": "nenhuma entrada na amostra — no catálogo completo são 3.779.",
      "shells.title": "Três shells. Um framework. Zero atrito.",
      "shells.sub": "Bash, zsh e fish mantidos em paralelo, com os mesmos scripts, aliases e funções — e uma carga que <strong>não faz rede, não reescreve seu rc e não mexe no seu histórico</strong>.",
      "bash.role": "O clássico universal, em qualquer máquina.",
      "load.label": "tempo de carga",
      "bash.li1": "Loaders determinísticos, sem efeitos colaterais",
      "bash.li2": "Módulo quebrado é reportado pelo nome e pulado",
      "bash.li3": "PATH estável: recarregar não multiplica entradas",
      "zsh.role": "Velocidade absurda, do login ao prompt.",
      "zsh.li1": "Completion que nunca executa o que você digita",
      "zsh.li2": 'Ghost completion sem tocar no seu <span class="mono">.zshrc</span>',
      "zsh.li3": "Tema ASCII inicia se você configurou",
      "fish.role": "Amigável por natureza, poderoso por dentro.",
      "fish.li1": "Aliases e funções gêmeos, gerados — não copiados à mão",
      "fish.li2": "Mesmo catálogo, mesmo CLI, mesmo contrato",
      "fish.li3": "Sua config de tema é o opt-in, como sempre foi",
      "startup.big": "Startup limpo,<br />por princípio.",
      "startup.p": "Nada de rede, clone ou arte ASCII sem você pedir. Se o arquivo <code>~/.config/shell_utils/ascii_themes_select.conf</code> existe, o tema inicia — porque <strong>a sua configuração já é o opt-in</strong>. Force com <code>SHELL_UTILS_ASCII=1</code> ou desligue com <code>=0</code>.",
      "sec.title": "Poderoso para você. Previsível para qualquer um.",
      "sec.sub": "Um framework que uma pessoa — ou uma IA — pode usar no dia a dia sem medo: cada comando declara o que faz, o risco que carrega e o código de saída que devolve.",
      "p1.num": "princípio 01",
      "p1.title": "Descobrir não executa",
      "p1.body": "<code>list</code>, <code>search</code> e <code>show</code> só leem o catálogo. Explorar as 3.779 entradas é sempre seguro — nada roda sem você mandar.",
      "p2.num": "princípio 02",
      "p2.title": "Destrutivo exige confirmação",
      "p2.body": "Comandos de risco alto recusam rodar sem <code>--yes</code> explícito. O nível de risco aparece na ficha de cada entrada, antes da decisão.",
      "p3.num": "princípio 03",
      "p3.title": "Contrato de máquina",
      "p3.body": "<code>--json</code> puro em todo comando e exit codes honestos — <code>0</code> sucesso, <code>1</code> erro, <code>2</code> uso incorreto, <code>3</code> recusado. Scripts e agentes de IA consomem sem adivinhar.",
      "p4.num": "princípio 04",
      "p4.title": "Seu sistema continua seu",
      "p4.body": "<code>curl</code> continua sendo <code>curl</code>. As ajudas do framework vivem em nomes próprios — <code>curl_help</code>, <code>clear_art</code>, <code>reboot_wait</code> — sem sequestrar comando nenhum.",
      "struct.title": "Suas customizações sobrevivem a qualquer update.",
      "struct.sub": "A arquitetura que sempre esteve certa: o framework atualiza via Git, <strong>o que é seu fica intocado</strong>.",
      "struct.termTitle": "estrutura persistente",
      "struct.termBody": '<span class="dim">~/.shell_utils/</span>              <span class="dim"># o framework (atualiza via Git)</span>\n<span class="dim">~/.local/share/shell_utils/</span>  <span class="ok"># o que é seu (nunca sobrescrito)</span>\n├── functions/    <span class="dim"># suas funções</span>\n├── variables/    <span class="dim"># suas variáveis</span>\n├── aliases/      <span class="dim"># seus aliases</span>\n├── priority/     <span class="dim"># carga prioritária</span>\n└── scripts/\n    ├── utils/    <span class="dim"># seus utilitários</span>\n    └── helps/    <span class="dim"># sua documentação</span>',
      "persist.title": "Framework primeiro.<br />Você por cima.",
      "persist.p": "A ordem de carga é determinística: primeiro o framework, depois as suas customizações — que sempre vencem em caso de conflito.",
      "persist.li1": "<strong>Updates sem medo</strong> — seus arquivos nunca são sobrescritos",
      "persist.li2": "<strong>Ajuda que cresce com você</strong> — crie um <code>function.sh</code> em <code>scripts/helps/</code> e o <code>help_shell</code> passa a listá-lo",
      "persist.li3": "<strong>Educacional por dentro</strong> — FAQs, tutoriais e exemplos legíveis: dá para aprender shell lendo o repositório",
      "inst.title": "Instale vendo exatamente o que muda.",
      "inst.sub": "O instalador detecta seu shell, mostra o plano antes de tocar em qualquer arquivo e nunca substitui seu rc inteiro — só adiciona um bloco marcado, removível a qualquer hora.",
      "inst.card1.title": "Um comando",
      "inst.card1.p": "Para quem quer o terminal novo em menos de um minuto.",
      "inst.doctorComment": "# confere a instalação, item a item",
      "inst.card2.title": "Manual, com dry-run",
      "inst.card2.p": "Para quem prefere ler antes de confiar. Recomendado.",
      "inst.dryComment": "# vê o que mudaria, sem tocar em nada",
      "inst.searchComment": "# sua primeira descoberta",
      "inst.tip": 'Suíte de testes do framework: <strong>27/27</strong> — sintaxe, contrato do CLI, instalação e desinstalação em HOME isolado, carga nos três shells.<br /><span class="mono" style="font-size:13.5px">A 2.0 está em testes finais: o comando acima instala a versão atual do repositório, e o CLI <strong>shell-utils</strong> chega com ela.</span>',
      "final.cmd": '<span class="p">$</span> shell-utils search<br />qualquer-coisa',
      "final.p": "Se existe um jeito mais rápido de fazer no terminal, provavelmente ele já está catalogado aqui — esperando você descobrir.",
      "final.github": "Ver no GitHub ↗",
      "final.install": "Instalar o shell-utils",
      "foot.meta": 'Framework educacional de Felipe Facundes · Licença GPL-3.0 · <a href="https://shellutils.github.io/" target="_blank" rel="noopener">shellutils.github.io</a>',
      "foot.cli": "O CLI",
      "foot.catalog": "Catálogo",
      "foot.install": "Instalar",
      "foot.repo": "Repositório ↗",
      "foot.download": "Baixar este site (.tar.gz)"
    },
    scenes: [
      {
        cmd: "shell-utils search sprite",
        out: '<span class="ok">spritesheet-generator</span>  <span class="dim">script · risco baixo</span>\n<span class="ok">spritesheet-slicer</span>     <span class="dim">script · risco baixo</span>\n<span class="dim">2 de 3.779 entradas · descobrir não executa nada</span>'
      },
      {
        cmd: "shell-utils doctor",
        out: '<span class="ok">✓</span> loaders bash / zsh / fish\n<span class="ok">✓</span> PATH estável, sem duplicatas\n<span class="ok">✓</span> catálogo íntegro: 3.779 entradas\n<span class="dim">tudo certo por aqui.</span>'
      },
      {
        cmd: "shell-utils run reboot_wait",
        out: '<span class="amb">⚠ risco alto:</span> este comando exige confirmação.\n<span class="dim">rode com</span> --yes <span class="dim">se for isso mesmo. (exit 3)</span>'
      },
      {
        cmd: "shell-utils search tema --json",
        out: '<span class="dim">[{"nome":"ascii-theme-select","tipo":"tema",\n  "risco":"baixo","shells":["bash","zsh","fish"]}]</span>'
      }
    ],
    commands: [
      {
        name: "search", usage: "shell-utils search <termo> [--json]",
        desc: "Busca por nome e descrição em todo o catálogo. É a porta de entrada: você descobre o que existe sem rodar absolutamente nada.",
        tags: [{ t: "somente leitura", safe: true }, { t: "seguro", safe: true }],
        out: '<span class="p">$</span> shell-utils search imagem\n<span class="ok">spritesheet-generator</span>  <span class="dim">script · risco baixo</span>\n<span class="ok">spritesheet-slicer</span>     <span class="dim">script · risco baixo</span>\n<span class="ok">android-vector2svg</span>     <span class="dim">script · risco baixo</span>\n<span class="dim">3 resultados · nenhum comando executado</span>'
      },
      {
        name: "list", usage: "shell-utils list [--tipo script|alias|funcao]",
        desc: "Lista o catálogo inteiro ou filtrado por tipo. 3.779 entradas, cada uma com seu nível de risco declarado.",
        tags: [{ t: "somente leitura", safe: true }, { t: "seguro", safe: true }],
        out: '<span class="p">$</span> shell-utils list --tipo script\n<span class="dim">439 scripts · 2.634 aliases · 706 funções e variáveis</span>\n<span class="ok">alarm</span>            <span class="dim">risco baixo</span>\n<span class="ok">ascii-theme-select</span> <span class="dim">risco baixo</span>\n<span class="ok">password-generate</span>  <span class="dim">risco baixo</span>\n<span class="dim">… e mais 436</span>'
      },
      {
        name: "show", usage: "shell-utils show <nome>",
        desc: "Abre a ficha completa de uma entrada: o que faz, onde vive, em quais shells roda e qual o risco — antes de qualquer decisão.",
        tags: [{ t: "somente leitura", safe: true }, { t: "seguro", safe: true }],
        out: '<span class="p">$</span> shell-utils show spritesheet-slicer\n<span class="ok">spritesheet-slicer</span>\n<span class="dim">fatia uma spritesheet em frames individuais\nuso: -l linhas -c colunas (ou -t COLUNASxLINHAS)\nshells: bash · zsh · fish    risco: baixo</span>'
      },
      {
        name: "run", usage: "shell-utils run <nome> [--yes] [args…]",
        desc: "Executa uma entrada do catálogo pelo nome. Se o risco for alto, recusa sem --yes explícito e devolve exit 3 — nunca executa por acidente.",
        tags: [{ t: "executa", safe: false }, { t: "risco alto exige --yes", safe: false }],
        out: '<span class="p">$</span> shell-utils run reboot_wait\n<span class="amb">⚠ risco alto:</span> confirmação necessária.\n<span class="dim">nada foi executado. (exit 3)</span>\n<span class="p">$</span> shell-utils run spritesheet-generator ./frames\n<span class="ok">✓</span> spritesheet gerada: sheet.png'
      },
      {
        name: "doctor", usage: "shell-utils doctor",
        desc: "Diagnóstico da instalação: loaders, PATH, integração com o rc, integridade do catálogo. Diz o que está certo e o que falta, item a item.",
        tags: [{ t: "somente leitura", safe: true }, { t: "seguro", safe: true }],
        out: '<span class="p">$</span> shell-utils doctor\n<span class="ok">✓</span> loaders bash / zsh / fish determinísticos\n<span class="ok">✓</span> PATH estável após recarga\n<span class="ok">✓</span> nenhum comando do sistema sequestrado\n<span class="ok">✓</span> catálogo: 3.779 entradas íntegras'
      },
      {
        name: "lint", usage: "shell-utils lint",
        desc: "Valida o catálogo inteiro: metadados, risco declarado, nomes que não colidem com comandos do sistema. Limpo nas 3.779 entradas.",
        tags: [{ t: "somente leitura", safe: true }, { t: "seguro", safe: true }],
        out: '<span class="p">$</span> shell-utils lint\n<span class="dim">verificando 3.779 entradas…</span>\n<span class="ok">✓</span> 0 erros · 0 colisões com o sistema\n<span class="dim">catálogo aprovado.</span>'
      },
      {
        name: "bench", usage: "shell-utils bench",
        desc: "Mede o tempo de carga de cada shell com o framework ativo. Sem achismo: número na tela, comparável a cada mudança.",
        tags: [{ t: "somente leitura", safe: true }, { t: "seguro", safe: true }],
        out: '<span class="p">$</span> shell-utils bench\n<span class="dim">bash</span>   <span class="ok">289 ms</span>\n<span class="dim">zsh</span>    <span class="ok">31 ms</span>\n<span class="dim">fish</span>   <span class="ok">486 ms</span>'
      },
      {
        name: "completion", usage: "shell-utils completion <bash|zsh|fish>",
        desc: "Gera o completion do CLI para o seu shell. Completar nunca executa o que você digitou — TAB é só TAB.",
        tags: [{ t: "gera arquivo", safe: false }, { t: "seguro", safe: true }],
        out: '<span class="p">$</span> shell-utils completion zsh\n<span class="dim"># completion gerado para zsh</span>\n<span class="ok">✓</span> comandos, flags e nomes do catálogo\n<span class="dim">nenhum código seu é executado ao completar</span>'
      },
      {
        name: "new", usage: "shell-utils new <nome>",
        desc: "Cria uma entrada nova já no formato do catálogo, na sua estrutura persistente — nasce catalogada, documentada e a salvo de updates.",
        tags: [{ t: "escreve na sua estrutura", safe: false }],
        out: '<span class="p">$</span> shell-utils new meu-atalho\n<span class="ok">✓</span> criado em ~/.local/share/shell_utils/\n<span class="ok">✓</span> já aparece em shell-utils search\n<span class="dim">updates do framework não tocam nele</span>'
      },
      {
        name: "test", usage: "shell-utils test",
        desc: "Roda a suíte do framework: sintaxe, contrato do CLI, instalação e desinstalação em HOME isolado, carga nos três shells. 27/27.",
        tags: [{ t: "somente leitura", safe: true }, { t: "seguro", safe: true }],
        out: '<span class="p">$</span> shell-utils test\n<span class="ok">✓</span> sintaxe bash / zsh / fish\n<span class="ok">✓</span> contrato do CLI e exit codes\n<span class="ok">✓</span> install / uninstall em HOME isolado\n<span class="ok">27/27 testes passando</span>'
      }
    ],
    catalogTypes: { all: "todos", script: "script", help: "ajuda", theme: "tema" },
    catalogRisks: { baixo: "risco baixo", medio: "risco médio", alto: "risco alto" },
    catalogDesc: [
      "Gera uma spritesheet a partir de várias imagens. 100% funcional, palavras do autor.",
      "Fatia uma spritesheet em frames individuais, por linhas e colunas.",
      "Seleciona e inicia o tema ASCII do terminal. Sua config é o opt-in.",
      "Lista as funções de ajuda e tutoriais — incluindo as que você criar.",
      "Tutorial rápido e interativo dos comandos do Docker.",
      "Ajuda do curl sem sequestrar o curl: o comando do sistema fica intacto.",
      "Limpa a tela com arte ASCII. O clear original continua sendo clear.",
      "Gera senhas fortes de verdade, com fonte criptográfica.",
      "Cliente de linha de comando para a API do DeepSeek.",
      "Converte vector drawables do Android para SVG.",
      "Extratores de arquivos compactados, sem injeção de comando.",
      "Reinicia com espera e aviso. Risco alto: exige --yes para rodar."
    ]
  },
  es: {
    locale: "es-ES",
    htmlLang: "es",
    ui: {
      "meta.title": "shell-utils — tu terminal, con memoria",
      "meta.description": "shell-utils: framework educativo para bash, zsh y fish. 3.779 entradas catalogadas, un CLI para descubrirlo todo sin ejecutar nada.",
      "nav.cli": "El CLI",
      "nav.catalog": "Catálogo",
      "nav.shells": "Shells",
      "nav.security": "Seguridad",
      "aria.lang": "Idioma",
      "aria.heroTerm": "Demostración del CLI shell-utils",
      "aria.chips": "Comandos del CLI",
      "aria.search": "Buscar en el catálogo",
      "aria.filters": "Filtrar por tipo",
      "hero.prompt": "$ <b>whoami</b> → el framework que vive en tu terminal desde hace años",
      "hero.title": 'Tu terminal,<br />con <span class="hl">memoria</span>.<span class="cursor" aria-hidden="true"></span>',
      "hero.sub": "<strong>3.779 herramientas catalogadas</strong> — scripts, aliases, funciones, tutoriales y temas — para <strong>bash, zsh y fish</strong>, descubiertas con un solo comando. Años de aprendizaje que se negaron a evaporarse.",
      "hero.install": "Instalar ahora",
      "hero.explore": "Explorar el CLI",
      "copy": "copiar",
      "copied": "copiado ✓",
      "stats.1": "entradas catalogadas<br />con nivel de riesgo",
      "stats.2": "scripts documentados<br />y listos para usar",
      "stats.3": "aliases que acortan<br />tu día a día",
      "stats.4": "colores en la paleta ANSI<br />del framework",
      "stats.5": "commits de historia<br />en el repositorio",
      "cli.title": "Un CLI para descubrirlo todo. Sin ejecutar nada.",
      "cli.sub": "Las colecciones grandes mueren olvidadas. <strong>shell-utils</strong> convierte 3.779 entradas en un catálogo con búsqueda, con nivel de riesgo en cada elemento — y un contrato claro: <strong>descubrir nunca ejecuta</strong>. Haz clic en los comandos y mira.",
      "cat.cmd": "$ shell-utils search &lt;término&gt;",
      "cat.title": "Busca. Encuentra. Solo entonces ejecuta.",
      "cat.sub": "Scripts de imagen, tutoriales interactivos, temas ASCII, ayudas de Docker, generador de spritesheet… Prueba la búsqueda en una <strong>muestra del catálogo</strong>:",
      "cat.placeholder": "sprite, tema, ayuda…",
      "cat.note": "Muestra ilustrativa con nombres reales del framework. En tu terminal, <code>shell-utils catalog</code> lista las <strong>3.779 entradas</strong> — y <code>shell-utils show &lt;nombre&gt;</code> abre la ficha completa antes de cualquier ejecución.",
      "cat.empty": "ninguna entrada en la muestra — el catálogo completo tiene 3.779.",
      "shells.title": "Tres shells. Un framework. Cero fricción.",
      "shells.sub": "Bash, zsh y fish mantenidos en paralelo, con los mismos scripts, aliases y funciones — y una carga que <strong>no hace red, no reescribe tu rc y no toca tu historial</strong>.",
      "bash.role": "El clásico universal, en cualquier máquina.",
      "load.label": "tiempo de carga",
      "bash.li1": "Loaders deterministas, sin efectos secundarios",
      "bash.li2": "Un módulo roto se reporta por su nombre y se salta",
      "bash.li3": "PATH estable: recargar nunca multiplica entradas",
      "zsh.role": "Velocidad absurda, del login al prompt.",
      "zsh.li1": "Completado que nunca ejecuta lo que escribes",
      "zsh.li2": 'Ghost completion sin tocar tu <span class="mono">.zshrc</span>',
      "zsh.li3": "El tema ASCII arranca si lo configuraste",
      "fish.role": "Amable por naturaleza, poderoso por dentro.",
      "fish.li1": "Aliases y funciones gemelos, generados — no copiados a mano",
      "fish.li2": "Mismo catálogo, mismo CLI, mismo contrato",
      "fish.li3": "Tu config de tema es el opt-in, como siempre fue",
      "startup.big": "Arranque limpio,<br />por principio.",
      "startup.p": "Nada de red, clone o arte ASCII sin que lo pidas. Si el archivo <code>~/.config/shell_utils/ascii_themes_select.conf</code> existe, el tema arranca — porque <strong>tu configuración ya es el opt-in</strong>. Fuérzalo con <code>SHELL_UTILS_ASCII=1</code> o apágalo con <code>=0</code>.",
      "sec.title": "Poderoso para ti. Predecible para cualquiera.",
      "sec.sub": "Un framework que una persona — o una IA — puede usar a diario sin miedo: cada comando declara lo que hace, el riesgo que conlleva y el código de salida que devuelve.",
      "p1.num": "principio 01",
      "p1.title": "Descubrir no ejecuta",
      "p1.body": "<code>list</code>, <code>search</code> y <code>show</code> solo leen el catálogo. Explorar las 3.779 entradas siempre es seguro — nada se ejecuta sin que lo ordenes.",
      "p2.num": "principio 02",
      "p2.title": "Lo destructivo exige confirmación",
      "p2.body": "Los comandos de riesgo alto se niegan a ejecutarse sin un <code>--yes</code> explícito. El nivel de riesgo aparece en la ficha de cada entrada, antes de decidir.",
      "p3.num": "principio 03",
      "p3.title": "Contrato de máquina",
      "p3.body": "<code>--json</code> puro en todo comando y exit codes honestos — <code>0</code> éxito, <code>1</code> error, <code>2</code> uso incorrecto, <code>3</code> rechazado. Scripts y agentes de IA lo consumen sin adivinar.",
      "p4.num": "principio 04",
      "p4.title": "Tu sistema sigue siendo tuyo",
      "p4.body": "<code>curl</code> sigue siendo <code>curl</code>. Las ayudas del framework viven con nombres propios — <code>curl_help</code>, <code>clear_art</code>, <code>reboot_wait</code> — sin secuestrar ningún comando.",
      "struct.title": "Tus personalizaciones sobreviven a cualquier actualización.",
      "struct.sub": "La arquitectura que siempre estuvo bien: el framework se actualiza vía Git, <strong>lo tuyo queda intacto</strong>.",
      "struct.termTitle": "estructura persistente",
      "struct.termBody": '<span class="dim">~/.shell_utils/</span>              <span class="dim"># el framework (se actualiza vía Git)</span>\n<span class="dim">~/.local/share/shell_utils/</span>  <span class="ok"># lo tuyo (nunca se sobrescribe)</span>\n├── functions/    <span class="dim"># tus funciones</span>\n├── variables/    <span class="dim"># tus variables</span>\n├── aliases/      <span class="dim"># tus aliases</span>\n├── priority/     <span class="dim"># carga prioritaria</span>\n└── scripts/\n    ├── utils/    <span class="dim"># tus utilidades</span>\n    └── helps/    <span class="dim"># tu documentación</span>',
      "persist.title": "Framework primero.<br />Tú por encima.",
      "persist.p": "El orden de carga es determinista: primero el framework, después tus personalizaciones — que siempre ganan en caso de conflicto.",
      "persist.li1": "<strong>Actualizaciones sin miedo</strong> — tus archivos nunca se sobrescriben",
      "persist.li2": "<strong>Ayuda que crece contigo</strong> — crea un <code>function.sh</code> en <code>scripts/helps/</code> y <code>help_shell</code> empezará a listarlo",
      "persist.li3": "<strong>Educativo por dentro</strong> — FAQs, tutoriales y ejemplos legibles: puedes aprender shell leyendo el repositorio",
      "inst.title": "Instala viendo exactamente qué cambia.",
      "inst.sub": "El instalador detecta tu shell, muestra el plan antes de tocar cualquier archivo y nunca reemplaza tu rc entero — solo añade un bloque marcado, eliminable en cualquier momento.",
      "inst.card1.title": "Un comando",
      "inst.card1.p": "Para quien quiere el terminal nuevo en menos de un minuto.",
      "inst.doctorComment": "# comprueba la instalación, elemento a elemento",
      "inst.card2.title": "Manual, con dry-run",
      "inst.card2.p": "Para quien prefiere leer antes de confiar. Recomendado.",
      "inst.dryComment": "# mira qué cambiaría, sin tocar nada",
      "inst.searchComment": "# tu primer descubrimiento",
      "inst.tip": 'Suite de pruebas del framework: <strong>27/27</strong> — sintaxis, contrato del CLI, instalación y desinstalación en un HOME aislado, carga en los tres shells.<br /><span class="mono" style="font-size:13.5px">La 2.0 está en pruebas finales: el comando de arriba instala la versión actual del repositorio, y el CLI <strong>shell-utils</strong> llega con ella.</span>',
      "final.cmd": '<span class="p">$</span> shell-utils search<br />cualquier-cosa',
      "final.p": "Si existe una forma más rápida de hacerlo en el terminal, probablemente ya está catalogada aquí — esperando que la descubras.",
      "final.github": "Ver en GitHub ↗",
      "final.install": "Instalar shell-utils",
      "foot.meta": 'Framework educativo de Felipe Facundes · Licencia GPL-3.0 · <a href="https://shellutils.github.io/" target="_blank" rel="noopener">shellutils.github.io</a>',
      "foot.cli": "El CLI",
      "foot.catalog": "Catálogo",
      "foot.install": "Instalar",
      "foot.repo": "Repositorio ↗",
      "foot.download": "Descargar este sitio (.tar.gz)"
    },
    scenes: [
      {
        cmd: "shell-utils search sprite",
        out: '<span class="ok">spritesheet-generator</span>  <span class="dim">script · riesgo bajo</span>\n<span class="ok">spritesheet-slicer</span>     <span class="dim">script · riesgo bajo</span>\n<span class="dim">2 de 3.779 entradas · descubrir no ejecuta nada</span>'
      },
      {
        cmd: "shell-utils doctor",
        out: '<span class="ok">✓</span> loaders bash / zsh / fish\n<span class="ok">✓</span> PATH estable, sin duplicados\n<span class="ok">✓</span> catálogo íntegro: 3.779 entradas\n<span class="dim">todo bien por aquí.</span>'
      },
      {
        cmd: "shell-utils run reboot_wait",
        out: '<span class="amb">⚠ riesgo alto:</span> este comando exige confirmación.\n<span class="dim">ejecútalo con</span> --yes <span class="dim">si es en serio. (exit 3)</span>'
      },
      {
        cmd: "shell-utils search tema --json",
        out: '<span class="dim">[{"nombre":"ascii-theme-select","tipo":"tema",\n  "riesgo":"bajo","shells":["bash","zsh","fish"]}]</span>'
      }
    ],
    commands: [
      {
        name: "search", usage: "shell-utils search <término> [--json]",
        desc: "Busca por nombre y descripción en todo el catálogo. Es la puerta de entrada: descubres lo que existe sin ejecutar absolutamente nada.",
        tags: [{ t: "solo lectura", safe: true }, { t: "seguro", safe: true }],
        out: '<span class="p">$</span> shell-utils search imagen\n<span class="ok">spritesheet-generator</span>  <span class="dim">script · riesgo bajo</span>\n<span class="ok">spritesheet-slicer</span>     <span class="dim">script · riesgo bajo</span>\n<span class="ok">android-vector2svg</span>     <span class="dim">script · riesgo bajo</span>\n<span class="dim">3 resultados · ningún comando ejecutado</span>'
      },
      {
        name: "list", usage: "shell-utils list [--tipo script|alias|funcion]",
        desc: "Lista el catálogo entero o filtrado por tipo. 3.779 entradas, cada una con su nivel de riesgo declarado.",
        tags: [{ t: "solo lectura", safe: true }, { t: "seguro", safe: true }],
        out: '<span class="p">$</span> shell-utils list --tipo script\n<span class="dim">439 scripts · 2.634 aliases · 706 funciones y variables</span>\n<span class="ok">alarm</span>            <span class="dim">riesgo bajo</span>\n<span class="ok">ascii-theme-select</span> <span class="dim">riesgo bajo</span>\n<span class="ok">password-generate</span>  <span class="dim">riesgo bajo</span>\n<span class="dim">… y 436 más</span>'
      },
      {
        name: "show", usage: "shell-utils show <nombre>",
        desc: "Abre la ficha completa de una entrada: qué hace, dónde vive, en qué shells se ejecuta y cuál es el riesgo — antes de cualquier decisión.",
        tags: [{ t: "solo lectura", safe: true }, { t: "seguro", safe: true }],
        out: '<span class="p">$</span> shell-utils show spritesheet-slicer\n<span class="ok">spritesheet-slicer</span>\n<span class="dim">corta una spritesheet en frames individuales\nuso: -l filas -c columnas (o -t COLUMNASxFILAS)\nshells: bash · zsh · fish    riesgo: bajo</span>'
      },
      {
        name: "run", usage: "shell-utils run <nombre> [--yes] [args…]",
        desc: "Ejecuta una entrada del catálogo por su nombre. Si el riesgo es alto, se niega sin un --yes explícito y devuelve exit 3 — nunca se ejecuta por accidente.",
        tags: [{ t: "ejecuta", safe: false }, { t: "riesgo alto exige --yes", safe: false }],
        out: '<span class="p">$</span> shell-utils run reboot_wait\n<span class="amb">⚠ riesgo alto:</span> confirmación necesaria.\n<span class="dim">no se ejecutó nada. (exit 3)</span>\n<span class="p">$</span> shell-utils run spritesheet-generator ./frames\n<span class="ok">✓</span> spritesheet generada: sheet.png'
      },
      {
        name: "doctor", usage: "shell-utils doctor",
        desc: "Diagnóstico de la instalación: loaders, PATH, integración con el rc, integridad del catálogo. Dice qué está bien y qué falta, elemento a elemento.",
        tags: [{ t: "solo lectura", safe: true }, { t: "seguro", safe: true }],
        out: '<span class="p">$</span> shell-utils doctor\n<span class="ok">✓</span> loaders bash / zsh / fish deterministas\n<span class="ok">✓</span> PATH estable tras recargar\n<span class="ok">✓</span> ningún comando del sistema secuestrado\n<span class="ok">✓</span> catálogo: 3.779 entradas íntegras'
      },
      {
        name: "lint", usage: "shell-utils lint",
        desc: "Valida el catálogo entero: metadatos, riesgo declarado, nombres que no chocan con comandos del sistema. Limpio en las 3.779 entradas.",
        tags: [{ t: "solo lectura", safe: true }, { t: "seguro", safe: true }],
        out: '<span class="p">$</span> shell-utils lint\n<span class="dim">comprobando 3.779 entradas…</span>\n<span class="ok">✓</span> 0 errores · 0 colisiones con el sistema\n<span class="dim">catálogo aprobado.</span>'
      },
      {
        name: "bench", usage: "shell-utils bench",
        desc: "Mide el tiempo de carga de cada shell con el framework activo. Sin suposiciones: un número en pantalla, comparable tras cada cambio.",
        tags: [{ t: "solo lectura", safe: true }, { t: "seguro", safe: true }],
        out: '<span class="p">$</span> shell-utils bench\n<span class="dim">bash</span>   <span class="ok">289 ms</span>\n<span class="dim">zsh</span>    <span class="ok">31 ms</span>\n<span class="dim">fish</span>   <span class="ok">486 ms</span>'
      },
      {
        name: "completion", usage: "shell-utils completion <bash|zsh|fish>",
        desc: "Genera el completado del CLI para tu shell. Completar nunca ejecuta lo que escribiste — TAB es solo TAB.",
        tags: [{ t: "genera un archivo", safe: false }, { t: "seguro", safe: true }],
        out: '<span class="p">$</span> shell-utils completion zsh\n<span class="dim"># completado generado para zsh</span>\n<span class="ok">✓</span> comandos, flags y nombres del catálogo\n<span class="dim">ningún código tuyo se ejecuta al completar</span>'
      },
      {
        name: "new", usage: "shell-utils new <nombre>",
        desc: "Crea una entrada nueva ya en formato de catálogo, en tu estructura persistente — nace catalogada, documentada y a salvo de actualizaciones.",
        tags: [{ t: "escribe en tu estructura", safe: false }],
        out: '<span class="p">$</span> shell-utils new mi-atajo\n<span class="ok">✓</span> creado en ~/.local/share/shell_utils/\n<span class="ok">✓</span> ya aparece en shell-utils search\n<span class="dim">las actualizaciones del framework no lo tocan</span>'
      },
      {
        name: "test", usage: "shell-utils test",
        desc: "Ejecuta la suite del framework: sintaxis, contrato del CLI, instalación y desinstalación en un HOME aislado, carga en los tres shells. 27/27.",
        tags: [{ t: "solo lectura", safe: true }, { t: "seguro", safe: true }],
        out: '<span class="p">$</span> shell-utils test\n<span class="ok">✓</span> sintaxis bash / zsh / fish\n<span class="ok">✓</span> contrato del CLI y exit codes\n<span class="ok">✓</span> install / uninstall en HOME aislado\n<span class="ok">27/27 pruebas pasando</span>'
      }
    ],
    catalogTypes: { all: "todos", script: "script", help: "ayuda", theme: "tema" },
    catalogRisks: { baixo: "riesgo bajo", medio: "riesgo medio", alto: "riesgo alto" },
    catalogDesc: [
      "Genera una spritesheet a partir de varias imágenes. 100% funcional, en palabras del autor.",
      "Corta una spritesheet en frames individuales, por filas y columnas.",
      "Selecciona e inicia el tema ASCII del terminal. Tu config es el opt-in.",
      "Lista las funciones de ayuda y tutoriales — incluidos los que crees.",
      "Tutorial rápido e interactivo de los comandos de Docker.",
      "Ayuda de curl sin secuestrar curl: el comando del sistema queda intacto.",
      "Limpia la pantalla con arte ASCII. El clear original sigue siendo clear.",
      "Genera contraseñas realmente fuertes, con fuente criptográfica.",
      "Cliente de línea de comandos para la API de DeepSeek.",
      "Convierte vector drawables de Android a SVG.",
      "Extractores de archivos comprimidos, sin inyección de comandos.",
      "Reinicia con espera y aviso. Riesgo alto: exige --yes para ejecutarse."
    ]
  }
};

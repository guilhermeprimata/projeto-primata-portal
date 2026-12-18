export const locales = ['pt-BR', 'en-US', 'es-ES', 'ru-RU', 'zh-CN'];

const strings = {
  skip: ['Ir para o catálogo', 'Skip to catalog', 'Ir al catálogo', 'К каталогу', '跳到游戏目录'],
  catalog: ['Catálogo', 'Catalog', 'Catálogo', 'Каталог', '游戏目录'],
  themes: ['Por tema', 'By theme', 'Por temas', 'По темам', '按主题'],
  play: ['Jogar', 'Play', 'Jugar', 'Играть', '开始游戏'],
  heroLabel: ['ESTÚDIO INDEPENDENTE · BRASIL', 'INDIE GAME STUDIO · BRAZIL', 'ESTUDIO INDEPENDIENTE · BRASIL', 'ИНДИ-СТУДИЯ · БРАЗИЛИЯ', '巴西独立游戏工作室'],
  heroFirst: ['IDEIAS FORA', 'THINK OUTSIDE', 'IDEAS FUERA', 'ИДЕИ ВНЕ', '跳出'],
  heroSecond: ['DA CAIXA.', 'THE CABINET.', 'DE LA CAJA.', 'РАМОК.', '框架。'],
  heroText: ['Do resgate de gatinhos à gestão de um império clandestino. Escolha o tipo de problema que você quer arrumar hoje.', 'From rescuing kittens to running an underground empire. Pick the kind of trouble you want today.', 'De rescatar gatitos a dirigir un imperio clandestino. Elige en qué lío quieres meterte hoy.', 'От спасения котят до управления подпольной империей. Выбирайте, в какую передрягу попасть сегодня.', '从救小猫到经营地下帝国。今天想惹哪种麻烦？'],
  arcadeHeroLabel: ['COLEÇÃO DOIS · ACESSO ANTECIPADO', 'COLLECTION TWO · EARLY ACCESS', 'COLECCIÓN DOS · ACCESO ANTICIPADO', 'КОЛЛЕКЦИЯ ДВА · РАННИЙ ДОСТУП', '第二合集 · 抢先体验'],
  arcadeHeroFirst: ['A SEGUNDA', 'THE SECOND', 'LA SEGUNDA', 'ВТОРАЯ', '再来'],
  arcadeHeroSecond: ['FICHA.', 'TOKEN.', 'FICHA.', 'ЖЕТОНКА.', '一局。'],
  arcadeHeroText: ['Os jogos em evolução do Projeto Primata. Jogue as versões atuais e explore o restante do acervo sem sair do portal.', 'Play the latest versions of Projeto Primata’s games in development, then explore the rest of the catalog here.', 'Juega las versiones actuales de los juegos en desarrollo y explora todo el catálogo sin salir del portal.', 'Играйте в свежие версии игр в разработке и просматривайте весь каталог прямо здесь.', '在这里体验开发中的最新版游戏，也可以探索工作室的其他作品。'],
  browse: ['Explorar jogos', 'Explore games', 'Explorar juegos', 'Обзор игр', '探索游戏'],
  random: ['Me surpreenda', 'Surprise me', 'Sorpréndeme', 'Удивите меня', '随机挑选'],
  c2: ['Coleção Dois', 'Collection Two', 'Colección Dos', 'Коллекция два', '第二合集'],
  all: ['Todos', 'All', 'Todos', 'Все', '全部'],
  collectionLabel: ['O ACERVO', 'THE CATALOG', 'EL CATÁLOGO', 'КАТАЛОГ', '游戏库'],
  choose: ['Escolha seu jogo.', 'Pick your game.', 'Elige tu juego.', 'Выберите игру.', '挑个游戏。'],
  sister: ['Visitar portal da Coleção Dois', 'Visit the Collection Two portal', 'Visitar el portal de Colección Dos', 'На портал второй коллекции', '访问第二合集门户'],
  studio: ['Visitar o site do estúdio', 'Visit the studio website', 'Visitar el sitio del estudio', 'На сайт студии', '访问工作室网站'],
  localDesc: ['Simulações, aventuras e experimentos que ainda estão ganhando forma.', 'Simulations, adventures and experiments still taking shape.', 'Simulaciones, aventuras y experimentos que siguen tomando forma.', 'Симуляторы, приключения и эксперименты, которые ещё развиваются.', '仍在不断完善的模拟、冒险与实验作品。'],
  quickDesc: ['Clássicos de navegador. Abriu, jogou, perdeu a noção do tempo.', 'Browser classics. Open one, play, lose track of time.', 'Clásicos de navegador. Ábrelo, juega y pierde la noción del tiempo.', 'Браузерная классика. Открываете игру и теряете счёт времени.', '浏览器经典，点开就玩，不知不觉忘了时间。'],
  capitalDesc: ['Estratégia econômica retrô. O saldo é seu. A cobrança também.', 'Retro economic strategy. The balance is yours. So is the debt.', 'Estrategia económica retro. El saldo es tuyo. La deuda también.', 'Экономическая ретростратегия. Баланс ваш. Долги тоже.', '复古经济策略。余额是你的，债务也是。'],
  early: ['ACESSO ANTECIPADO', 'EARLY ACCESS', 'ACCESO ANTICIPADO', 'РАННИЙ ДОСТУП', '抢先体验'],
  browser: ['NO NAVEGADOR', 'IN BROWSER', 'EN NAVEGADOR', 'В БРАУЗЕРЕ', '浏览器游戏'],
  steamDemo: ['STEAM · DEMO GRÁTIS', 'STEAM · FREE DEMO', 'STEAM · DEMO GRATIS', 'STEAM · БЕСПЛАТНОЕ ДЕМО', 'STEAM · 免费试玩'],
  search: ['Buscar jogos', 'Search games', 'Buscar juegos', 'Поиск игр', '搜索游戏'],
  searchHint: ['Buscar jogos, temas ou estilos', 'Search games, themes or styles', 'Buscar juegos, temas o estilos', 'Игры, темы или стили', '搜索游戏、主题或风格'],
  clear: ['Limpar filtros', 'Clear filters', 'Borrar filtros', 'Сбросить фильтры', '清除筛选'],
  more: ['Ver mais jogos', 'Show more games', 'Ver más juegos', 'Ещё игры', '查看更多'],
  results: ['{n} no acervo', '{n} found', '{n} en el catálogo', 'Найдено: {n}', '找到 {n} 款'],
  empty: ['Nenhum jogo combina com esses filtros.', 'No games match these filters.', 'Ningún juego coincide con estos filtros.', 'Игры по этим фильтрам не найдены.', '没有符合条件的游戏。'],
  curation: ['CURADORIA PRIMATA', 'CURATED BY PRIMATA', 'SELECCIÓN PRIMATA', 'ПОДБОРКИ PRIMATA', 'PRIMATA 精选'],
  moods: ['Qual é a sua hoje?', 'What are you in for?', '¿Qué te apetece hoy?', 'Во что сыграем сегодня?', '今天想玩什么？'],
  moodsText: ['Aqui, um jogo de pesca pode dividir prateleira com um império financeiro. Depende do que você veio buscar.', 'A fishing game can share a shelf with a financial empire. It depends what you came for.', 'Un juego de pesca puede compartir estante con un imperio financiero. Depende de lo que busques.', 'Рыбалка может оказаться на одной полке с финансовой империей. Смотря что вы ищете.', '钓鱼游戏也能和金融帝国摆在同一层。就看你在找什么。'],
  radar: ['MAPA DE INTERESSES', 'MAP YOUR INTERESTS', 'MAPA DE INTERESES', 'КАРТА ИНТЕРЕСОВ', '兴趣地图'],
  cloud: ['Radar de tags', 'Tag radar', 'Radar de etiquetas', 'Радар тегов', '标签雷达'],
  cloudText: ['Mova o mouse pelo painel para agitar as tags. Selecione uma tag para filtrar os jogos.', 'Move the pointer across the panel to stir the tags. Select a tag to filter the games.', 'Mueve el cursor por el panel para animar las etiquetas. Selecciona una etiqueta para filtrar los juegos.', 'Проведите указателем по панели, чтобы теги пришли в движение. Выберите тег, чтобы отфильтровать игры.', '在面板上移动指针，让标签云动起来。选择标签即可筛选游戏。'],
  capitalLabel: ['ESTRATÉGIA ECONÔMICA · STEAM', 'ECONOMIC STRATEGY · STEAM', 'ESTRATEGIA ECONÓMICA · STEAM', 'ЭКОНОМИЧЕСКАЯ СТРАТЕГИЯ · STEAM', '经济策略 · STEAM'],
  capitalText: ['Você começa com uma dívida e 12 cidades onde ela pode piorar. Viaje, negocie e sobreviva aos prazos neste jogo de estratégia econômica retrô.', 'You start with a debt and 12 cities where it can get worse. Travel, trade and survive your deadlines in a retro economic strategy game.', 'Empiezas con una deuda y 12 ciudades donde puede empeorar. Viaja, comercia y sobrevive a los plazos en este juego de estrategia económica retro.', 'Вы начинаете с долгом и 12 городами, где он может вырасти. Путешествуйте, торгуйте и соблюдайте сроки в этой экономической ретростратегии.', '开局背着债，十二座城市都可能让它变得更糟。在复古经济策略游戏中旅行、交易，赶在期限前求生。'],
  wishlist: ['Wishlist na Steam', 'Wishlist on Steam', 'Lista de deseos de Steam', 'В желаемое Steam', '加入 Steam 愿望单'],
  demo: ['Demo grátis', 'Free demo', 'Demo gratis', 'Бесплатное демо', '免费试玩'],
  trailer: ['Trailer oficial na Steam', 'Official trailer on Steam', 'Tráiler oficial en Steam', 'Официальный трейлер в Steam', 'Steam 官方预告片'],
  footer: ['Estúdio independente de jogos para navegador e Steam.', 'Independent games for browsers and Steam.', 'Juegos independientes para navegador y Steam.', 'Независимые игры для браузера и Steam.', '浏览器与 Steam 独立游戏工作室。'],
  newTab: ['Nova aba', 'New tab', 'Nueva pestaña', 'Новая вкладка', '新标签页'],
  fullscreen: ['Tela cheia', 'Fullscreen', 'Pantalla completa', 'На весь экран', '全屏'],
  share: ['Copiar link', 'Copy link', 'Copiar enlace', 'Копировать ссылку', '复制链接'],
  copied: ['Link copiado', 'Link copied', 'Enlace copiado', 'Ссылка скопирована', '链接已复制'],
  close: ['Fechar', 'Close', 'Cerrar', 'Закрыть', '关闭'],
  language: ['Idioma', 'Language', 'Idioma', 'Язык', '语言'],
  ctaSteam: ['Ver na Steam', 'See on Steam', 'Ver en Steam', 'В Steam', '查看 Steam'],
  categoria: ['Origem', 'Source', 'Origen', 'Источник', '来源'],
};

export const translations = (lang) => {
  const index = Math.max(0, locales.indexOf(lang));
  return (key) => strings[key]?.[index] ?? key;
};

export const localized = (values, lang) => values[Math.max(0, locales.indexOf(lang))] || values[0];

const tags = {
  aventura: ['Aventura', 'Adventure', 'Aventura', 'Приключения', '冒险'],
  acao: ['Ação', 'Action', 'Acción', 'Экшен', '动作'],
  simulacao: ['Simulação', 'Simulation', 'Simulación', 'Симуляция', '模拟'],
  estrategia: ['Estratégia', 'Strategy', 'Estrategia', 'Стратегия', '策略'],
  puzzle: ['Quebra-cabeça', 'Puzzle', 'Puzle', 'Головоломки', '解谜'],
  arcade: ['Arcade', 'Arcade', 'Arcade', 'Аркада', '街机'],
  retro: ['Retrô', 'Retro', 'Retro', 'Ретро', '复古'],
  reflexos: ['Reflexos', 'Reflexes', 'Reflejos', 'Реакция', '反应'],
  gerenciamento: ['Gestão', 'Management', 'Gestión', 'Управление', '经营'],
  economia: ['Economia', 'Economy', 'Economía', 'Экономика', '经济'],
  sobrevivencia: ['Sobrevivência', 'Survival', 'Supervivencia', 'Выживание', '生存'],
  espaco: ['Espaço', 'Space', 'Espacio', 'Космос', '太空'],
  agua: ['Mundo aquático', 'Aquatic world', 'Mundo acuático', 'Водный мир', '水世界'],
  bichos: ['Animais', 'Animals', 'Animales', 'Животные', '动物'],
  plataforma: ['Plataforma', 'Platforming', 'Plataformas', 'Платформер', '平台跳跃'],
  voo: ['Pilotagem', 'Piloting', 'Pilotaje', 'Пилотирование', '飞行'],
  urbano: ['Submundo urbano', 'Urban underworld', 'Bajos fondos', 'Городское подполье', '城市地下世界'],
  logica: ['Lógica', 'Logic', 'Lógica', 'Логика', '逻辑'],
  precisao: ['Precisão', 'Precision', 'Precisión', 'Точность', '精准操作'],
  upgrade: ['Upgrades', 'Upgrades', 'Mejoras', 'Улучшения', '升级'],
  pixel: ['Pixel art', 'Pixel art', 'Pixel art', 'Пиксель-арт', '像素美术'],
  procedural: ['Procedural', 'Procedural', 'Procedural', 'Процедурная генерация', '程序生成'],
  corrida: ['Corrida', 'Racing', 'Carreras', 'Гонки', '竞速'],
  casual: ['Sessões curtas', 'Short sessions', 'Partidas cortas', 'Короткие сессии', '短局游戏'],
  defesa: ['Defesa de torres', 'Tower defense', 'Defensa de torres', 'Защита башнями', '塔防'],
  pescaria: ['Pesca magnética', 'Magnet fishing', 'Pesca magnética', 'Магнитная рыбалка', '磁铁钓鱼'],
};

export const tagLabel = (id, lang) => Object.hasOwn(tags, id) ? localized(tags[id], lang) : id;

const tagged = {
  retro: 'neon_rift_88 bob_cant_swim protocyber_cop caramelo_joe motocaos_1997 pixel_bomber pixel_joust idle_trader capital_criminal',
  reflexos: 'neon_rift_88 bob_cant_swim caramelo_joe protocyber_cop psycho_worms survive_ninja_mayhem snowball_avalanche brain_matrix reef_runner neon_pong rift_run corrida click_speed',
  gerenciamento: 'clank peace_and_love ant_battle_fun motocaos_1997 idle_trader capital_criminal',
  economia: 'clank idle_trader capital_criminal',
  sobrevivencia: 'clorochaos bob_cant_swim ant_battle_fun survive_ninja_mayhem guerra_das_faccoes nebula_duel a_recepcionista_linha_4',
  espaco: 'orbital_anomaly alien_threat alien_threat_3d nebula_duel rift_run crystal_xplorer',
  agua: 'clank bob_cant_swim reef_runner',
  bichos: 'peace_and_love bob_cant_swim caramelo_joe ant_battle_fun psycho_worms the_worm gatinhos',
  plataforma: 'neon_rift_88 protocyber_cop',
  voo: 'alien_threat alien_threat_3d hover_heroes_2d hover_heroes_25d hover_heroes_3d iron_delta iron_delta_25d nebula_duel crystal_xplorer atomic_raid',
  urbano: 'caramelo_joe motocaos_1997 pinote capital_criminal a_recepcionista_linha_4',
  logica: 'orbital_anomaly toxic_stench kombo_blocks velha_quantica zen_sudoku hanoi adivinhe forca_neon a_recepcionista_linha_4',
  precisao: 'arqueiro dropworks neon_pong pixel_joust corrida click_speed reef_runner',
  upgrade: 'clank caramelo_joe motocaos_1997 pinote crystal_xplorer idle_trader atomic_raid',
  pixel: 'bob_cant_swim protocyber_cop pixel_bomber pixel_joust idle_trader',
  procedural: 'orbital_anomaly snowball_avalanche hover_heroes_2d hover_heroes_25d hover_heroes_3d atomic_raid',
  corrida: 'pinote motocaos_1997 skate_or_die corrida rift_run',
  casual: 'gatinhos reef_runner neon_pong dropworks pulso_genius adivinhe click_speed forca_neon',
  defesa: 'guerra_das_faccoes ant_battle_fun',
  pescaria: 'clank',
};

export function gameTags(game) {
  return [game.category, ...Object.entries(tagged).filter(([, ids]) => ids.split(' ').includes(game.id)).map(([tag]) => tag)];
}

export const themes = [
  { id: 'plan', ids: 'capital_criminal idle_trader clank ant_battle_fun a_recepcionista_linha_4', name: ['O plano era impecável', 'The plan was flawless', 'El plan era impecable', 'План был идеален', '计划原本完美'], note: ['Dívidas, investimentos e gestão. A coluna de imprevistos é a maior.', 'Debt, investments and management. The contingency column takes up the whole sheet.', 'Deudas, inversiones y gestión. La columna de imprevistos ocupa toda la hoja.', 'Долги, инвестиции и управление. Колонка непредвиденных расходов заняла весь лист.', '债务、投资与经营。意外开支占满了整张表。'] },
  { id: 'animals', ids: 'peace_and_love gatinhos bob_cant_swim caramelo_joe ant_battle_fun the_worm', name: ['Bichos com agenda própria', 'Animals with agendas', 'Animales con agenda propia', 'Животные со своими планами', '各怀心思的小动物'], note: ['Gatos para salvar, cães para acompanhar e formigas com ambição territorial.', 'Kittens to save, dogs to follow and ants with territorial ambitions.', 'Gatitos que rescatar, perros que seguir y hormigas con ambiciones territoriales.', 'Котят спасаем, за псами следуем, муравьи расширяют территорию.', '救猫、跟着狗跑，还有想扩张领地的蚂蚁。'] },
  { id: 'reflex', ids: 'neon_rift_88 protocyber_cop skate_or_die brain_matrix dropworks click_speed neon_pong', name: ['Culpa do controle', 'Blame the controller', 'Culpa del mando', 'Виноват контроллер', '都怪手柄'], note: ['Reflexo e precisão. A desculpa vem grátis.', 'Reflexes and precision. Excuses are free.', 'Reflejos y precisión. Las excusas son gratis.', 'Реакция и точность. Отговорки бесплатны.', '考验反应与精准。借口免费。'] },
  { id: 'space', ids: 'orbital_anomaly alien_threat alien_threat_3d nebula_duel crystal_xplorer', name: ['A Terra já deu', 'Done with Earth', 'La Tierra ya cansa', 'С Землёй хватит', '地球待够了'], note: ['Gravidade, mineração e abdução. Confira a bagagem de mão.', 'Gravity, mining and abductions. Mind your carry-on.', 'Gravedad, minería y abducciones. Revisa el equipaje de mano.', 'Гравитация, добыча и похищения. Проверьте ручную кладь.', '重力、采矿、外星绑架。请看好随身行李。'] },
  { id: 'water', ids: 'clank bob_cant_swim reef_runner', name: ['Vai dar água', 'In deep water', 'Agua hasta el cuello', 'По уши в воде', '水深着呢'], note: ['Mergulhe, atravesse ou pesque. A toalha é por sua conta.', 'Dive, cross or fish. Bring your own towel.', 'Bucea, cruza o pesca. La toalla corre por tu cuenta.', 'Ныряйте, переправляйтесь или рыбачьте. Полотенце захватите своё.', '潜水、渡河或钓鱼。毛巾自备。'] },
  { id: 'quiet', ids: 'orbital_anomaly zen_sudoku hanoi velha_quantica pulso_genius forca_neon a_recepcionista_linha_4', name: ['Caos em silêncio', 'Chaos, quietly', 'Caos en silencio', 'Тихий хаос', '无声的混乱'], note: ['Para resolver problemas sem precisar explicar por que está gritando.', 'Solve problems without having to explain why you’re yelling.', 'Resuelve problemas sin explicar por qué estás gritando.', 'Решайте задачи, пока не пришлось объяснять, почему вы кричите.', '专心解题，无需解释自己为什么在喊。'] },
];

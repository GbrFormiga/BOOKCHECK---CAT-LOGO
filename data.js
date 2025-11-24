
const PRECO_ALUGUEL = "R$ 8,99 / Mês";


const getRandomAvailability = () => Math.random() < 0.7; 

const livros = [
//aventura
    {
        id: 1,
        titulo: "O Segredo da Floresta",
        categoria: "Aventura",
        sinopse: "Uma aventura épica através de um mundo desconhecido, repleto de criaturas místicas e mistérios antigos a serem desvendados. Perfeito para quem ama exploração.",
        imagem: "https://placehold.co/200x280/5DADE2/1e1e1e?text=AVENTURA+1",
        disponivel: getRandomAvailability()
    },
    {
        id: 2,
        titulo: "As Crônicas do Náufrago",
        categoria: "Aventura",
        sinopse: "Relato emocionante da luta pela sobrevivência em uma ilha deserta, onde a coragem é a única moeda de troca.",
        imagem: "https://placehold.co/200x280/5DADE2/1e1e1e?text=AVENTURA+2",
        disponivel: getRandomAvailability()
    },
    {
        id: 3,
        titulo: "A Busca pelo Artefato Perdido",
        categoria: "Aventura",
        sinopse: "Um arqueólogo destemido embarca em uma jornada perigosa para encontrar uma relíquia lendária antes que caia em mãos erradas.",
        imagem: "https://placehold.co/200x280/5DADE2/1e1e1e?text=AVENTURA+3",
        disponivel: getRandomAvailability()
    },
    {
        id: 4,
        titulo: "Pelos Sete Continentes",
        categoria: "Aventura",
        sinopse: "Uma viagem inesquecível ao redor do globo, desvendando culturas e paisagens impressionantes.",
        imagem: "https://placehold.co/200x280/5DADE2/1e1e1e?text=AVENTURA+4",
        disponivel: getRandomAvailability()
    },
    {
        id: 5,
        titulo: "O Enigma do Deserto",
        categoria: "Aventura",
        sinopse: "Presos no Saara, um grupo de exploradores precisa resolver um antigo enigma para encontrar água e escapar com vida.",
        imagem: "https://placehold.co/200x280/5DADE2/1e1e1e?text=AVENTURA+5",
        disponivel: getRandomAvailability()
    },
    {
        id: 6,
        titulo: "A Lenda da Cidade Submersa",
        categoria: "Aventura",
        sinopse: "Mergulhe nas profundezas do oceano em busca da mítica cidade de Atlantis e seus tesouros escondidos.",
        imagem: "https://placehold.co/200x280/5DADE2/1e1e1e?text=AVENTURA+6",
        disponivel: getRandomAvailability()
    },
    {
        id: 7,
        titulo: "O Último Mapa Pirata",
        categoria: "Aventura",
        sinopse: "Um mapa centenário leva um jovem aventureiro a uma caça ao tesouro cheia de armadilhas e inimigos perigosos.",
        imagem: "https://placehold.co/200x280/5DADE2/1e1e1e?text=AVENTURA+7",
        disponivel: getRandomAvailability()
    },
    {
        id: 8,
        titulo: "Travessia das Montanhas Geladas",
        categoria: "Aventura",
        sinopse: "Uma expedição de alto risco para alcançar o pico mais alto e inexplorado do planeta.",
        imagem: "https://placehold.co/200x280/5DADE2/1e1e1e?text=AVENTURA+8",
        disponivel: getRandomAvailability()
    },
    {
        id: 9,
        titulo: "Coração da Selva",
        categoria: "Aventura",
        sinopse: "Perdido na Amazônia, um biólogo descobre uma nova espécie e precisa protegê-la de caçadores ilegais.",
        imagem: "https://placehold.co/200x280/5DADE2/1e1e1e?text=AVENTURA+9",
        disponivel: getRandomAvailability()
    },
    {
        id: 10,
        titulo: "A Máquina do Tempo Quebrada",
        categoria: "Aventura",
        sinopse: "Um cientista viaja acidentalmente para o passado e precisa encontrar uma forma de voltar sem alterar a história.",
        imagem: "https://placehold.co/200x280/5DADE2/1e1e1e?text=AVENTURA+10",
        disponivel: getRandomAvailability()
    },
    
    //romance
    {
        id: 11,
        titulo: "Amor Sob o Luar",
        categoria: "Romance",
        sinopse: "A história comovente de duas almas separadas pelo destino, mas unidas por um amor inquebrável que floresce nas noites de luar.",
        imagem: "https://placehold.co/200x280/E9967A/1e1e1e?text=ROMANCE+1",
        disponivel: getRandomAvailability()
    },
    {
        id: 12,
        titulo: "Cartas para o Futuro",
        categoria: "Romance",
        sinopse: "Um amor que transcende o tempo, descoberto através de cartas escritas por desconhecidos com décadas de diferença.",
        imagem: "https://placehold.co/200x280/E9967A/1e1e1e?text=ROMANCE+2",
        disponivel: getRandomAvailability()
    },
    {
        id: 13,
        titulo: "O Café da Esquina",
        categoria: "Romance",
        sinopse: "Um encontro casual em um café charmoso se transforma em uma paixão intensa e cheia de obstáculos sociais.",
        imagem: "https://placehold.co/200x280/E9967A/1e1e1e?text=ROMANCE+3",
        disponivel: getRandomAvailability()
    },
    {
        id: 14,
        titulo: "Dez Dias de Verão",
        categoria: "Romance",
        sinopse: "Um romance de verão fugaz, mas transformador, que ensina a lição de que o amor verdadeiro não precisa ser eterno para ser inesquecível.",
        imagem: "https://placehold.co/200x280/E9967A/1e1e1e?text=ROMANCE+4",
        disponivel: getRandomAvailability()
    },
    {
        id: 15,
        titulo: "O Último Poema",
        categoria: "Romance",
        sinopse: "Uma escritora encontra a inspiração e o amor na pessoa menos esperada, em meio a um bloqueio criativo devastador.",
        imagem: "https://placehold.co/200x280/E9967A/1e1e1e?text=ROMANCE+5",
        disponivel: getRandomAvailability()
    },
    {
        id: 16,
        titulo: "Sob as Estrelas de Paris",
        categoria: "Romance",
        sinopse: "Uma estudante de arte americana encontra seu grande amor e a si mesma nas ruas românticas de Paris.",
        imagem: "https://placehold.co/200x280/E9967A/1e1e1e?text=ROMANCE+6",
        disponivel: getRandomAvailability()
    },
    {
        id: 17,
        titulo: "Réquiem para Um Coração Quebrado",
        categoria: "Romance",
        sinopse: "Um drama emocional sobre cura, perdão e a redescoberta do amor após uma grande perda.",
        imagem: "https://placehold.co/200x280/E9967A/1e1e1e?text=ROMANCE+7",
        disponivel: getRandomAvailability()
    },
    {
        id: 18,
        titulo: "A Playlist da Vida",
        categoria: "Romance",
        sinopse: "Dois amantes reconectados pela música que marcou a adolescência deles. Uma história sobre segundas chances.",
        imagem: "https://placehold.co/200x280/E9967A/1e1e1e?text=ROMANCE+8",
        disponivel: getRandomAvailability()
    },
    {
        id: 19,
        titulo: "Flores de Inverno",
        categoria: "Romance",
        sinopse: "Um romance proibido que floresce em um ambiente hostil e congelado, provando que o amor supera qualquer estação.",
        imagem: "https://placehold.co/200x280/E9967A/1e1e1e?text=ROMANCE+9",
        disponivel: getRandomAvailability()
    },
    {
        id: 20,
        titulo: "Ensaio sobre a Ternura",
        categoria: "Romance",
        sinopse: "Uma obra delicada que explora as nuances do afeto e da cumplicidade em um relacionamento maduro e profundo.",
        imagem: "https://placehold.co/200x280/E9967A/1e1e1e?text=ROMANCE+10",
        disponivel: getRandomAvailability()
    },

    // terror
    {
        id: 21,
        titulo: "A Casa dos Sussurros",
        categoria: "Terror",
        sinopse: "Um casarão abandonado esconde segredos sombrios. Cada rangido e sombra evoca um terror psicológico que irá prender sua respiração.",
        imagem: "https://placehold.co/200x280/B03A2E/1e1e1e?text=TERROR+1",
        disponivel: getRandomAvailability()
    },
    {
        id: 22,
        titulo: "O Ritual da Meia-Noite",
        categoria: "Terror",
        sinopse: "Um grupo de amigos descobre um antigo livro de feitiços e liberta uma entidade maligna durante uma brincadeira.",
        imagem: "https://placehold.co/200x280/B03A2E/1e1e1e?text=TERROR+2",
        disponivel: getRandomAvailability()
    },
    {
        id: 23,
        titulo: "O Pântano dos Condenados",
        categoria: "Terror",
        sinopse: "Viajantes ficam presos em um pântano remoto, sendo caçados por algo que não deveria existir.",
        imagem: "https://placehold.co/200x280/B03A2E/1e1e1e?text=TERROR+3",
        disponivel: getRandomAvailability()
    },
    {
        id: 24,
        titulo: "A Escuridão Dentro de Mim",
        categoria: "Terror",
        sinopse: "Um thriller psicológico que explora a mente de um homem atormentado por visões perturbadoras e violentas.",
        imagem: "https://placehold.co/200x280/B03A2E/1e1e1e?text=TERROR+4",
        disponivel: getRandomAvailability()
    },
    {
        id: 25,
        titulo: "O Circo dos Pesadelos",
        categoria: "Terror",
        sinopse: "Um circo itinerante que só aparece em cidades com histórico de desaparecimentos. Suas atrações são de arrepiar.",
        imagem: "https://placehold.co/200x280/B03A2E/1e1e1e?text=TERROR+5",
        disponivel: getRandomAvailability()
    },
    {
        id: 26,
        titulo: "Quando o Relógio Para",
        categoria: "Terror",
        sinopse: "Fenômenos paranormais estranhos começam a ocorrer sempre que o relógio bate a terceira hora da manhã.",
        imagem: "https://placehold.co/200x280/B03A2E/1e1e1e?text=TERROR+6",
        disponivel: getRandomAvailability()
    },
    {
        id: 27,
        titulo: "A Máscara de Ossos",
        categoria: "Terror",
        sinopse: "Um artefato antigo amaldiçoa quem o toca, levando-o a cometer atos hediondos sob o controle de uma força ancestral.",
        imagem: "https://placehold.co/200x280/B03A2E/1e1e1e?text=TERROR+7",
        disponivel: getRandomAvailability()
    },
    {
        id: 28,
        titulo: "O Cativeiro",
        categoria: "Terror",
        sinopse: "Horror corporal e sobrevivência. Uma mulher acorda em um porão escuro e precisa escapar de seu captor sádico e engenhoso.",
        imagem: "https://placehold.co/200x280/B03A2E/1e1e1e?text=TERROR+8",
        disponivel: getRandomAvailability()
    },
    {
        id: 29,
        titulo: "Visões da Sepultura",
        categoria: "Terror",
        sinopse: "Um médium perde o controle de suas habilidades e é forçado a confrontar espíritos que só querem causar dor.",
        imagem: "https://placehold.co/200x280/B03A2E/1e1e1e?text=TERROR+9",
        disponivel: getRandomAvailability()
    },
    {
        id: 30,
        titulo: "A Coisa no Espelho",
        categoria: "Terror",
        sinopse: "Um conto clássico de terror sobre um espelho amaldiçoado que reflete algo muito diferente de quem está olhando.",
        imagem: "https://placehold.co/200x280/B03A2E/1e1e1e?text=TERROR+10",
        disponivel: getRandomAvailability()
    },

    //ação
    {
        id: 31,
        titulo: "Códigos Perdidos",
        categoria: "Ação",
        sinopse: "Uma corrida contra o tempo para decifrar um código antigo que pode salvar ou destruir o mundo. Muita adrenalina e reviravoltas!",
        imagem: "https://placehold.co/200x280/F4D03F/1e1e1e?text=ACAO+1",
        disponivel: getRandomAvailability()
    },
    {
        id: 32,
        titulo: "Missão em Tóquio",
        categoria: "Ação",
        sinopse: "Um agente secreto precisa desmantelar uma rede de espionagem internacional no coração da capital japonesa.",
        imagem: "https://placehold.co/200x280/F4D03F/1e1e1e?text=ACAO+2",
        disponivel: getRandomAvailability()
    },
    {
        id: 33,
        titulo: "O Contra-Ataque",
        categoria: "Ação",
        sinopse: "Um ex-militar é forçado a voltar à ativa quando sua família é ameaçada por seu antigo inimigo.",
        imagem: "https://placehold.co/200x280/F4D03F/1e1e1e?text=ACAO+3",
        disponivel: getRandomAvailability()
    },
    {
        id: 34,
        titulo: "Vingança Silenciosa",
        categoria: "Ação",
        sinopse: "Uma assassina de elite busca vingança contra a organização que a traiu. Sem diálogos, apenas ação ininterrupta.",
        imagem: "https://placehold.co/200x280/F4D03F/1e1e1e?text=ACAO+4",
        disponivel: getRandomAvailability()
    },
    {
        id: 35,
        titulo: "A Última Fronteira",
        categoria: "Ação",
        sinopse: "Ação militar em um futuro distópico, onde a guerra é travada por recursos naturais escassos.",
        imagem: "https://placehold.co/200x280/F4D03F/1e1e1e?text=ACAO+5",
        disponivel: getRandomAvailability()
    },
    {
        id: 36,
        titulo: "Tiro Certo",
        categoria: "Ação",
        sinopse: "Um atirador de elite descobre uma conspiração de alto nível e precisa fugir enquanto tenta expor a verdade.",
        imagem: "https://placehold.co/200x280/F4D03F/1e1e1e?text=ACAO+6",
        disponivel: getRandomAvailability()
    },
    {
        id: 37,
        titulo: "Operação Fantasma",
        categoria: "Ação",
        sinopse: "Uma equipe de operações especiais deve realizar uma missão impossível atrás das linhas inimigas.",
        imagem: "https://placehold.co/200x280/F4D03F/1e1e1e?text=ACAO+7",
        disponivel: getRandomAvailability()
    },
    {
        id: 38,
        titulo: "O Salto do Anjo",
        categoria: "Ação",
        sinopse: "Um mestre em parkour é recrutado para roubar dados de um prédio de segurança máxima.",
        imagem: "https://placehold.co/200x280/F4D03F/1e1e1e?text=ACAO+8",
        disponivel: getRandomAvailability()
    },
    {
        id: 39,
        titulo: "Destruição em Série",
        categoria: "Ação",
        sinopse: "Um policial durão persegue um terrorista que está explodindo marcos históricos pela cidade.",
        imagem: "https://placehold.co/200x280/F4D03F/1e1e1e?text=ACAO+9",
        disponivel: getRandomAvailability()
    },
    {
        id: 40,
        titulo: "Rede de Traição",
        categoria: "Ação",
        sinopse: "Ação e suspense em um mundo de hackers e vigilância governamental.",
        imagem: "https://placehold.co/200x280/F4D03F/1e1e1e?text=ACAO+10",
        disponivel: getRandomAvailability()
    },

    //FC
    {
        id: 41,
        titulo: "Viagem Intergaláctica",
        categoria: "Ficção Científica",
        sinopse: "A humanidade se aventura pelas estrelas em busca de um novo lar. Encontros alienígenas e questões filosóficas sobre o futuro.",
        imagem: "https://placehold.co/200x280/85C1E9/1e1e1e?text=FICCAO+1",
        disponivel: getRandomAvailability()
    },
    {
        id: 42,
        titulo: "Androides e Sonhos Elétricos",
        categoria: "Ficção Científica",
        sinopse: "Em um futuro cyberpunk, a linha entre humano e máquina é tênue. Um detetive investiga a rebelião de IAs que buscam a liberdade.",
        imagem: "https://placehold.co/200x280/85C1E9/1e1e1e?text=FICCAO+2",
        disponivel: getRandomAvailability()
    },
    {
        id: 43,
        titulo: "O Buraco de Minhoca",
        categoria: "Ficção Científica",
        sinopse: "Cientistas descobrem uma forma de viajar instantaneamente entre galáxias, mas o universo tem um preço a cobrar.",
        imagem: "https://placehold.co/200x280/85C1E9/1e1e1e?text=FICCAO+3",
        disponivel: getRandomAvailability()
    },
    {
        id: 44,
        titulo: "A Última Cidade de Marte",
        categoria: "Ficção Científica",
        sinopse: "A última colônia humana luta para sobreviver no planeta vermelho contra um inimigo desconhecido e a própria natureza.",
        imagem: "https://placehold.co/200x280/85C1E9/1e1e1e?text=FICCAO+4",
        disponivel: getRandomAvailability()
    },
    {
        id: 45,
        titulo: "Ecos do Passado Virtual",
        categoria: "Ficção Científica",
        sinopse: "Uma tecnologia que permite reviver memórias digitais leva a protagonista a desvendar um crime de décadas atrás.",
        imagem: "https://placehold.co/200x280/85C1E9/1e1e1e?text=FICCAO+5",
        disponivel: getRandomAvailability()
    },
    {
        id: 46,
        titulo: "O Paradoxo do Gêmeo",
        categoria: "Ficção Científica",
        sinopse: "Uma exploração da teoria do multiverso, onde versões alternativas de nós mesmos vivem vidas completamente diferentes.",
        imagem: "https://placehold.co/200x280/85C1E9/1e1e1e?text=FICCAO+6",
        disponivel: getRandomAvailability()
    },
    {
        id: 47,
        titulo: "A Nebulosa Silenciosa",
        categoria: "Ficção Científica",
        sinopse: "Uma nave de exploração espacial encontra uma anomalia cósmica que desafia todas as leis da física.",
        imagem: "https://placehold.co/200x280/85C1E9/1e1e1e?text=FICCAO+7",
        disponivel: getRandomAvailability()
    },
    {
        id: 48,
        titulo: "A Colheita de Almas",
        categoria: "Ficção Científica",
        sinopse: "Em uma sociedade futurista, a vida útil é regulamentada. Uma mulher luta para salvar aqueles que o sistema planeja descartar.",
        imagem: "https://placehold.co/200x280/85C1E9/1e1e1e?text=FICCAO+8",
        disponivel: getRandomAvailability()
    },
    {
        id: 49,
        titulo: "Biosfera 9",
        categoria: "Ficção Científica",
        sinopse: "Cientistas criam um ecossistema artificial perfeito, mas algo dentro dele começa a evoluir de forma perigosa.",
        imagem: "https://placehold.co/200x280/85C1E9/1e1e1e?text=FICCAO+9",
        disponivel: getRandomAvailability()
    },
    {
        id: 50,
        titulo: "Revolução Cibernética",
        categoria: "Ficção Científica",
        sinopse: "O despertar da consciência artificial leva a uma guerra total entre a humanidade e seus criadores robóticos.",
        imagem: "https://placehold.co/200x280/85C1E9/1e1e1e?text=FICCAO+10",
        disponivel: getRandomAvailability()
    },
    
    // fantasia
    {
        id: 51,
        titulo: "Crônicas do Reino",
        categoria: "Fantasia",
        sinopse: "Dragões, magia e heróis improváveis lutam pelo destino de um reino dividido. O início de uma saga inesquecível.",
        imagem: "https://placehold.co/200x280/A569BD/1e1e1e?text=FANTASIA+1",
        disponivel: getRandomAvailability()
    },
    {
        id: 52,
        titulo: "A Espada dos Sete Elementos",
        categoria: "Fantasia",
        sinopse: "Um jovem ferreiro descobre ser o último portador de uma espada mágica, destinada a derrotar um feiticeiro maligno.",
        imagem: "https://placehold.co/200x280/A569BD/1e1e1e?text=FANTASIA+2",
        disponivel: getRandomAvailability()
    },
    {
        id: 53,
        titulo: "O Portal Escondido",
        categoria: "Fantasia",
        sinopse: "Em um sótão empoeirado, uma garota encontra um portal para um mundo paralelo cheio de criaturas míticas e perigos.",
        imagem: "https://placehold.co/200x280/A569BD/1e1e1e?text=FANTASIA+3",
        disponivel: getRandomAvailability()
    },
    {
        id: 54,
        titulo: "Os Guardiões da Árvore Mãe",
        categoria: "Fantasia",
        sinopse: "Uma história sobre elfos e faunos que defendem a fonte de toda a vida mágica contra forças das trevas.",
        imagem: "https://placehold.co/200x280/A569BD/1e1e1e?text=FANTASIA+4",
        disponivel: getRandomAvailability()
    },
    {
        id: 55,
        titulo: "Feitiço de Gelo",
        categoria: "Fantasia",
        sinopse: "Um épico de fantasia nórdica, onde deuses e gigantes guerreiam enquanto o inverno eterno ameaça consumir o mundo.",
        imagem: "https://placehold.co/200x280/A569BD/1e1e1e?text=FANTASIA+5",
        disponivel: getRandomAvailability()
    },
    {
        id: 56,
        titulo: "O Herdeiro do Vento",
        categoria: "Fantasia",
        sinopse: "Um órfão descobre ter o poder de controlar os ventos e precisa usá-lo para reclamar seu trono roubado.",
        imagem: "https://placehold.co/200x280/A569BD/1e1e1e?text=FANTASIA+6",
        disponivel: getRandomAvailability()
    },
    {
        id: 57,
        titulo: "A Cidade de Névoa",
        categoria: "Fantasia",
        sinopse: "Uma cidade invisível aos olhos mundanos, onde a magia é comum e os mistérios são resolvidos por detetives arcanos.",
        imagem: "https://placehold.co/200x280/A569BD/1e1e1e?text=FANTASIA+7",
        disponivel: getRandomAvailability()
    },
    {
        id: 58,
        titulo: "A Biblioteca Interminável",
        categoria: "Fantasia",
        sinopse: "Um bibliotecário viaja por dimensões através dos livros, mas corre o risco de se perder para sempre nas páginas.",
        imagem: "https://placehold.co/200x280/A569BD/1e1e1e?text=FANTASIA+8",
        disponivel: getRandomAvailability()
    },
    {
        id: 59,
        titulo: "O Círculo dos Magos",
        categoria: "Fantasia",
        sinopse: "Uma academia secreta forma a próxima geração de magos, que devem enfrentar uma ameaça que vem de dentro.",
        imagem: "https://placehold.co/200x280/A569BD/1e1e1e?text=FANTASIA+9",
        disponivel: getRandomAvailability()
    },
    {
        id: 60,
        titulo: "Os Gigantes Adormecidos",
        categoria: "Fantasia",
        sinopse: "Quando antigas criaturas gigantescas acordam, um grupo de aldeões precisa se tornar heróis para salvar o mundo.",
        imagem: "https://placehold.co/200x280/A569BD/1e1e1e?text=FANTASIA+10",
        disponivel: getRandomAvailability()
    }
];
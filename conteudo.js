/*
  CONTEÚDO DA PLATAFORMA MAR
  Edite apenas este arquivo para publicar módulos, aulas e mídias.

  YOUTUBE: cole o link completo do vídeo (watch?v=, youtu.be, shorts ou embed) ou apenas o ID.
  O vídeo precisa estar como "Público" ou "Não listado" e com incorporação permitida.

  GALERIA: três tipos de item
    { tipo: "instagram", url: "https://www.instagram.com/p/CODIGO/", legenda: "" }
    { tipo: "imagem",    src: "midias/arquivo.jpg", legenda: "" }   (jpg, png, webp ou gif animado)
    { tipo: "video",     src: "midias/arquivo.mp4", legenda: "" }   (mp4 curto, sem som ou com som)
  Arquivos de imagem e vídeo ficam na pasta "midias" do repositório.

  CAMPOS DA AULA (todos opcionais, exceto titulo)
    youtube    link ou ID do vídeo
    duracao    ex.: "8 min"
    aviso      alerta de conteúdo sensível, aparece antes do vídeo
    descricao  texto da aula; linha em branco (\n\n) separa parágrafos
    ajuda      contatos de apoio, aparecem em destaque
    desafio    desafio da semana
    proxima    chamada para a próxima aula
    material   link para PDF de apoio (ex.: "materiais/modulo1-aula1.pdf")
*/
window.MAR = {
  /* REGISTRO DE AULAS ASSISTIDAS
     endpoint: cole aqui o endereço do Google Apps Script publicado (termina em /exec).
     Os nomes das participantes ficam na planilha, aba "Participantes", nunca neste arquivo.
     Para testar sem planilha: deixe endpoint vazio e coloque nomes em demoNomes,
     ex.: demoNomes: ["Maria Teste"]. Nesse modo nada é enviado; tudo fica só no navegador. */
  registro: {
    endpoint: "https://script.google.com/macros/s/AKfycbxJG-BvA1k5B-tSleLU5os5cRKd83RILa1xxVjl9iltA7oGnsY5gSg1-nb7WzAFMBrB/exec",
    pedirLocalizacao: true,
    demoNomes: []
  },

  curso: {
    titulo: "Trilhas formativas",
    descricao: "Vídeos curtos e materiais de apoio para fortalecer capacidades técnicas e socioemocionais, gerar renda e estruturar o acesso a mercados. Assista no seu ritmo, pelo celular ou computador."
  },

  modulos: [
    {
      titulo: "Trilha Socioemocional",
      descricao: "Doze aulas sobre o que sustenta um negócio além de produto, preço e venda: autoconfiança, emoções, autocuidado, tempo, comunicação, conflitos, liderança, redes de apoio, proteção e raízes.",
      playlist: "",   // link da playlist da trilha no YouTube
      aulas: [
        {
          "titulo": "O que a sua emoção tem a ver com o seu negócio?",
          "youtube": "https://www.youtube.com/watch?v=mK4GkIYkebU",
          "duracao": "",
          "descricao": "Sabe aquele dia em que a venda não saiu, o filho adoeceu, choveu na hora da feira e mesmo assim você levantou no outro dia e continuou? O que te fez seguir tem nome, e é sobre isso que começa esta trilha.\n\nNesta primeira aula, mostramos que o que sustenta um negócio vai além de produto, preço e venda: está na confiança que você tem em você, na calma para decidir quando aperta, no jeito de se relacionar e nas pessoas com quem você pode contar. São as chamadas competências socioemocionais, que você vai aprender nesta aula.",
          "desafio": "Grave um áudio ou escreva num papel respondendo por que você começou o seu negócio. Guarde com carinho, porque você vai precisar dele na última aula.",
          "proxima": "A sua história e tudo o que você já sabe.",
          "material": ""
        },
        {
          "titulo": "Sua história é o primeiro capital para o seu negócio",
          "youtube": "https://www.youtube.com/watch?v=awNLCb8Z7o8",
          "duracao": "",
          "descricao": "Quem te ensinou a fazer o que você faz? Se a resposta é “aprendi em casa, com a minha mãe, com a minha avó”, saiba que isso significa muita coisa.\n\nNesta aula, explicamos que o capital é tudo aquilo que tem valor e como você pode usar estas informações para construir o valor do seu negócio. É isso que deixa o seu produto diferente de qualquer peça feita em fábrica. Por isso, você pode e deve contar essa história para quem compra.\n\nNesta aula, também falamos de um cuidado importante: parte dos saberes sobre plantas e remédios da floresta é conhecimento tradicional da comunidade. Por isso, valorizar estes conhecimentos tradicionais é essencial.",
          "desafio": "Faça uma lista de três coisas que você sabe fazer e que pouca gente sabe. Pode escrever, gravar um áudio ou contar para alguém de confiança.",
          "proxima": "O que fazer quando a gente duvida de si, mesmo sabendo tanto.",
          "material": ""
        },
        {
          "titulo": "Autoconfiança: quem sou eu pra cobrar tanto?",
          "youtube": "https://www.youtube.com/watch?v=pTu3lhf3epc",
          "duracao": "",
          "descricao": "Nesta aula, falamos sobre aquela voz que diz na sua cabeça: “quem sou eu para cobrar tanto?”. Isso é resultado de uma vida inteira ouvindo que o trabalho da mulher vale pouco. Mas já sabemos que isso não é a verdade. Apesar disso, muitas mulheres continuam duvidando de si e da capacidade que têm.\n\nAqui, ensinamos que a firmeza para sustentar um negócio vem de saber quanto custa o seu trabalho, com material, tempo e transporte, para que o preço seja uma conta e não um chute. Também conversamos sobre como lidar com o atravessador sem aceitar calada.",
          "desafio": "Na frente do espelho ou de uma amiga, diga em voz alta o preço do seu produto, sem pedir desculpa, até sair firme.",
          "proxima": "O que fazer com aquilo que a gente sente.",
          "material": ""
        },
        {
          "titulo": "Entender o que eu sinto e decidir com calma",
          "youtube": "https://www.youtube.com/watch?v=pyXfVq6oVqs",
          "duracao": "",
          "descricao": "Imagine este cenário: a feira foi longa, quase nada vendido e a vontade é de desistir. Antes de decidir, existe uma pausa necessária.\n\nNesta aula, falamos sobre como todas as emoções são normais e funcionam como avisos. O problema não é sentir, é decidir no calor da emoção. Você aprende a pausa em três passos: respirar fundo três vezes, dar nome ao que sente e só então decidir. Tem também uma respiração guiada para fazer junto com a gente.",
          "desafio": "Na próxima situação difícil, faça a pausa dos três passos e depois anote ou grave o que aconteceu e o que você sentiu.",
          "proxima": "Cuidar de quem cuida.",
          "material": ""
        },
        {
          "titulo": "Quem cuida também precisa de cuidado",
          "youtube": "https://www.youtube.com/watch?v=Mcj0tZZ1Uks",
          "duracao": "",
          "descricao": "Quando foi a última vez que você fez alguma coisa só para você? Se precisou pensar muito, saiba que muita mulher responde igual.\n\nNesta aula, falamos de autocuidado na vida real: gestos pequenos, como comer sentada, dormir um pouco mais, tomar um banho de rio sem pressa ou ficar dez minutos em silêncio na rede.\n\nCuidar de você não é egoísmo, é manutenção, e também faz bem ao seu negócio. Lembramos que, na nossa região, o cuidado sempre foi coletivo. Por isso, deixamos um recado carinhoso para as mães de crianças com deficiência, autismo ou outras necessidades: pedir ajuda é um direito.",
          "desafio": "Escolha um único gesto de cuidado com você e faça pelo menos uma vez nesta semana. Pode ser bem pequeno.",
          "proxima": "Tempo e como organizar a rotina do seu jeito.",
          "material": ""
        },
        {
          "titulo": "Meu tempo no ritmo do rio",
          "youtube": "https://www.youtube.com/watch?v=Hk0IbebchUE",
          "duracao": "",
          "descricao": "Cada mulher empreendedora tem o seu calendário: a cheia e a vazante, a época do açaí e da castanha, o horário do ônibus e da escola das crianças. Planejar de verdade é olhar para o seu calendário e perguntar onde cabe o seu negócio.\n\nNesta aula, falamos de uma palavra difícil para muita mulher: “não”. Dizer não de vez em quando protege o tempo que você precisa para o negócio e para você.",
          "desafio": "Escolha um horário fixo, pode ser uma hora por semana, que seja do seu negócio. E diga pelo menos um “não” para protegê-lo.",
          "proxima": "Como falar com firmeza sem brigar.",
          "material": ""
        },
        {
          "titulo": "Falar com firmeza sem brigar",
          "youtube": "https://www.youtube.com/watch?v=38Ph_AuaVBE",
          "duracao": "",
          "descricao": "Nesta aula, apresentamos os três jeitos de se comunicar (passivo, agressivo e assertivo) e uma fórmula simples em três partes: reconhecer o que a pessoa pediu, dizer o seu limite e oferecer uma saída.\n\nEsta estratégia serve para lidar com cliente, comprador maior, atravessador e até para conversas em casa. Também falamos de como contar a história do que você faz ajuda a mostrar por que o produto vale o preço dele.",
          "desafio": "Grave um áudio de um minuto apresentando o seu produto, dizendo o que é, de onde vem, quem faz e por que vale o preço. Ouça e grave de novo, se quiser. Esse áudio pode até virar mensagem para as suas clientes.",
          "proxima": "O que fazer quando a gente discorda.",
          "material": ""
        },
        {
          "titulo": "Quando a gente discorda",
          "youtube": "https://www.youtube.com/watch?v=zMUR_8xctrM",
          "duracao": "",
          "descricao": "Conflito é normal, o problema é quando ele fica escondido. Nesta aula, falamos de conflito na família, nos grupos de produção e nas cooperativas, com três passos: ouvir de verdade, falar o que você sente em vez de acusar e buscar um combinado juntas.\n\nTambém deixamos uma dica para os grupos: façam os combinados sobre dinheiro e tarefas antes de o problema aparecer.",
          "desafio": "Pense num conflito que você está vivendo agora e prepare uma frase para começar essa conversa, usando “eu sinto”.",
          "proxima": "Liderança.",
          "material": ""
        },
        {
          "titulo": "Liderar sem precisar ser chefe",
          "youtube": "https://www.youtube.com/watch?v=9_LwpYF8KZU",
          "duracao": "",
          "descricao": "Quando você ouve a palavra “líder”, pensa em quem? Olhe para a sua comunidade: quem organiza a festa, junta o mutirão, cuida da feira? Muitas vezes são mulheres que nem se consideram líderes.\n\nNesta aula, mostramos que liderar não é mandar. Liderar é ser alguém em quem as outras confiam, dar o exemplo e cuidar para que o grupo siga em frente. Falamos de autoliderança, e de como passar tarefas à frente também é garantir que o que você construiu continue existindo.",
          "desafio": "Escolha uma mulher que você pode ajudar a crescer e ensine a ela uma coisa que você sabe fazer, ou seja, lidere.",
          "proxima": "Redes de apoio.",
          "material": ""
        },
        {
          "titulo": "Ninguém rema sozinha: redes de apoio",
          "youtube": "https://www.youtube.com/watch?v=TGPYa2VWpmU",
          "duracao": "",
          "descricao": "O tema desta aula são as redes de apoio na vida e no negócio: vender junto, dividir o frete do barco, comprar material em maior quantidade, criar uma marca coletiva e negociar com mais força.\n\nTambém apresentamos os Círculos de Impacto, grupos de apoio entre as participantes, e as Mulheres Líderes de Conexão, que fazem a ponte entre vocês e a equipe do projeto.",
          "desafio": "Desenhe a sua rede de apoio num papel, com você no meio e, em volta, as pessoas com quem você pode contar e as que contam com você.",
          "proxima": "Dinheiro próprio e proteção.",
          "material": ""
        },
        {
          "titulo": "Dinheiro próprio é proteção",
          "youtube": "https://www.youtube.com/watch?v=BUFSXKrLNlA",
          "duracao": "",
          "aviso": "Esta aula trata de violência contra a mulher. Assista em um lugar onde você se sinta tranquila e segura. Se agora não for o momento, o vídeo continua aqui para quando você precisar.",
          "descricao": "Existem vários tipos de violência: física, psicológica, moral e patrimonial. Todos estão previstos na Lei Maria da Penha. É importante que sempre entendamos que a culpa de sofrer uma violência doméstica nunca é da vítima.",
          "ajuda": "Ligue 180. A Central de Atendimento à Mulher é gratuita para orientação e denúncia. Em caso de perigo imediato, ligue 190, para a Polícia Militar.\n\nEm Porto Velho, você também pode procurar a Coordenadoria de Políticas para Mulheres, a Delegacia da Mulher, o CRAS ou o CREAS mais perto de você. Também pode buscar alguém da equipe do projeto, que seja de sua confiança.",
          "desafio": "",
          "proxima": "A última da trilha: as nossas raízes.",
          "material": ""
        },
        {
          "titulo": "Raízes que sustentam",
          "youtube": "",
          "duracao": "",
          "descricao": "Nesta última aula da trilha, falamos das nossas raízes: a sua história, a família, a comunidade e os saberes das mais velhas. Ser ribeirinha, extrativista, quilombola, indígena ou mulher da periferia é o que dá valor ao que você faz.\n\nAbordamos desafios como as mudanças do clima e o isolamento de algumas comunidades. De negócios que vivem da floresta em pé e do cuidado com o território.",
          "desafio": "Ouça ou leia de novo o que você registrou na primeira aula e, depois, grave um áudio ou escreva uma carta para você mesma daqui a um ano, contando onde quer estar, o que quer ter conquistado até lá e quem quer ter ao seu lado.",
          "proxima": "Este não é o fim: continue com a gente nos encontros presenciais e nos Círculos de Impacto.",
          "material": ""
        }
      ]
    },
    {
      titulo: "Trilha Modelagem de Negócio",
      descricao: "Nove aulas para tirar a ideia do papel e fazer o negócio crescer: estruturar a ideia, formalizar o MEI, organizar as finanças, precificar, atrair clientes, vender pela internet e usar ferramentas digitais e inteligência artificial no dia a dia.",
      playlist: "",   // link da playlist da trilha no YouTube
      aulas: [
        {
          "titulo": "Do zero ao negócio: como estruturar sua ideia e sair do lugar?",
          "youtube": "https://www.youtube.com/watch?v=kR6aQKoT-bc",
          "duracao": "",
          "descricao": "Tem uma ideia de negócio, mas não sabe por onde começar? Nesta aula, você aprende a estruturar a sua ideia e dar os primeiros passos para tirá-la do papel.",
          "material": ""
        },
        {
          "titulo": "Tudo o que você precisa saber para abrir seu MEI hoje",
          "youtube": "https://www.youtube.com/watch?v=c6pEwYLfRYM",
          "duracao": "",
          "descricao": "Formalizar o negócio é um passo importante para crescer com segurança. Nesta aula, você vê o que precisa saber para abrir o seu MEI.",
          "material": ""
        },
        {
          "titulo": "Dinheiro no controle: como organizar as finanças do seu negócio?",
          "youtube": "https://www.youtube.com/watch?v=qNszw6ytgVY",
          "duracao": "",
          "descricao": "Misturar o dinheiro da casa com o do negócio é mais comum do que parece. Nesta aula, você aprende a organizar as finanças e a ter mais controle sobre o que entra e o que sai.",
          "material": ""
        },
        {
          "titulo": "Quanto cobrar? Aprenda a precificar e lucrar de verdade no seu negócio",
          "youtube": "https://www.youtube.com/watch?v=NmE9nGQLmnM",
          "duracao": "",
          "descricao": "Quanto cobrar pelo seu produto ou serviço? Nesta aula, você aprende a calcular o preço para o seu negócio ter lucro de verdade.",
          "material": ""
        },
        {
          "titulo": "Como atrair clientes com marketing do jeito certo",
          "youtube": "https://www.youtube.com/watch?v=3y1psqiWjYo",
          "duracao": "",
          "descricao": "Não basta ter um bom produto. É preciso que as pessoas conheçam. Nesta aula, você aprende como atrair clientes com marketing do jeito certo para o seu negócio.",
          "material": ""
        },
        {
          "titulo": "Tudo o que você precisa saber sobre internet e negócios",
          "youtube": "https://www.youtube.com/watch?v=IijVzlkgzGU",
          "duracao": "",
          "descricao": "Mesmo quem vende pessoalmente pode ser encontrada na internet. Nesta aula, você vê como colocar o seu negócio no mundo digital.",
          "material": ""
        },
        {
          "titulo": "Venda mais online: estratégias digitais para negócios presenciais",
          "youtube": "https://www.youtube.com/watch?v=UwMK7gg9i-k",
          "duracao": "",
          "descricao": "Quer vender mais usando a internet, sem deixar de atender pessoalmente? Nesta aula, você conhece estratégias digitais para negócios presenciais.",
          "material": ""
        },
        {
          "titulo": "Trabalhe menos, produza mais: ferramentas para o seu negócio",
          "youtube": "https://www.youtube.com/watch?v=k7FkQS51Ai8",
          "duracao": "",
          "descricao": "Existem ferramentas que ajudam a poupar tempo e a organizar o trabalho do dia a dia. Nesta aula, você conhece algumas para trabalhar menos e produzir mais.",
          "material": ""
        },
        {
          "titulo": "Como usar inteligência artificial de forma simples",
          "youtube": "https://www.youtube.com/watch?v=YsHYyfUbMho",
          "duracao": "",
          "descricao": "A inteligência artificial pode ajudar no seu dia a dia de empreendedora. E não precisa ser complicado. Nesta aula, você aprende a usá-la de forma simples no seu negócio.",
          "material": ""
        }
      ]
    },
    {
      titulo: "Trilha Ferramentas de Gestão",
      descricao: "Seis aulas práticas para colocar o negócio no digital: WhatsApp Business, Instagram profissional, Google Empresa, postagens, fotos e ferramentas para criar conteúdo.",
      playlist: "",   // link da playlist da trilha no YouTube
      aulas: [
        {
          "titulo": "WhatsApp Business",
          "youtube": "",
          "duracao": "",
          "descricao": "Atender bem pelo WhatsApp faz diferença na hora de vender. Nesta aula, você aprende a configurar o WhatsApp Business para organizar o atendimento e apresentar o seu negócio.",
          "material": ""
        },
        {
          "titulo": "Instagram profissional",
          "youtube": "",
          "duracao": "",
          "descricao": "O perfil do Instagram é a vitrine do seu negócio. Nesta aula, você aprende a configurar um perfil profissional para que mais clientes encontrem e conheçam o que você faz.",
          "material": ""
        },
        {
          "titulo": "Google Empresa",
          "youtube": "",
          "duracao": "",
          "descricao": "Quando alguém procura pelo que você vende, o seu negócio aparece? Nesta aula, você aprende a criar o perfil da sua empresa no Google para ser encontrada por mais clientes.",
          "material": ""
        },
        {
          "titulo": "Postagens no Instagram",
          "youtube": "",
          "duracao": "",
          "descricao": "Postar com intenção ajuda a mostrar o seu negócio e a atrair clientes. Nesta aula, você aprende a criar postagens para o Instagram do seu negócio.",
          "material": ""
        },
        {
          "titulo": "Fotos para o Instagram",
          "youtube": "",
          "duracao": "",
          "descricao": "Uma boa foto valoriza o seu produto. Nesta aula, você aprende a fazer fotos para o Instagram que mostram o seu negócio do melhor jeito.",
          "material": ""
        },
        {
          "titulo": "Ferramentas para postagem",
          "youtube": "",
          "duracao": "",
          "descricao": "Existem ferramentas que facilitam criar e organizar as postagens do dia a dia. Nesta aula, você conhece ferramentas para produzir o conteúdo do seu negócio com mais praticidade.",
          "material": ""
        }
      ]
    },
    {
      titulo: "Módulo 4",
      descricao: "",
      aulas: []
    }
  ],

  /* Link do perfil do projeto no Instagram (aparece o botão "Seguir") */
  instagram: {
    perfil: ""   // ex.: "https://www.instagram.com/nomedoperfil/"
  },

  /* Uma publicação por participante (até 50), no carrossel da página inicial.
     Use "instagram" com o link do post; se não houver, "imagem" com um arquivo da pasta midias.
     { nome: "Nome ou negócio", instagram: "https://www.instagram.com/p/CODIGO/" },
     { nome: "Nome ou negócio", imagem: "midias/participante-01.jpg" },  */
  participantes: [
  ],

  /* Mídias da página Galeria */
  galeria: [
    // { tipo: "instagram", url: "https://www.instagram.com/p/CODIGO/", legenda: "" },
  ]
};

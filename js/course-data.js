/* ==========================================================================
   Minha IA — Dados Pedagógicos Completos (Extraídos fielmente de t1..t4)
   ========================================================================== */

window.COURSE_DATA = {
  title: "Minha IA",
  subtitle: "Do zero à prática em Visão Computacional, CNNs, PLN (Transformers/GPT) e Reconhecimento de Voz com Python",
  authorNote: "Baseado nos 4 conteúdos de Ciência de Dados em Python (Prof. Sérgio Assunção Monteiro) em MeusIAmd/t1..t4.",
  pedagogicalOrderNote:
    "Os 4 módulos seguem a ordem lógica de aprendizado para iniciantes: começamos pelo panorama de IA e Visão Computacional (t2), abrimos a caixa-preta matemática das CNNs (t1), avançamos para texto/PLN e Transformers/GPT (t3) e encerramos integrando sinais de áudio e PLN no Reconhecimento de Voz (t4).",

  modules: [
    /* ========================================================================
       MÓDULO 1 — Fonte: MeusIAmd/t2/Tema_3_ia_aplicada_a_visao_computacional.md
       ======================================================================== */
    {
      id: "mod1",
      number: 1,
      icon: "👁️",
      shortTitle: "IA e Visão Computacional",
      title: "Módulo 1: Fundamentos de IA e Visão Computacional",
      sourceFile: "MeusIAmd/t2/Tema_3_ia_aplicada_a_visao_computacional.md",
      sourceTag: "Fonte: t2 (Tema 3)",
      bannerImage: "MeusIAmd/t2/imagens/02_conceito_visao_computacional.jpg",
      summary:
        "Descubra como nasceu a IA, os tipos de aprendizado de máquina, como computadores interpretam imagens e cenas, arquiteturas (CNNs, RNNs, GANs, Nuvem) e seu primeiro classificador MNIST em Python.",
      objectives: [
        "Explicar a origem histórica da IA (Dartmouth College, 1956) e diferenciar aprendizado supervisionado, não supervisionado e por reforço.",
        "Distinguir extração de características, modelagem 3D, segmentação semântica, segmentação de instâncias e análise de contexto espacial.",
        "Comparar CNNs, RNNs, GANs (Gerador vs. Discriminador) e modelos de implantação em nuvem (IaaS, PaaS e SaaS).",
        "Aplicar pré-processamento, data augmentation e interpretar uma matriz de confusão em Python/TensorFlow sobre a base MNIST."
      ],
      lessons: [
        {
          id: "m1-l1",
          icon: "🏛️",
          title: "1. Metodologia da IA e Tipos de Aprendizado",
          body: [
            "O termo <strong>Inteligência Artificial</strong> foi criado em <strong>1956</strong>, na conferência de <strong>Dartmouth College</strong> (EUA), quando pioneiros da computação propuseram sistemas capazes de pensar e agir como humanos.",
            "Dentro da IA, o <strong>Aprendizado de Máquina (AM)</strong> divide-se em três paradigmas citados no material: <strong>aprendizado supervisionado</strong> (usa dados rotulados com resultado esperado), <strong>não supervisionado</strong> e <strong>por reforço</strong>."
          ],
          table: {
            caption: "Exemplo de Aprendizado Supervisionado — Estimativa de Preço de Imóveis (dados rotulados)",
            headers: ["Tamanho (m²)", "Nº de Quartos", "Localização", "Preço Esperado (mil R$)"],
            rows: [
              ["150", "3", "Urbana", "250"],
              ["200", "4", "Suburbana", "300"],
              ["120", "2", "Rural", "180"]
            ]
          },
          analogy:
            "Pense no aprendizado supervisionado como estudar com uma apostila que já tem o gabarito: você mostra características (m², quartos, bairro) e o preço real até o modelo aprender a estimar casas novas.",
          bullets: [
            "<strong>Varejo:</strong> análise de estoque, reconhecimento facial para personalização e detecção de fraudes.",
            "<strong>Saúde:</strong> auxílio a diagnósticos médicos, otimização de tratamentos e gestão hospitalar.",
            "<strong>Indústria automotiva:</strong> veículos autônomos e sistemas ADAS (sinais, pedestres e obstáculos)."
          ]
        },
        {
          id: "m1-l2",
          icon: "🧩",
          title: "2. Representação de Objetos, Cenas e Segmentação",
          body: [
            "A visão computacional combina dois pilares: <strong>Processamento de imagem</strong> (filtragem, segmentação, detecção de bordas) e <strong>Aprendizado de máquina</strong> (algoritmos que reconhecem padrões visuais).",
            "Para interpretar o mundo real, os sistemas extraem características hierárquicas (bordas → texturas → formas), reconstroem objetos em <strong>Modelagem 3D</strong> a partir de imagens 2D e compreendem o <strong>contexto espacial</strong> (posição relativa `(x, y)` entre móveis ou objetos)."
          ],
          bullets: [
            "<strong>Segmentação semântica:</strong> atribui um rótulo de classe a <em>cada pixel</em> da imagem (rua, carro, pedestre).",
            "<strong>Segmentação de instâncias:</strong> além do rótulo por pixel, distingue <em>individualmente</em> cada objeto da mesma classe (essencial para objetos sobrepostos ou tomografias 3D).",
            "<strong>Desafios reais:</strong> variações de iluminação, oclusões, distorções, além de privacidade e segurança de dados visuais."
          ],
          analogy:
            "Na segmentação semântica, todos os carros da foto recebem a mesma tinta laranja ('é carro'). Na segmentação de instâncias, a IA separa 'Carro 1' e 'Carro 2', permitindo contar quantos existem."
        },
        {
          id: "m1-l3",
          icon: "☁️",
          title: "3. Arquiteturas: CNNs, RNNs, GANs e Nuvem (IaaS/PaaS/SaaS)",
          body: [
            "Diferentes tarefas visuais pedem arquiteturas específicas, muitas vezes executadas em provedores de nuvem como <strong>AWS (Amazon Rekognition)</strong>, <strong>Microsoft Azure (Azure Computer Vision)</strong> e <strong>Google Cloud Platform (GCP)</strong>."
          ],
          table: {
            caption: "Comparativo das Arquiteturas e Modelos de Nuvem em Visão Computacional",
            headers: ["Conceito", "Como funciona", "Onde brilha na prática"],
            rows: [
              ["CNNs", "Camadas convolucionais + pooling + densas", "Classificação, reconhecimento facial, exames médicos"],
              ["RNNs", "Conexões retroativas com memória interna", "Análise temporal de vídeo, gestos, ações e fluxo em lojas"],
              ["GANs", "Jogo de minimax: Gerador cria vs. Discriminador avalia", "Imagens sintéticas, super-resolução, colorização (atenção ética a deepfakes!)"],
              ["IaaS / PaaS / SaaS", "VMs sob controle (IaaS), plataforma pronta (PaaS), API gerenciada (SaaS)", "Escalabilidade sob demanda para pequenos ou grandes volumes de imagens"]
            ]
          },
          analogy:
            "Nas GANs, o Gerador é como um falsificador de quadros e o Discriminador é o perito de arte. A competição contínua faz o Gerador evoluir de borrões até imagens quase realistas."
        },
        {
          id: "m1-l4",
          icon: "🐍",
          title: "4. Python na Prática: Pré-processamento, MNIST e Matriz de Confusão",
          body: [
            "Em Python, manipulamos imagens com <strong>OpenCV</strong>, <strong>Pillow (PIL)</strong> e <strong>scikit-image</strong>, e treinamos redes profundas com <strong>TensorFlow</strong>, <strong>Keras</strong> e <strong>PyTorch</strong>.",
            "Antes de treinar, aplicamos <strong>pré-processamento</strong> (redimensionar, normalizar pixels dividindo por 255 para `[0, 1]`, remover ruído) e <strong>data augmentation</strong> (rotação, espelhamento, brilho) para ampliar a diversidade dos exemplos.",
            "No roteiro prático da base <strong>MNIST</strong> (70.000 dígitos manuscritos `28×28`: 60.000 treino e 10.000 teste), o modelo original com 3 camadas `Conv2D` obteve <strong>9.914 acertos (99,14% — 86 erros)</strong>. Quando a 3ª camada convolucional foi comentada, os acertos caíram para <strong>9.882 (98,82% — 118 erros)</strong>!"
          ],
          code: {
            label: "Python (Google Colab) — CNN para MNIST + Matriz de Confusão",
            snippet: `import tensorflow as tf
from tensorflow.keras import layers, models
from keras.datasets import mnist

# 1. Carregar e normalizar pixels para o intervalo [0, 1]
(train_images, train_labels), (test_images, test_labels) = mnist.load_data()
train_images = train_images.reshape((60000, 28, 28, 1)).astype('float32') / 255
test_images  = test_images.reshape((10000, 28, 28, 1)).astype('float32') / 255

# 2. Codificação one-hot dos rótulos (0 a 9)
train_labels = tf.keras.utils.to_categorical(train_labels)
test_labels  = tf.keras.utils.to_categorical(test_labels)

# 3. Arquitetura CNN com 3 camadas convolucionais
model = models.Sequential([
    layers.Conv2D(32, (3, 3), activation='relu', input_shape=(28, 28, 1)),
    layers.MaxPooling2D((2, 2)),
    layers.Conv2D(64, (3, 3), activation='relu'),
    layers.MaxPooling2D((2, 2)),
    layers.Conv2D(64, (3, 3), activation='relu'), # Comentar esta camada aumenta erros!
    layers.Flatten(),
    layers.Dense(64, activation='relu'),
    layers.Dense(10, activation='softmax')
])

model.compile(optimizer='adam', loss='categorical_crossentropy', metrics=['accuracy'])
model.fit(train_images, train_labels, epochs=5, batch_size=64,
          validation_data=(test_images, test_labels))`
          }
        }
      ],
      images: [
        { src: "MeusIAmd/t2/imagens/05_arquitetura_cnn_fluxo.jpg", title: "Fluxo de uma CNN", desc: "Entrada visual passando por camadas hierárquicas até a classificação final." },
        { src: "MeusIAmd/t2/imagens/08_segmentacao_semantica.jpg", title: "Segmentação Semântica Urbana", desc: "Cada pixel recebe um rótulo de classe (carros em laranja, pista em rosa, pedestres em vermelho)." },
        { src: "MeusIAmd/t2/imagens/11_segmentacao_instancias_torax_3d.jpg", title: "Segmentação de Instâncias 3D (Tórax)", desc: "Estruturas anatômicas separadas individualmente em tomografia 3D." },
        { src: "MeusIAmd/t2/imagens/13_esquema_gan.jpg", title: "Funcionamento de uma GAN", desc: "Gerador refinando a imagem até o Discriminador aprová-la no jogo minimax." },
        { src: "MeusIAmd/t2/imagens/19_augmentacao_imagens_gato.jpg", title: "Data Augmentation", desc: "Imagem original comparada com versões rotacionada a 45° e espelhada." },
        { src: "MeusIAmd/t2/imagens/20_base_mnist.jpg", title: "Amostras da Base MNIST", desc: "Dígitos manuscritos em tons de cinza (28×28 pixels) usados no treinamento." },
        { src: "MeusIAmd/t2/imagens/21_matriz_confusao_original.jpg", title: "Matriz de Confusão (3 Conv2D)", desc: "9.914 acertos de 10.000 (86 erros). Dígito 9 com 993 acertos." },
        { src: "MeusIAmd/t2/imagens/22_matriz_confusao_modificada.jpg", title: "Matriz de Confusão (2 Conv2D)", desc: "Sem a 3ª camada Conv2D: 9.882 acertos (118 erros). Dígito 9 caiu para 968." }
      ],
      englishCards: [
        {
          term: "Supervised Learning",
          en: "Supervised learning uses labeled datasets to train models.",
          pt: "O aprendizado supervisionado usa conjuntos de dados rotulados para treinar modelos.",
          context: "Base de documentações de ML e explicação do exemplo de preços de imóveis."
        },
        {
          term: "Data Augmentation",
          en: "Data augmentation improves model generalization by rotating and flipping images.",
          pt: "O aumento de dados melhora a generalização do modelo ao rotacionar e espelhar imagens.",
          context: "Usado ao justificar pré-processamento quando o dataset de imagens é limitado."
        },
        {
          term: "Semantic vs. Instance Segmentation",
          en: "Semantic segmentation classifies every pixel, while instance segmentation separates overlapping objects.",
          pt: "A segmentação semântica classifica cada pixel, enquanto a de instâncias separa objetos sobrepostos.",
          context: "Especificação técnica em projetos de saúde, varejo e veículos autônomos."
        },
        {
          term: "Confusion Matrix",
          en: "Check the confusion matrix to see which digits are being misclassified.",
          pt: "Verifique a matriz de confusão para ver quais dígitos estão sendo classificados incorretamente.",
          context: "Análise prática após rodar previsões com TensorFlow + Seaborn."
        },
        {
          term: "Cloud Scalability (PaaS / SaaS)",
          en: "We deployed our computer vision pipeline on a PaaS cloud environment for scalability.",
          pt: "Implantamos nosso pipeline de visão computacional em nuvem PaaS para escalabilidade.",
          context: "Reuniões de arquitetura com AWS Rekognition, Azure Computer Vision ou GCP."
        }
      ],
      practice: {
        type: "mod1",
        orderExercise: {
          title: "Atividade 1: Ordene o Pipeline de Visão Computacional",
          instructions: "Use os botões ↑ e ↓ para colocar as 5 etapas de construção de um modelo de visão computacional na ordem lógica correta.",
          correctOrder: [
            "Coletar e rotular o conjunto de imagens de treinamento e teste (ex.: MNIST).",
            "Aplicar pré-processamento: redimensionar, normalizar pixels para [0, 1] e usar data augmentation.",
            "Definir a arquitetura da rede neural (camadas convolucionais, pooling e densas).",
            "Compilar com função de perda/otimizador e treinar iterativamente ao longo de épocas.",
            "Avaliar o modelo no conjunto de teste com Precisão, Recall, F1-score e Matriz de Confusão."
          ]
        },
        matchExercise: {
          title: "Atividade 2: Escolha a Arquitetura ou Modelo de Nuvem Ideal",
          instructions: "Relacione cada necessidade empresarial à tecnologia correta apresentada no Módulo 1.",
          options: ["CNN", "RNN", "GAN", "SaaS (ex.: Rekognition)", "Segmentação de Instâncias"],
          items: [
            { prompt: "Analisar sequência de quadros em vídeo para reconhecer gestos e tempo de permanência", answer: "RNN" },
            { prompt: "Criar imagens sintéticas de produtos ou melhorar resolução via jogo minimax", answer: "GAN" },
            { prompt: "Consumir serviço pronto de reconhecimento facial na nuvem sem gerenciar infraestrutura", answer: "SaaS (ex.: Rekognition)" },
            { prompt: "Separar e contar individualmente cada caixa sobreposta na prateleira", answer: "Segmentação de Instâncias" },
            { prompt: "Extrair bordas, texturas e formas para classificar dígitos ou exames estáticos", answer: "CNN" }
          ]
        }
      },
      quiz: [
        {
          q: "Qual evento histórico marcou a criação do termo 'Inteligência Artificial' e qual exemplo ilustra o Aprendizado Supervisionado no material?",
          options: [
            "Conferência de Harvard (1980) e agrupamento de clientes sem rótulos.",
            "Conferência em Dartmouth College (1956) e previsão do preço de imóveis com dados rotulados (m², quartos, localização).",
            "Competição ImageNet (2012) e jogo de xadrez por tentativa e erro.",
            "Conferência do MIT (1998) e criação de deepfakes com GANs."
          ],
          answer: 1,
          explanation: "O termo IA surgiu em 1956 em Dartmouth College. No aprendizado supervisionado, fornecemos entradas junto aos resultados esperados (rótulos), como na tabela de características e preços de imóveis."
        },
        {
          q: "Qual é a diferença essencial entre Segmentação Semântica e Segmentação de Instâncias?",
          options: [
            "A semântica funciona apenas em 3D, enquanto a de instâncias só funciona em escala de cinza.",
            "A semântica conta objetos separados, enquanto a de instâncias apenas classifica a imagem inteira.",
            "A semântica rotula cada pixel por classe; a de instâncias também distingue individualmente cada objeto da mesma classe.",
            "Ambas produzem exatamente a mesma saída, mudando apenas o framework Python."
          ],
          answer: 2,
          explanation: "A segmentação semântica dá o mesmo rótulo a todos os pixels da classe 'carro'; a segmentação de instâncias separa individualmente cada carro, fundamental quando há objetos próximos ou sobrepostos."
        },
        {
          q: "Por que as Redes Neurais Recorrentes (RNNs) são destacadas para análise de vídeo em lojas e vigilância?",
          options: [
            "Porque não utilizam dados de treinamento.",
            "Porque possuem conexões retroativas e memória interna que capturam dependências temporais ao longo de sequências.",
            "Porque substituem a necessidade de câmeras digitais.",
            "Porque atuam exclusivamente no modelo de nuvem IaaS."
          ],
          answer: 1,
          explanation: "Em vídeo, a ordem dos quadros importa (ações como caminhar, correr ou furtar). As RNNs mantêm estado/memória interna para que eventos anteriores influenciem a análise atual."
        },
        {
          q: "Como funciona uma Rede Generativa Adversarial (GAN)?",
          options: [
            "Um Gerador cria amostras sintéticas e um Discriminador avalia se são reais ou falsas, competindo em um jogo de minimax.",
            "Um único modelo apenas converte imagens coloridas em escala de cinza.",
            "Duas redes rotulam pixels de tomografias sem gerar nenhum dado novo.",
            "É um serviço de nuvem exclusivo para armazenamento de planilhas."
          ],
          answer: 0,
          explanation: "A competição contínua (cooperação indireta no jogo minimax) refina tanto o Gerador quanto o Discriminador, gerando imagens cada vez mais realistas — exigindo atenção ética contra deepfakes."
        },
        {
          q: "No experimento prático com MNIST em Python/TensorFlow, qual foi o impacto real de comentar a 3ª camada Conv2D?",
          options: [
            "O modelo atingiu 100% de acurácia por ter menos camadas.",
            "O TensorFlow impediu a execução do notebook.",
            "A matriz de confusão passou a exibir mais erros (de 86 para 118 em 10.000 testes), pois menos características visuais foram extraídas.",
            "As imagens deixaram de ser 28×28 pixels."
          ],
          answer: 2,
          explanation: "Ao remover a 3ª camada convolucional, a rede perdeu poder de extração de padrões complexos (os acertos no dígito 9, por exemplo, caíram de 993 para 968)."
        }
      ],
      simulation: {
        role: "Cientista de Dados Jr. na VarejoVisão",
        scenario:
          "Você foi contratado(a) pela rede de supermercados VarejoVisão para lançar um projeto piloto de Visão Computacional. A diretoria quer: (1) contar unidades de produtos colados nas prateleiras, (2) melhorar o modelo mesmo tendo poucas fotos de cada produto, e (3) subir um piloto rápido sem equipe de infraestrutura.",
        steps: [
          {
            prompt: "Decisão 1/3: As embalagens nas prateleiras ficam encostadas umas nas outras. Qual abordagem visual você recomenda para contar cada unidade separadamente?",
            choices: [
              { text: "Classificação simples da foto inteira da prateleira.", quality: "bad", feedback: "A classificação simples só diria 'há produtos na prateleira', sem localizar nem separar cada item individual." },
              { text: "Segmentação de instâncias, pois além do rótulo por pixel ela separa individualmente cada objeto da mesma classe.", quality: "best", feedback: "Excelente! A segmentação de instâncias distingue objetos sobrepostos ou encostados, ideal para contagem de estoque." },
              { text: "Conversão simples para escala de cinza com Pillow.", quality: "suboptimal", feedback: "Converter para cinza é apenas uma operação de pré-processamento — não resolve sozinha a contagem individual de objetos." }
            ]
          },
          {
            prompt: "Decisão 2/3: Você tem poucas fotos de cada produto e a iluminação das lojas varia muito. O que fazer antes de treinar a CNN?",
            choices: [
              { text: "Treinar com as imagens cruas sem normalizar, pois o TensorFlow resolve iluminação automaticamente.", quality: "bad", feedback: "Sem normalização e diversidade, a rede sofre com variações de iluminação e tende a errar em lojas diferentes." },
              { text: "Aplicar pré-processamento (redimensionamento, normalização para [0, 1]) e Data Augmentation (rotação, espelhamento, brilho/contraste).", quality: "best", feedback: "Perfeito! O pré-processamento padroniza a entrada e a augmentação gera variações realistas que aumentam a robustez da CNN." },
              { text: "Remover camadas convolucionais para o modelo aprender mais rápido.", quality: "suboptimal", feedback: "Como vimos na matriz de confusão do MNIST, remover camadas convolucionais tende a aumentar os erros de classificação." }
            ]
          },
          {
            prompt: "Decisão 3/3: O piloto precisa ir ao ar em 3 semanas, sem equipe para gerenciar servidores virtuais, e haverá câmeras em áreas com clientes. Como implantar?",
            choices: [
              { text: "Adotar serviços gerenciados na nuvem (PaaS/SaaS, como AWS Rekognition ou Azure Computer Vision) aliados a cuidados de privacidade dos dados visuais.", quality: "best", feedback: "Ótima decisão executiva! PaaS/SaaS oferecem escalabilidade rápida sem manter infraestrutura, e cuidar da privacidade evita riscos éticos e legais." },
              { text: "Subir tudo em IaaS configurando máquinas virtuais do zero e gravar rostos sem aviso.", quality: "bad", feedback: "IaaS exige mais gestão de infraestrutura e ignorar a privacidade dos clientes viola princípios éticos destacados no módulo." },
              { text: "Usar uma GAN para gerar rostos falsos de clientes.", quality: "suboptimal", feedback: "GANs não resolvem o problema de implantação de inventário e ainda ampliam preocupações éticas." }
            ]
          }
        ]
      },
      gaps: [
        { title: "Aprendizado Não Supervisionado e por Reforço sem exemplos", detail: "O MD lista os três tipos de AM, mas só explica e exemplifica o aprendizado supervisionado (tabela de imóveis)." },
        { title: "Fórmulas de Precisão, Recall e F1-score ausentes", detail: "As métricas são citadas diversas vezes, mas sem definição matemática nem explicação de VP/FP/VN/FN." },
        { title: "Código ausente para OpenCV, Pillow, PyTorch, RNNs e GANs", detail: "Essas bibliotecas e arquiteturas são apresentadas conceitualmente, porém o único código prático é TensorFlow/Keras (CNN) + Seaborn." },
        { title: "Conceitos no código sem explicação teórica", detail: "`one-hot encoding`, otimizador `adam` e a escolha de `epochs=5` / `batch_size=64` aparecem no script MNIST sem introdução prévia." },
        { title: "Ética e LGPD abordados de forma breve", detail: "Cita privacidade, viés e deepfakes, mas não orienta sobre consentimento ou legislação brasileira (LGPD)." }
      ]
    },

    /* ========================================================================
       MÓDULO 2 — Fonte: MeusIAmd/t1/Tema_2_Redes_Neurais_Convolucionais.md
       ======================================================================== */
    {
      id: "mod2",
      number: 2,
      icon: "🧠",
      shortTitle: "CNNs por Dentro",
      title: "Módulo 2: Redes Neurais Convolucionais (CNN) por Dentro",
      sourceFile: "MeusIAmd/t1/Tema_2_Redes_Neurais_Convolucionais.md",
      sourceTag: "Fonte: t1 (Tema 2)",
      bannerImage: "MeusIAmd/t1/imagens/01_capa_redes_neurais_convolucionais.jpg",
      summary:
        "Abra a caixa-preta das CNNs: inspiração no córtex visual (Hubel & Wiesel), matemática da convolução, padding, stride, pooling, ativações, hiperparâmetros, arquiteturas históricas (LeNet-5 a SENet) e pipeline prático.",
      objectives: [
        "Relacionar as CNNs aos campos receptores locais do córtex visual (Hubel e Wiesel) e ao neocognitron (Fukushima).",
        "Executar o produto de Hadamard de uma convolução 3×3 e calcular dimensões de saída com O = (I - K + 2P)/S + 1.",
        "Diferenciar parâmetros treináveis de hiperparâmetros (estruturais e de treinamento), funções de ativação, funções de perda e otimizadores.",
        "Distinguir a evolução das arquiteturas LeNet-5, AlexNet, GoogLeNet, VGGNet, ResNet, Xception e SENet e o valor da transferência de aprendizado (RAD)."
      ],
      lessons: [
        {
          id: "m2-l1",
          icon: "🔬",
          title: "1. Do Córtex Visual à Camada de Convolução (CONV)",
          body: [
            "A inspiração das CNNs veio dos experimentos de <strong>David H. Hubel e Torsten Wiesel</strong> (1958–1968; Nobel em 1981) com gatos e macacos: neurônios do córtex visual têm pequenos <strong>campos receptores locais</strong> que reagem a padrões específicos (como linhas horizontais) e se sobrepõem para formar padrões complexos. Em 1980, Fukushima propôs o <strong>neocognitron</strong>, precursor das CNNs modernas.",
            "Na camada <strong>CONV</strong>, um filtro (<em>kernel</em>) desliza sobre a matriz da imagem aplicando multiplicação elemento a elemento (<strong>produto de Hadamard</strong>) e somando os produtos para gerar o <strong>mapa de características</strong>."
          ],
          formula: {
            label: "Exemplo Matricial do Material (Submatriz 3×3 * Kernel 3×3)",
            text: "(1×1 + 0×2 + 0×3) + (1×4 + 1×5 + 1×6) + (0×7 + 0×8 + 1×9) = 1 + 4 + 5 + 6 + 9 = 25"
          },
          analogy:
            "Imagine passar uma lupa 3×3 pixel por pixel sobre uma fotografia. Cada lupa é treinada para 'acender' quando encontra um tipo de detalhe (bordas, cantos, curvas) — e o resultado dessa varredura é o mapa de características."
        },
        {
          id: "m2-l2",
          icon: "📐",
          title: "2. Padding, Stride, Pooling, Ativações e Camada Densa",
          body: [
            "Para controlar o tamanho dos mapas de características, usamos <strong>Padding</strong> (preenchimento, geralmente com zeros — <em>zero-padding</em>: <em>Valid</em> sem zeros, <em>Same</em> mantém o tamanho, <em>Full</em> aumenta) e <strong>Stride</strong> (tamanho do passo do kernel).",
            "A <strong>camada de Pooling (POOL)</strong> não possui pesos treináveis: apenas reduz a dimensão usando <strong>Max pooling</strong> (preserva os picos/recursos detectados) ou <strong>Average pooling</strong> (média), diminuindo custo de memória e risco de <em>overfitting</em>. Ao final, os dados são achatados (<em>Flatten</em>) e passam pela <strong>camada totalmente conectada (Dense)</strong>."
          ],
          formula: {
            label: "Fórmula das Dimensões da Saída (Mapa de Características)",
            text: "O = (I - K + 2P) / S + 1   |   Ex.: I=4, K=2, P=1, S=2 → O = (4 - 2 + 2)/2 + 1 = 3"
          },
          table: {
            caption: "Funções de Ativação em CNNs",
            headers: ["Função", "Fórmula", "Uso típico"],
            rows: [
              ["Sigmoide", "σ(s) = 1 / (1 + e⁻ˢ)", "Saída contínua entre 0 e 1"],
              ["Tanh", "tanh(s) = 2σ(2s) - 1", "Saída centrada entre -1 e 1"],
              ["ReLU", "ReLU(s) = max{0, s}", "Mais utilizada nas camadas convolucionais e ocultas"],
              ["Softmax", "pᵢ = eᶻⁱ / Σ eᶻʲ", "Camada de saída multiclasse (gera probabilidades que somam 1)"]
            ]
          }
        },
        {
          id: "m2-l3",
          icon: "🎛️",
          title: "3. Parâmetros vs. Hiperparâmetros e Treinamento (Backpropagation)",
          body: [
            "<strong>Parâmetros</strong> são otimizados automaticamente durante o treino (valores dos filtros/<em>kernels</em> e pesos sinápticos). <strong>Hiperparâmetros</strong> são escolhidos previamente pelo projetista: estruturais (<em>kernel</em>, <em>stride</em>, <em>padding</em>, camadas ocultas, <strong>Dropout</strong>) e de treinamento (<strong>taxa de aprendizagem η</strong>, <strong>momentum γ ∈ [0,5; 0,9]</strong>, <strong>épocas</strong>, <strong>batch size</strong> e inicialização de pesos).",
            "O treinamento via <strong>retropropagação (backpropagation)</strong> alterna duas fases: <em>forward</em> (calcula a previsão) e <em>backward</em> (propaga o erro da função de perda — <strong>Entropia Cruzada</strong> para classificação ou <strong>MSE</strong> para regressão — atualizando os pesos via Gradiente de Descida, <strong>SGD</strong> ou <strong>Nesterov</strong>)."
          ],
          bullets: [
            "<strong>Underfitting:</strong> poucas épocas ou rede simples demais — não aprende os padrões dos dados.",
            "<strong>Overfitting:</strong> épocas em excesso — decora o treino e falha em dados novos; combatido com <strong>Dropout</strong> e <strong>Pooling</strong>.",
            "<strong>4 tarefas de Visão Computacional:</strong> Classificação (rótulo), Localização (moldura de 1 objeto), Detecção (múltiplos objetos) e Segmentação (classifica e delimita precisamente)."
          ]
        },
        {
          id: "m2-l4",
          icon: "🏆",
          title: "4. Evolução das Arquiteturas (ILSVRC) e LeNet-5 em 12 Etapas",
          body: [
            "Bases padronizadas como <strong>MNIST</strong> e competições como o <strong>ILSVRC (ImageNet)</strong> impulsionaram saltos históricos nas arquiteturas de CNNs. Na prática corporativa, reutilizar essas redes pré-treinadas (<strong>Transferência de Aprendizado</strong>) acelera projetos em ciclos ágeis <strong>RAD</strong> (<em>Rapid Application Development</em>)."
          ],
          table: {
            caption: "Linha do Tempo das Principais Arquiteturas CNN do Módulo",
            headers: ["Arquitetura (Ano)", "Destaque / Inovação Principal", "Marco de Desempenho"],
            rows: [
              ["LeNet-5 (1998)", "8 camadas, entrada 32×32 (MNIST com zero-padding), filtros 5×5, AveragePooling", "Dígitos manuscritos em cheques; 97,42% na prática do módulo"],
              ["AlexNet (2012)", "Camadas conv empilhadas, MaxPooling, Dropout, Data Augmentation, ReLU, SGD+momentum", "Venceu ILSVRC 2012 (erro 17% vs. 26%); inspirou ZF Net (2013)"],
              ["GoogLeNet / Inception (2014)", "Módulos Inception combinando filtros 1×1, 3×3 e 5×5 em paralelo", "Venceu ILSVRC 2014 (erro < 6,67%)"],
              ["VGGNet (2014)", "Arquitetura uniforme com 16 camadas conv usando apenas filtros 3×3", "2º lugar ILSVRC 2014 (92,7% de precisão no ImageNet)"],
              ["ResNet (2015)", "152 camadas com conexões de salto (atalho / blocos residuais)", "Venceu ILSVRC 2015 (erro < 3,6%)"],
              ["Xception", "36 camadas conv em 14 módulos com convolução separável em profundidade", "Evolução eficiente da GoogLeNet (François Chollet)"],
              ["SENet (2017)", "Blocos Squeeze-and-Excitation que ponderam canais adaptativamente", "Venceu ILSVRC 2017 (erro de 2,25%)"]
            ]
          },
          bullets: [
            "<strong>Pipeline LeNet-5 (12 etapas descritas no t1):</strong> MNIST (55k treino, 5k validação, 10k teste) → `numpy.pad` de 28×28 para 32×32 → normalização `/255` → dimensões `32 → 28 → 14 → 10 → 5` → 400 nós → 120 filtros → 84 densos → 10 classes Softmax → avaliação com <strong>loss 0.0845</strong> e <strong>acurácia 97,42%</strong>."
          ]
        }
      ],
      images: [
        { src: "MeusIAmd/t1/imagens/01_capa_redes_neurais_convolucionais.jpg", title: "Capa — Redes Neurais Convolucionais", desc: "Ilustração oficial do Tema 2 (CNNs em Deep Learning)." },
        { src: "MeusIAmd/t1/imagens/02_modulo1_fundamentos_cnn.jpg", title: "Módulo 1 — Fundamentos de CNNs", desc: "Camadas CONV, Padding, Pooling, funções de ativação e treinamento." },
        { src: "MeusIAmd/t1/imagens/03_modulo2_arquiteturas_cnn.jpg", title: "Módulo 2 — Arquiteturas CNN", desc: "Evolução histórica de LeNet-5 até ResNet, Xception e SENet." },
        { src: "MeusIAmd/t1/imagens/04_modulo3_classificacao_imagens_cnn.jpg", title: "Módulo 3 — Classificação com LeNet-5", desc: "Projeto em 12 etapas com TensorFlow e base MNIST." }
      ],
      englishCards: [
        {
          term: "Stride & Kernel",
          en: "The convolutional kernel slides across the input image with a stride of 1.",
          pt: "O filtro convolucional desliza sobre a imagem de entrada com passo igual a 1.",
          context: "Configuração de camadas `Conv2D(filters, kernel_size, strides)` em Keras."
        },
        {
          term: "Dropout & Overfitting",
          en: "Add a Dropout layer to prevent overfitting on the training set.",
          pt: "Adicione uma camada de Dropout para evitar sobreajuste no conjunto de treinamento.",
          context: "Diagnóstico quando `loss` cai e `val_loss` sobe durante as épocas."
        },
        {
          term: "Same Padding",
          en: "Use Same Padding to preserve the spatial dimensions of the feature map.",
          pt: "Use Same Padding para preservar as dimensões espaciais do mapa de características.",
          context: "Parâmetro `padding='same'` vs. `padding='valid'` em redes profundas."
        },
        {
          term: "ReLU & Softmax",
          en: "ReLU is used in hidden layers, while Softmax outputs class probabilities.",
          pt: "ReLU é usada nas camadas ocultas, enquanto Softmax gera probabilidades das classes.",
          context: "Definição das funções de ativação em modelos de classificação multiclasse."
        },
        {
          term: "Transfer Learning",
          en: "Transfer learning with pre-trained ResNet weights speeds up development significantly.",
          pt: "A transferência de aprendizado com pesos pré-treinados da ResNet acelera muito o desenvolvimento.",
          context: "Projetos corporativos com ciclos ágeis (RAD)."
        }
      ],
      practice: {
        type: "mod2",
        archMatch: {
          title: "Atividade 2: Conecte Cada Arquitetura CNN à Sua Inovação",
          instructions: "Associe corretamente as arquiteturas históricas aos marcos descritos no Módulo 2.",
          options: ["LeNet-5 (1998)", "AlexNet (2012)", "GoogLeNet / Inception (2014)", "VGGNet (2014)", "ResNet (2015)", "Xception", "SENet (2017)"],
          items: [
            { prompt: "152 camadas usando conexões de salto (atalho) em blocos residuais (erro < 3,6%)", answer: "ResNet (2015)" },
            { prompt: "Módulos que combinam filtros 1×1, 3×3 e 5×5 em paralelo com same padding", answer: "GoogLeNet / Inception (2014)" },
            { prompt: "Pioneira de Yann LeCun com 8 camadas e AveragePooling para dígitos 32×32", answer: "LeNet-5 (1998)" },
            { prompt: "Blocos Squeeze-and-Excitation para ponderar canais adaptativamente (erro 2,25%)", answer: "SENet (2017)" },
            { prompt: "16 camadas convolucionais uniformes usando apenas filtros 3×3 (92,7% no ImageNet)", answer: "VGGNet (2014)" },
            { prompt: "Convolução separável em profundidade distribuída em 14 módulos (François Chollet)", answer: "Xception" },
            { prompt: "Venceu ILSVRC 2012 com erro de 17% usando MaxPooling, Dropout e SGD com momentum", answer: "AlexNet (2012)" }
          ]
        }
      },
      quiz: [
        {
          q: "Qual descoberta biológica serviu de base conceitual para as Redes Neurais Convolucionais?",
          options: [
            "O funcionamento do ouvido interno humano.",
            "Os experimentos de Hubel e Wiesel sobre campos receptores locais no córtex visual que se combinam para reconhecer padrões.",
            "A invenção dos aceleradores TPU pelo Google.",
            "A decomposição de palavras em morfemas."
          ],
          answer: 1,
          explanation: "Hubel e Wiesel (Nobel de 1981) demonstraram que neurônios do córtex visual respondem a regiões locais específicas e se sobrepõem para formar percepções complexas."
        },
        {
          q: "Usando O = (I - K + 2P)/S + 1 na 1ª camada da LeNet-5 (I = 32, K = 5, P = 0, S = 1), qual é o tamanho da saída O?",
          options: ["32", "28", "14", "25"],
          answer: 1,
          explanation: "Substituindo os valores: O = (32 - 5 + 2×0)/1 + 1 = 27 + 1 = 28. O mapa sai com dimensão 28×28."
        },
        {
          q: "O que diferencia um parâmetro de um hiperparâmetro em uma CNN?",
          options: [
            "Parâmetros (pesos e valores dos kernels) são ajustados automaticamente pelo treinamento; hiperparâmetros (stride, padding, batch size, taxa de aprendizagem) são definidos antes pelo projetista.",
            "Hiperparâmetros são aprendidos pela Softmax; parâmetros são escolhidos à mão.",
            "Camadas de pooling concentram a maior parte dos pesos treináveis.",
            "Não existe diferença técnica entre os dois."
          ],
          answer: 0,
          explanation: "O projetista configura os hiperparâmetros (estruturais e de treinamento) antes de treinar; o algoritmo de backpropagation otimiza automaticamente os parâmetros (kernels e pesos densos)."
        },
        {
          q: "Qual arquitetura introduziu conexões de salto (blocos residuais) para treinar 152 camadas sem degradação de desempenho?",
          options: ["LeNet-5", "VGGNet", "ResNet", "AlexNet"],
          answer: 2,
          explanation: "A ResNet (Microsoft, 2015) somou a entrada de uma camada à saída de camadas superiores (atalho), evitando a degradação em redes muito profundas e atingindo erro < 3,6% no ILSVRC."
        },
        {
          q: "Na comparação entre modelos na Enxergue Mais S.A., qual prática garante uma avaliação justa da eficácia de uma nova CNN?",
          options: [
            "Escolher uma métrica diferente para cada modelo testado.",
            "Avaliar o modelo apenas nas imagens usadas durante o treinamento.",
            "Aplicar uma medida de qualidade comum em massas de dados separadas (treino, validação e teste) com cenários simples e complexos.",
            "Escolher sempre a arquitetura mais recente sem testar."
          ],
          answer: 2,
          explanation: "Comparar modelos exige uma métrica comum e separação rigorosa entre conjuntos de treinamento, validação e teste para comprovar generalização."
        }
      ],
      simulation: {
        role: "Engenheiro(a) de ML na Estrutura Neural S.A. (consultoria para Enxergue Mais S.A.)",
        scenario:
          "A Enxergue Mais S.A. expandiu sua solução de segurança patrimonial para o varejo físico (identificação de peças de vestuário). Porém, após treinar uma CNN própria, o erro de treinamento (`loss`) caiu para 0.01 enquanto o erro de validação (`val_loss`) disparou para 0.85!",
        steps: [
          {
            prompt: "Decisão 1/3: O que as curvas `loss = 0.01` e `val_loss = 0.85` indicam imediatamente?",
            choices: [
              { text: "Underfitting — a rede ainda não aprendeu nada dos dados de treino.", quality: "bad", feedback: "No underfitting, tanto o erro de treino quanto o de validação ficam altos. Aqui o erro de treino está baixíssimo!" },
              { text: "Overfitting — a rede se superespecializou nos dados de treino e perdeu capacidade de generalizar para clientes novos.", quality: "best", feedback: "Diagnóstico certeiro! Grande distância entre erro de treino baixo e erro de validação alto é o sintoma clássico de overfitting." },
              { text: "A função Softmax parou de somar 1.", quality: "suboptimal", feedback: "A Softmax sempre normaliza probabilidades para soma 1; o problema está na generalização do treinamento." }
            ]
          },
          {
            prompt: "Decisão 2/3: Qual combinação de ajustes de hiperparâmetros combate diretamente esse overfitting?",
            choices: [
              { text: "Dobrar a quantidade de épocas e remover as camadas de Pooling.", quality: "bad", feedback: "Mais épocas sem regularização e menos pooling tendem a piorar ainda mais o overfitting!" },
              { text: "Inserir camada Dropout, ajustar a quantidade de épocas e ampliar a variedade de imagens de treinamento.", quality: "best", feedback: "Perfeito! O Dropout desliga neurônios aleatoriamente no treino para evitar superespecialização, e controlar épocas + diversidade melhora a generalização." },
              { text: "Trocar a camada de saída Softmax por MSE.", quality: "suboptimal", feedback: "Para classificação multiclasse de roupas, a saída adequada é Softmax com Entropia Cruzada — MSE é para regressão contínua." }
            ]
          },
          {
            prompt: "Decisão 3/3: O diretor quer lançar em curto prazo (ciclo ágil RAD) um novo detector de objetos de risco. Como entregar rápido e comprovar qualidade?",
            choices: [
              { text: "Usar Transferência de Aprendizado com arquitetura pré-treinada (como ResNet) e validar com métrica comum em conjunto de teste separado.", quality: "best", feedback: "Excelente! Modelos pré-treinados aceleram ciclos RAD mantendo alta precisão, e a métrica comum comprova a superioridade frente ao modelo antigo." },
              { text: "Criar uma arquitetura inédita de 200 camadas e treinar do zero com poucas fotos.", quality: "bad", feedback: "Treinar do zero uma rede gigantesca com poucos dados é caro, lento e muito propenso a overfitting." },
              { text: "Entregar sem documentação nem testes práticos, apenas citando que CNNs são modernas.", quality: "suboptimal", feedback: "Como ensinado no case da Estrutura Neural S.A., documentação clara e testes práticos com métricas comuns são indispensáveis." }
            ]
          }
        ]
      },
      gaps: [
        { title: "Códigos Python da LeNet-5 ausentes no PDF original", detail: "As caixas de código das 12 etapas (páginas 47–59 do PDF fonte) vieram em branco, mantendo apenas a explicação textual." },
        { title: "6 diagramas conceituais e 3 imagens faltando", detail: "O MD registra que 6 diagramas não renderizaram no PDF, e 3 imagens citadas no texto não existem em MeusIAmd/t1/imagens/ (suprimos com o laboratório interativo neste site!)." },
        { title: "Otimizador Adam ausente na teoria", detail: "A teoria cita Gradiente de Descida, SGD e Nesterov, sem explicar o Adam (muito usado na prática nos Módulos 1 e 3)." },
        { title: "Adaptação moderna da LeNet-5 sem ressalva histórica", detail: "O texto descreve ReLU na LeNet-5 (1998), sem avisar ao iniciante que o artigo original de 1998 usava tanh/sigmoide." },
        { title: "Convolução em imagens coloridas RGB (3 canais) não detalhada", detail: "Todos os exemplos matriciais são 2D em escala de cinza (1 canal), sem mostrar filtros 3D sobre canais R, G e B." }
      ]
    },

    /* ========================================================================
       MÓDULO 3 — Fonte: MeusIAmd/t3/Tema_4_Machine_Learning_Aplicado_para_PLN.md
       ======================================================================== */
    {
      id: "mod3",
      number: 3,
      icon: "💬",
      shortTitle: "ML para PLN e GPT",
      title: "Módulo 3: Machine Learning para Processamento de Linguagem Natural (PLN)",
      sourceFile: "MeusIAmd/t3/Tema_4_Machine_Learning_Aplicado_para_PLN.md",
      sourceTag: "Fonte: t3 (Tema 4)",
      bannerImage: "MeusIAmd/t3/imagens/04_arquitetura_basica_transformer.png",
      summary:
        "Entenda como redes neurais compreendem e geram texto: neurônio artificial, RNNs (BPTT), CNNs 1D, Transformers (Atenção), BERT, GPT e prática em Python com spaCy, Gensim, Scikit-Learn, TensorFlow e Hugging Face.",
      objectives: [
        "Descrever a estrutura essencial de um neurônio artificial (entradas, pesos, somatório, limite θⱼ e ativação) e a natureza sequencial do PLN.",
        "Comparar RNNs (memória interna e BPTT), CNNs 1D para texto, Transformers (paralelização e mecanismo de atenção), BERT e GPT.",
        "Diferenciar frameworks de bibliotecas e selecionar a ferramenta certa (spaCy, Gensim, Scikit-Learn, TensorFlow, Hugging Face Transformers).",
        "Aplicar roteiros em Python para tokenização, POS Tagging, NER, Word2Vec (Machado de Assis) e análise de sentimentos com LSTM, CNN 1D e Transformers."
      ],
      lessons: [
        {
          id: "m3-l1",
          icon: "⚡",
          title: "1. Neurônio Artificial, RNNs e CNNs Aplicadas a Texto",
          body: [
            "No neurônio artificial (`01_estrutura_essencial_rede_neural.png`), entradas `X₁...Xₙ` são multiplicadas por pesos `W₁ⱼ...Wₙⱼ`, somadas pela função de transferência `Σ` e avaliadas com um limiar `θⱼ` por uma função de ativação `f(S)`, produzindo a saída `Oⱼ`.",
            "No PLN, assim como em séries temporais, a <strong>ordem das palavras importa</strong>. As <strong>RNNs</strong> possuem loops (memória interna em estados ocultos `hₜ`), compartilham pesos no tempo e são treinadas com <strong>BPTT (Backpropagation Through Time)</strong>.",
            "Já as <strong>CNNs em PLN</strong> convertem palavras em vetores numéricos (1 dimensão — `Conv1D`) para capturar padrões locais em classificação de texto, documentos e NER."
          ],
          bullets: [
            "<strong>8 aplicações das RNNs em PLN:</strong> modelagem de linguagem, geração de texto, tradução, análise de sentimento, NER, reconhecimento de fala, resumo e chatbots.",
            "<strong>Conversação entre duas RNNs:</strong> é possível, desde que ambos os sistemas tenham sido treinados em bases de dados contextualizadas e semelhantes."
          ]
        },
        {
          id: "m3-l2",
          icon: "✨",
          title: "2. Revolução dos Transformers, BERT e GPT",
          body: [
            "Apresentado em <em>Attention Is All You Need</em> (Vaswani et al., 2017), o <strong>Transformer</strong> eliminou os loops das RNNs, permitindo <strong>processamento paralelo</strong> e capturando relações entre palavras distantes pelo <strong>mecanismo de atenção</strong> (com codificador, decodificador, codificação posicional, conexões residuais e normalização para combater o desaparecimento do gradiente).",
            "Dois gigantes nasceram dessa arquitetura: o <strong>BERT</strong> (codificador bidirecional que olha palavras anteriores e posteriores) e o <strong>GPT (Generative Pre-trained Transformer)</strong> da OpenAI, um modelo generativo <strong>autorregressivo</strong> (gera a próxima palavra com base nas anteriores)."
          ],
          table: {
            caption: "As 2 Grandes Etapas de um Modelo GPT",
            headers: ["Etapa", "Tipo de Aprendizado", "O que o modelo aprende"],
            rows: [
              ["1. Pré-treinamento (Pre-training)", "Não supervisionado em bilhões de palavras (corpus)", "Relações sintáticas e semânticas gerais prevendo a próxima palavra"],
              ["2. Ajuste Fino (Fine-tuning)", "Adaptação direcionada à tarefa", "Especialização para geração, resumo, tradução, Q&A ou atendimento específico"]
            ]
          },
          analogy:
            "A RNN lê um texto por um canudinho (palavra por palavra, cansando-se em frases longas). O Transformer abre a página inteira de uma vez (em paralelo) e liga com setas de 'atenção' todas as palavras que dependem entre si."
        },
        {
          id: "m3-l3",
          icon: "🧰",
          title: "3. Ecossistema de Frameworks Python para PLN",
          body: [
            "Um <strong>framework</strong> oferece uma estrutura padronizada com abstração, modularidade e <strong>componentes reutilizáveis</strong> (escopo amplo), enquanto uma <strong>biblioteca</strong> tem foco mais específico."
          ],
          table: {
            caption: "Guia Rápido: Qual Framework Usar em PLN?",
            headers: ["Framework", "Especialidade Principal", "Recursos de Destaque"],
            rows: [
              ["spaCy", "Processamento linguístico eficiente e preciso", "Tokenização, POS Tagging (`token.pos_`), NER (`doc.ents`), modelos `pt_core_news_sm`"],
              ["Gensim", "Grandes coleções de texto e semântica vetorial", "Word2Vec, FastText, modelagem de tópicos (LSA, LDA) e similaridade"],
              ["Scikit-Learn", "ML de uso geral (pequena/média escala)", "Extração de recursos, classificação, `train_test_split`, `LabelEncoder`"],
              ["TensorFlow", "Deep Learning em larga escala (Google)", "Gerenciamento otimizado de <strong>GPUs</strong> (matrizes paralelas) e <strong>TPUs</strong> (tensores)"],
              ["Transformers (Hugging Face)", "Modelos estado da arte pré-treinados", "BERT, DistilBERT, GPT, T5 e `pipeline('sentiment-analysis')` em poucas linhas"]
            ]
          }
        },
        {
          id: "m3-l4",
          icon: "🧪",
          title: "4. Prática em Python: Por que Pré-treinado Vence Dataset Pequeno?",
          body: [
            "Nos 5 roteiros práticos do módulo, vemos: (1) <strong>spaCy</strong> analisando português (`Brasil LOC`), (2) <strong>Gensim Word2Vec</strong> nas obras de <strong>Machado de Assis</strong> encontrando `'sentimento'` (`0.8477`) como palavra mais próxima de `'amor'`, e (3) uma comparação reveladora em Análise de Sentimentos:",
            "Quando a <strong>RNN (LSTM)</strong> e a <strong>CNN 1D</strong> foram treinadas do zero com apenas <strong>4 frases</strong>, a LSTM errou <em>'O serviço não foi bom.'</em> como positivo (`52.68%` de confiança)! Já o <strong>pipeline pré-treinado do Hugging Face Transformers</strong> classificou corretamente <em>'I am really enjoying this movie...'</em> (`POSITIVE`, `0.9999`) e <em>'I didn't like this movie!'</em> (`NEGATIVE`, `0.9899`)."
          ],
          code: {
            label: "Python (Google Colab) — spaCy (PT-BR) + Hugging Face Transformers",
            snippet: `# --- Exemplo 1: spaCy em Português ---
import spacy
nlp = spacy.load('pt_core_news_sm')
doc = nlp("No Brasil, existem pessoas amigáveis e inteligentes que gostam de estudar PLN.")

for token in doc:
    print(token.text, "->", token.pos_)     # Classes gramaticais (POS Tagging)
for ent in doc.ents:
    print("Entidade:", ent.text, ent.label_) # Saída: Brasil LOC

# --- Exemplo 2: Análise de Sentimentos com Transformers (Pré-treinado) ---
from transformers import pipeline
sentimento = pipeline("sentiment-analysis")
print(sentimento("I didn't like this movie!"))
# Saída: [{'label': 'NEGATIVE', 'score': 0.9899}]`
          }
        }
      ],
      images: [
        { src: "MeusIAmd/t3/imagens/01_estrutura_essencial_rede_neural.png", title: "Estrutura Essencial de uma Rede Neural", desc: "Entradas X, pesos W, somatório Σ, limite θⱼ e função de ativação f(S) → Oⱼ." },
        { src: "MeusIAmd/t3/imagens/02_diagrama_conceitual_rnn.png", title: "Diagrama Conceitual de uma RNN", desc: "Loop recorrente desdobrado no tempo (hₜ₋₁ → hₜ → hₜ₊₁) com pesos compartilhados U, V, W." },
        { src: "MeusIAmd/t3/imagens/03_arquitetura_basica_cnn.png", title: "Arquitetura Básica de CNN", desc: "Convolução, subamostragem (pooling) e camada totalmente conectada." },
        { src: "MeusIAmd/t3/imagens/04_arquitetura_basica_transformer.png", title: "Arquitetura Básica do Transformer", desc: "Codificador e Decodificador com codificação posicional, atenção multi-cabeça, Add & Norm e Softmax." },
        { src: "MeusIAmd/t3/imagens/05_arquitetura_modelo_gpt.png", title: "Arquitetura do Modelo GPT", desc: "Input Embedding + Positional Encoding → Blocos Transformer (LayerNorm, Masked Multi-Head Attention, GELU) → Softmax." }
      ],
      englishCards: [
        {
          term: "Self-Attention & Parallelism",
          en: "Transformers process tokens in parallel using self-attention mechanisms.",
          pt: "Transformers processam tokens em paralelo usando mecanismos de autoatenção.",
          context: "Principal diferencial frente às RNNs sequenciais."
        },
        {
          term: "Pre-training & Fine-tuning",
          en: "Pre-training learns general language patterns; fine-tuning adapts the model to a specific task.",
          pt: "O pré-treinamento aprende padrões gerais da língua; o ajuste fino adapta o modelo a uma tarefa específica.",
          context: "Fluxo de trabalho com BERT, GPT e T5."
        },
        {
          term: "Named Entity Recognition (NER)",
          en: "Named Entity Recognition extracts people, organizations, and locations from raw text.",
          pt: "O Reconhecimento de Entidades Nomeadas extrai pessoas, organizações e locais de textos brutos.",
          context: "Uso de `doc.ents` no spaCy e modelos de classificação de tokens."
        },
        {
          term: "Word Embeddings",
          en: "Word embeddings map words into dense numerical vectors that capture semantic similarity.",
          pt: "Incorporações de palavras mapeiam palavras em vetores numéricos densos que capturam similaridade semântica.",
          context: "Treinamento de Word2Vec e FastText no Gensim."
        },
        {
          term: "Hugging Face Pipeline",
          en: "Use the Hugging Face pipeline API for quick sentiment analysis with pre-trained models.",
          pt: "Use a API pipeline da Hugging Face para análise de sentimentos rápida com modelos pré-treinados.",
          context: "Prototipagem rápida em Python no Google Colab."
        }
      ],
      practice: {
        type: "mod3",
        codeBlanks: [
          {
            id: "cb1",
            label: "1. Carregar modelo spaCy em português do Brasil e listar entidades nomeadas:",
            before: "nlp = spacy.load('",
            answer: "pt_core_news_sm",
            after: "')  # Modelo PT-BR do spaCy",
            hint: "Dica: pt_core_news_sm"
          },
          {
            id: "cb2",
            label: "2. Acessar a classe gramatical (POS Tagging) de cada token no spaCy:",
            before: "for token in documento: print(token.text, token.",
            answer: "pos_",
            after: ")",
            hint: "Dica: pos_ (com underline no final)"
          },
          {
            id: "cb3",
            label: "3. Buscar palavras mais semelhantes no modelo Word2Vec (Gensim):",
            before: "similar_words = model.wv.",
            answer: "most_similar",
            after: "('amor')",
            hint: "Dica: most_similar"
          },
          {
            id: "cb4",
            label: "4. Criar pipeline pré-treinado de análise de sentimentos (Hugging Face):",
            before: "nlp = pipeline('",
            answer: "sentiment-analysis",
            after: "')",
            hint: "Dica: sentiment-analysis"
          }
        ],
        frameworkMatch: {
          title: "Atividade 2: Qual Framework Escolher para Cada Desafio de PLN?",
          instructions: "Relacione cada projeto real ao framework mais indicado conforme o Módulo 3.",
          options: ["spaCy", "Gensim", "Scikit-Learn", "TensorFlow", "Transformers (Hugging Face)"],
          items: [
            { prompt: "Descobrir tópicos automaticamente em 50 mil documentos com LDA e treinar Word2Vec", answer: "Gensim" },
            { prompt: "Tokenizar, marcar classes gramaticais (POS) e extrair entidades (NER) em português com alta eficiência", answer: "spaCy" },
            { prompt: "Rodar análise de sentimentos ou Q&A com BERT/DistilBERT pré-treinados em 5 linhas", answer: "Transformers (Hugging Face)" },
            { prompt: "Dividir base em treino/teste (`train_test_split`), codificar rótulos e treinar classificadores clássicos", answer: "Scikit-Learn" },
            { prompt: "Treinar redes neurais profundas explorando aceleração de hardware em GPUs e TPUs", answer: "TensorFlow" }
          ]
        }
      },
      quiz: [
        {
          q: "Qual é a principal vantagem arquitetural do modelo Transformer frente às Redes Neurais Recorrentes (RNNs)?",
          options: [
            "Elimina loops recorrentes, permitindo processar sequências de forma paralela e capturar dependências entre palavras com o mecanismo de atenção.",
            "Não utiliza pesos nem normalização.",
            "Funciona sem nenhum pré-treinamento prévio.",
            "Só aceita frases com exatamente 4 palavras."
          ],
          answer: 0,
          explanation: "Sem a obrigatoriedade do processamento estritamente sequencial das RNNs, o Transformer paraleliza o treinamento e usa atenção multi-cabeça para conectar palavras relevantes em toda a frase."
        },
        {
          q: "Quais são as duas etapas fundamentais de treinamento e uso de um modelo GPT?",
          options: [
            "Amostragem analógica e quantização vetorial.",
            "Pré-treinamento não supervisionado em grande corpus de texto e ajuste fino (fine-tuning) para tarefas específicas.",
            "Apenas criação manual de regras gramaticais por especialistas.",
            "Remoção de camadas de atenção e uso exclusivo de K-Means."
          ],
          answer: 1,
          explanation: "Primeiro o GPT passa por pré-treinamento em bilhões de palavras aprendendo a prever a próxima palavra; depois recebe ajuste fino para se adequar a tarefas específicas."
        },
        {
          q: "Qual framework foi projetado especialmente para modelagem de tópicos (LSA/LDA) e incorporações de palavras (Word2Vec/FastText)?",
          options: ["Pillow", "Gensim", "PyAudio", "Seaborn"],
          answer: 1,
          explanation: "O Gensim é especializado em vetorização de grandes coleções de texto, similaridade documental, Word2Vec, FastText e modelagem de tópicos como LDA."
        },
        {
          q: "Por que a LSTM do roteiro prático errou 'O serviço não foi bom.' (52,68% positivo), enquanto o pipeline do Hugging Face acertou com 98,99%?",
          options: [
            "Porque redes LSTM não funcionam em Python.",
            "Porque a LSTM foi treinada do zero com apenas 4 frases, enquanto o Hugging Face usou um modelo Transformer pré-treinado em grande volume de textos.",
            "Porque o Scikit-Learn apagou os rótulos positivos.",
            "Porque o Hugging Face não usa redes neurais."
          ],
          answer: 1,
          explanation: "A precisão de modelos treinados do zero depende diretamente da quantidade e qualidade dos dados; com apenas 4 frases não há generalização, ao contrário de um modelo pré-treinado."
        },
        {
          q: "Quais aceleradores de hardware o TensorFlow gerencia para agilizar cálculos de tensores e matrizes em Deep Learning?",
          options: [
            "Apenas placas de áudio e microfones USB.",
            "GPUs (arquitetura paralela) e TPUs (aceleradores do Google feitos especificamente para tensores).",
            "Somente discos rígidos externos.",
            "Impressoras e placas de rede."
          ],
          answer: 1,
          explanation: "GPUs aceleram operações matriciais paralelas e TPUs são chips do Google projetados sob medida para processar tensores em algoritmos de aprendizado de máquina."
        }
      ],
      simulation: {
        role: "Especialista em PLN em um E-commerce Brasileiro",
        scenario:
          "Você precisa montar um sistema de PLN para analisar 20 mil avaliações de clientes por mês: (1) extrair nomes de cidades e marcas nos textos em português, (2) descobrir os principais temas de reclamação sem ter nada rotulado ainda, e (3) classificar sentimentos mesmo tendo poucos exemplos rotulados no início.",
        steps: [
          {
            prompt: "Decisão 1/3: Para extrair cidades (LOC) e classes gramaticais das avaliações escritas em português do Brasil com spaCy, qual modelo carregar?",
            choices: [
              { text: "`spacy.load('en_core_web_sm')` porque apareceu no primeiro exemplo conceitual.", quality: "bad", feedback: "Cuidado! Esse foi inclusive uma inconsistência do material original — carregar o modelo de inglês para frases em português prejudica o reconhecimento de entidades e POS Tagging." },
              { text: "Instalar e carregar `pt_core_news_sm`, modelo específico do spaCy para português.", quality: "best", feedback: "Correto! Como visto na prática do Módulo 3, `pt_core_news_sm` reconhece corretamente tokens, POS e entidades como `Brasil LOC`." },
              { text: "Usar `Word2Vec` com apenas 2 frases.", quality: "suboptimal", feedback: "Word2Vec cria vetores semânticos, não faz marcação de entidades nomeadas (NER) diretamente." }
            ]
          },
          {
            prompt: "Decisão 2/3: Os 20 mil comentários ainda não têm categoria manual. Qual técnica e framework permitem descobrir os assuntos ocultos automaticamente?",
            choices: [
              { text: "Gensim com Alocação de Dirichlet Latente (LDA) para modelagem de tópicos sem rotulagem manual.", quality: "best", feedback: "Exato! O Gensim oferece LDA e LSA especificamente para descobrir tópicos em grandes coleções de documentos não rotulados." },
              { text: "Criar uma CNN 2D de visão computacional no MNIST.", quality: "bad", feedback: "MNIST é uma base de imagens de dígitos — nada a ver com tópicos textuais!" },
              { text: "Ler manualmente os 20 mil comentários antes de testar qualquer algoritmo.", quality: "suboptimal", feedback: "Isso desperdiça tempo e recursos quando técnicas automáticas de modelagem de tópicos já existem para essa etapa." }
            ]
          },
          {
            prompt: "Decisão 3/3: A equipe só conseguiu rotular 30 avaliações até agora para análise de sentimentos. Qual caminho entrega maior confiabilidade?",
            choices: [
              { text: "Treinar uma LSTM do zero com essas 30 frases esperando 99% de confiança.", quality: "bad", feedback: "Como comprovado no experimento com 4 frases (~52% de confiança), redes neurais treinadas do zero com bases minúsculas não generalizam bem." },
              { text: "Aproveitar um modelo Transformer pré-treinado (via Hugging Face Transformers) e aplicar ajuste fino conforme a base crescer.", quality: "best", feedback: "Decisão de sênior! Transferência de aprendizado com Transformers traz conhecimento linguístico prévio e entrega alta confiança desde o início." },
              { text: "Usar apenas `type(documento)` no spaCy.", quality: "suboptimal", feedback: "`type(documento)` apenas informa a classe do objeto (`spacy.tokens.doc.Doc`), não classifica sentimentos." }
            ]
          }
        ]
      },
      gaps: [
        { title: "Divergência no gabarito oficial (Atividade 1, Módulo 2)", detail: "O PDF original marcou letra C ('módulos de interface de usuário'), mas a própria justificativa oficial descreve a letra D ('componentes reutilizáveis')." },
        { title: "Mistura de modelos de idiomas nos trechos de código", detail: "Trechos conceituais aplicam `en_core_web_sm` e `bert-large-cased` (inglês) em frases em português — armadilha prática para iniciantes." },
        { title: "LSTM e camada Embedding usadas sem explicação teórica", detail: "O código usa `LSTM(64)` e `Embedding(...)`, mas o texto não explica a estrutura interna da LSTM nem como Embeddings funcionam na Keras." },
        { title: "Dataset de 4 frases sem guia de avaliação real", detail: "Falta explicar como montar datasets maiores, balancear classes e usar métricas além de `accuracy` (F1, matriz de confusão)." },
        { title: "Tradução literal no diagrama do Transformer", detail: "Na imagem `04_arquitetura_basica_transformer.png`, 'Feed Forward' aparece como 'Avançar' e 'Input Embedding' foi traduzido repetidamente como 'Incorporação de saídas'." }
      ]
    },

    /* ========================================================================
       MÓDULO 4 — Fonte: MeusIAmd/t4/Tema_5_IA_Aplicada_ao_Reconhecimento_de_Voz.md
       ======================================================================== */
    {
      id: "mod4",
      number: 4,
      icon: "🎙️",
      shortTitle: "Reconhecimento de Voz",
      title: "Módulo 4: IA Aplicada ao Reconhecimento de Voz",
      sourceFile: "MeusIAmd/t4/Tema_5_IA_Aplicada_ao_Reconhecimento_de_Voz.md",
      sourceTag: "Fonte: t4 (Tema 5)",
      bannerImage: "MeusIAmd/t4/imagens/02_arquitetura_basica_reconhecimento_voz.jpg",
      summary:
        "Domine como máquinas ouvem e transcrevem fala: pré-processamento de PLN, HMM, N-gramas, diarização do locutor, arquitetura acústico-léxico-linguística, perplexidade, quantização de sinais (K-Means/Voronoi) e app em Python.",
      objectives: [
        "Explicar aplicações práticas e de acessibilidade do reconhecimento de voz, diferenciando sistemas baseados em regras vs. ML, HMM, N-gramas e diarização do locutor.",
        "Categorizar a arquitetura de reconhecimento de voz (vetores de características, modelagem acústica, de linguagem, léxica/morfemas e decodificador) e interpretar a perplexidade.",
        "Demonstrar a conversão analógico-digital (CAD), resolução em N bits (2^N níveis), erro de quantização e quantização vetorial (K-Means e regiões de Voronoi).",
        "Implementar um programa modular em Python com SpeechRecognition e PyAudio com ajuste de ruído ambiente, tratamento de exceções e tokenização."
      ],
      lessons: [
        {
          id: "m4-l1",
          icon: "🗣️",
          title: "1. Sistemas de Voz, PLN, HMM, N-gramas e Diarização",
          body: [
            "O reconhecimento de voz transforma áudio em comandos ou texto digital (ex.: celulares, computadores, Amazon Alexa), trazendo ganhos em <strong>captura de dados</strong> (como inspeção de equipamentos sem formulários em papel) e <strong>inclusão digital</strong> para pessoas com restrições de mobilidade.",
            "Para interpretar o texto transcrito, o PLN realiza o <strong>pré-processamento</strong>: <strong>Tokenização</strong> (divide em palavras) → <strong>Remoção de Stop Words</strong> (elimina artigos/preposições comuns) → <strong>Lematização</strong> (reduz à raiz: <em>utilizada → utilizar</em>) → <strong>POS Tagging</strong> (classe gramatical)."
          ],
          bullets: [
            "<strong>Regras vs. ML:</strong> Regras são fáceis de ajustar para jargões técnicos, mas dependem de especialistas e generalizam mal; ML generaliza melhor, porém exige grande volume de dados e processamento.",
            "<strong>Cadeias Ocultas de Markov (HMM):</strong> usam palavras/classes como estados para estimar probabilidades de sequenciamento e validação.",
            "<strong>N-gramas:</strong> agrupam sequências de `N` palavras (ex.: `N=1` = tokenização; `N=3` gera trigramas). Exige equilíbrio: `N` pequeno perde contexto; `N` grande fica rígido demais.",
            "<strong>Diarização do locutor:</strong> responde <strong>'quem falou e quando falou'</strong> em reuniões (Zoom, Teams, Skype), combinando <em>segmentação</em> (mudanças de locutor) e <em>agrupamento</em>."
          ]
        },
        {
          id: "m4-l2",
          icon: "🏗️",
          title: "2. Arquitetura de Voz, Morfemas e Perplexidade",
          body: [
            "Na arquitetura clássica (`02_arquitetura_basica_reconhecimento_voz.jpg`), o sinal de voz passa por filtragem de ruído, vira <strong>vetores de características</strong> e entra no <strong>Decodificador</strong>, que combina três modelos treinados para escolher a sequência de palavras mais provável:"
          ],
          table: {
            caption: "Os 3 Modelos Integrados pelo Decodificador",
            headers: ["Modelagem", "O que modela", "Conceitos-chave do Material"],
            rows: [
              ["Acústica", "Ondas sonoras → fonemas (sons)", "HMM e ML; variação por ambiente, humor e sotaque. Grafemas ≠ Fonemas (ex.: 'Táxi' tem 4 letras e 5 fonemas!)"],
              ["De Linguagem", "Probabilidade de sequências de palavras", "Trigramas: p(x₁,x₂,x₃) = p(x₁)·p(x₂|x₁)·p(x₃|x₁,x₂); descarta frases sem sentido"],
              ["Léxica", "Vocabulário e morfemas (unidades de sentido)", "Radical (`problem-`), Desinência (`estud-ou`), Afixo (`im-possível`, `feliz-mente`) e Vogal temática (`cant-a`, `escol-a`)"]
            ]
          },
          formula: {
            label: "Qualidade do Modelo — Perplexidade (quanto MAIOR, PIOR o modelo!)",
            text: "perplexidade(x₁,...,xₙ) = 2^(-Σ p(xᵢ)·log₂ p(xᵢ))   |   Ex.: p=(0,8; 0,2) → perp ≈ 1,4170 (acerto médio = 1/1,4170 ≈ 70,70%)"
          },
          analogy:
            "A perplexidade mede o 'nível de dúvida' da IA. Perplexidade baixa = modelo confiante e certeiro. Perplexidade alta = modelo confuso entre várias palavras possíveis."
        },
        {
          id: "m4-l3",
          icon: "📊",
          title: "3. Quantização de Sinais (CAD) e Quantização Vetorial (K-Means)",
          body: [
            "Para o computador processar a voz (onda analógica contínua), o pipeline usa: <strong>Sistema físico (voz) → Sensor (microfone) → CAD (Conversor Analógico-Digital) → Sistema computacional (binário)</strong>.",
            "Primeiro ocorre a <strong>amostragem</strong> (discretização no tempo); depois, o <strong>quantizador</strong> (instantâneo, sem memória) mapeia cada amostra para `2^N` níveis discretos com `N` bits (ex.: `3 bits = 8 níveis`, de `000` a `111`). Toda discretização gera <strong>erro de quantização</strong>.",
            "Já a <strong>Quantização Vetorial</strong> (`k* = argmin ||x - cₖ||₂`) agrupa dados semelhantes em torno de centroides usando <strong>K-Means</strong>, particionando o espaço em <strong>regiões de Voronoi</strong> para compactação e eficiência."
          ],
          formula: {
            label: "Erro de Quantização Escalar",
            text: "erro_t = |quantizado_t - amostra_t|   (Ex.: |6 - 6,3| = 0,3)   |   erroTotal = Σ erro_t"
          }
        },
        {
          id: "m4-l4",
          icon: "💻",
          title: "4. Aplicação Completa em Python (SpeechRecognition + PyAudio)",
          body: [
            "No PyCharm Community, instalamos `pip install SpeechRecognition` e `pip install pyaudio`. O programa é estruturado em funções limpas: captura com calibração de ruído ambiente (`adjust_for_ambient_noise`), transcrição em `pt-BR` via Google Speech Recognition, tratamento de `sr.UnknownValueError` e tokenização com `.split()`."
          ],
          code: {
            label: "Python (PyCharm) — Reconhecimento de Voz com Tokenização",
            snippet: `import speech_recognition as sr

def obter_audio(microfone):
    with sr.Microphone() as source:
        microfone.adjust_for_ambient_noise(source)  # Calibra ruído ambiente
        print("Diga alguma coisa: ")
        audio = microfone.listen(source)
    return audio

def transformar_audio_em_texto(microfone, audio):
    try:
        frase = microfone.recognize_google(audio, language='pt-BR')
        return frase.split()  # Tokenização em lista de palavras
    except sr.UnknownValueError:
        print("Não foi possível entender o áudio. Por favor, tente novamente.")
        return []

def escutar_microfone():
    microfone = sr.Recognizer()
    audio = obter_audio(microfone)
    palavras = transformar_audio_em_texto(microfone, audio)
    if palavras:
        print("As palavras que você disse foram:")
        print(palavras)       # Ex.: ['isto', 'é', 'um', 'teste']

if __name__ == "__main__":
    escutar_microfone()`
          }
        }
      ],
      images: [
        { src: "MeusIAmd/t4/imagens/01_mulher_dispositivo_reconhecimento_voz.jpg", title: "Interação por Voz", desc: "Uso cotidiano de dispositivos com reconhecimento de fala." },
        { src: "MeusIAmd/t4/imagens/02_arquitetura_basica_reconhecimento_voz.jpg", title: "Arquitetura de Reconhecimento de Voz", desc: "Sinal de voz → Representação → Vetor de características → Decodificador (Linguagem, Léxica, Acústica) → Palavras reconhecidas." },
        { src: "MeusIAmd/t4/imagens/04_etapa_aquisicao_dados.jpg", title: "Pipeline de Aquisição de Dados", desc: "Sistema físico → Sensor → CAD → Sistema computacional (001110000111)." },
        { src: "MeusIAmd/t4/imagens/05_resolucao_tres_bits_oito_niveis.jpg", title: "Resolução de 3 Bits (8 Níveis)", desc: "Níveis 000 a 111 mostrando a diferença entre Amostra(t) e Quantificado(t)." },
        { src: "MeusIAmd/t4/imagens/06_exemplo_agrupamentos_voronoi.jpg", title: "Quantização Vetorial (Voronoi)", desc: "Partição do espaço em regiões de Voronoi ao redor de centroides (K-Means)." },
        { src: "MeusIAmd/t4/imagens/13_resultado_tokenizacao_palavras.jpg", title: "Saída no PyCharm (Tokenização)", desc: "Execução real retornando ['isto', 'é', 'um', 'teste']." }
      ],
      englishCards: [
        {
          term: "Speaker Diarization",
          en: "Speaker diarization answers the question: who spoke and when?",
          pt: "A diarização do locutor responde à pergunta: quem falou e quando?",
          context: "Transcrição de reuniões (Zoom, Teams, Skype) e atendimento."
        },
        {
          term: "Perplexity",
          en: "Lower perplexity indicates a better language model with less uncertainty.",
          pt: "Uma perplexidade mais baixa indica um modelo de linguagem melhor, com menos incerteza.",
          context: "Avaliação matemática de modelos de linguagem."
        },
        {
          term: "Ambient Noise Calibration",
          en: "Always call adjust_for_ambient_noise() before listening to reduce background interference.",
          pt: "Sempre chame adjust_for_ambient_noise() antes de escutar para reduzir ruído de fundo.",
          context: "Boas práticas na biblioteca Python `SpeechRecognition`."
        },
        {
          term: "Signal Quantization",
          en: "Quantization maps continuous analog samples into discrete binary levels.",
          pt: "A quantização mapeia amostras analógicas contínuas em níveis binários discretos.",
          context: "Conversão Analógico-Digital (CAD) em processamento de áudio."
        },
        {
          term: "Exception Handling",
          en: "Handle UnknownValueError gracefully when speech cannot be transcribed.",
          pt: "Trate a exceção UnknownValueError adequadamente quando a fala não puder ser transcrita.",
          context: "Robustez em aplicações reais de voz em Python."
        }
      ],
      practice: {
        type: "mod4",
        orderExercise: {
          title: "Atividade 3: Ordene o Fluxo Completo da Voz ao Texto",
          instructions: "Organize as 5 etapas desde a emissão física da voz até as palavras reconhecidas.",
          correctOrder: [
            "Sistema físico: locutor emite o sinal de voz analógico contínuo.",
            "Sensor (microfone) capta a onda sonora e filtra ruídos iniciais.",
            "CAD realiza amostragem e quantização (convertendo o sinal em valores binários discretos).",
            "Extração de vetores de características (features) do áudio digital.",
            "Decodificador combina modelos acústico, léxico e de linguagem para gerar as palavras reconhecidas."
          ]
        }
      },
      quiz: [
        {
          q: "Qual técnica divide um fluxo de áudio para responder 'quem falou e quando falou' em reuniões virtuais?",
          options: [
            "Lematização",
            "Quantização de 3 bits",
            "Diarização do locutor (segmentação + agrupamento)",
            "Remoção de vogal temática"
          ],
          answer: 2,
          explanation: "A diarização do locutor identifica os pontos de troca de falante (segmentação) e agrupa os trechos de cada pessoa, facilitando transcrição e indexação de reuniões."
        },
        {
          q: "Qual é o papel do Decodificador na arquitetura de reconhecimento de voz?",
          options: [
            "Apenas converter a voz analógica em voltagem no microfone.",
            "Combinar os vetores de características com as modelagens acústica, léxica e de linguagem para determinar a sequência de palavras mais provável.",
            "Remover stop words antes da gravação.",
            "Substituir a base de treinamento por regras fixas."
          ],
          answer: 1,
          explanation: "O decodificador atua como algoritmo de busca integrando sons (acústico), morfemas/vocabulário (léxico) e probabilidades de sequência (linguagem)."
        },
        {
          q: "Comparando dois modelos de linguagem: Modelo A (perplexidade 1,42) e Modelo B (perplexidade 8,50). Qual é melhor?",
          options: [
            "Modelo A, pois quanto menor a perplexidade, melhor a capacidade de previsão do modelo.",
            "Modelo B, pois perplexidade maior indica mais criatividade.",
            "Ambos têm desempenho idêntico.",
            "A perplexidade só se aplica a imagens."
          ],
          answer: 0,
          explanation: "Quanto mais alta for a perplexidade, pior será o modelo. A inversa da perplexidade (1/1,42 ≈ 70%) expressa a probabilidade média de acerto."
        },
        {
          q: "Na quantização de um sinal de áudio com 3 bits de resolução, o que ocorre?",
          options: [
            "Não há nenhuma perda de informação em relação ao sinal analógico.",
            "Existem exatamente 3 níveis possíveis.",
            "As amostras contínuas são mapeadas em 2³ = 8 níveis discretos (000 a 111), introduzindo erro de quantização.",
            "O sinal digital volta a ser uma onda contínua."
          ],
          answer: 2,
          explanation: "Com N bits temos 2^N níveis discretos (2³ = 8). Aproximar valores contínuos para níveis discretos sempre gera erro de quantização (erro_t = |quantizado_t - amostra_t|)."
        },
        {
          q: "No código Python com SpeechRecognition, qual é a função de `adjust_for_ambient_noise(source)` e `except sr.UnknownValueError`?",
          options: [
            "Traduzir o áudio para inglês e salvar em arquivo WAV.",
            "Calibrar o microfone contra o ruído ambiente e tratar com segurança os casos em que o áudio não foi compreendido.",
            "Instalar o PyAudio e gerar regiões de Voronoi.",
            "Executar a camada Softmax da CNN."
          ],
          answer: 1,
          explanation: "Calibrar ruído melhora a captação em ambientes barulhentos e capturar `UnknownValueError` evita que o programa quebre quando o áudio estiver ininteligível."
        }
      ],
      simulation: {
        role: "Engenheiro(a) de Voz em Inspeção Industrial",
        scenario:
          "Você desenvolveu um sistema em Python para técnicos ditarem relatórios de inspeção de equipamentos no chão de fábrica. Nos testes reais surgiram 3 problemas: (1) muito ruído de máquinas, (2) o programa fecha com erro quando o técnico tosse, e (3) há dois inspetores falando na mesma gravação com sotaques regionais diferentes.",
        steps: [
          {
            prompt: "Decisão 1/3: O chão de fábrica tem ruído constante de motores atrapalhando o reconhecimento. Qual deve ser sua prioridade imediata?",
            choices: [
              { text: "Obrigá-los a voltar a preencher formulários em papel.", quality: "bad", feedback: "Voltar ao papel elimina o ganho de eficiência na captura de dados e reintroduz erros de transcrição manual." },
              { text: "Aprimorar a supressão de ruído ambiente (filtragem na entrada + `adjust_for_ambient_noise(source)`).", quality: "best", feedback: "Exato! Atuar diretamente sobre o ruído ambiente na etapa de entrada do sinal eleva drasticamente a precisão do assistente." },
              { text: "Reduzir a quantização do áudio para 2 bits.", quality: "suboptimal", feedback: "Reduzir para 2 bits (apenas 4 níveis!) aumentaria muito o erro de quantização e distorceria ainda mais a voz." }
            ]
          },
          {
            prompt: "Decisão 2/3: Quando um técnico tosse ou fala baixo demais, o script lança `sr.UnknownValueError` e para. Como corrigir no código Python?",
            choices: [
              { text: "Envolver `recognize_google(...)` em `try/except sr.UnknownValueError`, exibindo mensagem amigável e retornando lista vazia segura.", quality: "best", feedback: "Perfeito! Assim o sistema continua rodando, evita `TypeError` e orienta o técnico a repetir a frase." },
              { text: "Remover o parâmetro `language='pt-BR'`.", quality: "bad", feedback: "Remover `pt-BR` faria o serviço tentar reconhecer em inglês, piorando os erros para técnicos brasileiros." },
              { text: "Trocar `SpeechRecognition` pela biblioteca Pillow.", quality: "suboptimal", feedback: "Pillow é biblioteca de processamento de imagens, não de áudio!" }
            ]
          },
          {
            prompt: "Decisão 3/3: Como evoluir o sistema para separar automaticamente qual dos dois inspetores falou cada item e lidar melhor com sotaques brasileiros?",
            choices: [
              { text: "Aplicar Diarização do locutor (quem falou e quando) e expandir a base de treinamento acústico/linguístico para sotaques e jargões da fábrica.", quality: "best", feedback: "Excelente arquitetura! A diarização separa os falantes e treinar os modelos com diversidade de sotaques/vocabulário resolve o desafio linguístico." },
              { text: "Usar apenas um modelo de N-grama com N = 20.", quality: "bad", feedback: "Como vimos no módulo, um N muito grande torna o modelo rígido demais e prejudica a generalização." },
              { text: "Gravar todas as conversas da fábrica 24h sem informar os funcionários.", quality: "suboptimal", feedback: "Isso viola gravemente os princípios de ética, privacidade e legislação alertados no Módulo 4!" }
            ]
          }
        ]
      },
      gaps: [
        { title: "Texto teórico ausente antes da Atividade 2 (Módulo 1)", detail: "A seção 'Elementos fundamentais dos sistemas de reconhecimento de voz' pula direto para a questão sobre 5 categorias (palavras isoladas, conectadas, fala contínua, espontânea, verificação) sem defini-las." },
        { title: "Extração de características de áudio não detalhada", detail: "Cita 'vetor de características', mas não explica conceitos práticos de áudio como taxa de amostragem (Hz), espectrogramas ou MFCCs." },
        { title: "Dependência de API online não alertada", detail: "Usa `recognize_google()` (envia áudio pela internet para servidores externos), sem discutir latência, privacidade ou alternativas offline." },
        { title: "Bug potencial no código inicial (`None` + string)", detail: "Na primeira versão da função principal (`'A frase... ' + texto`), um `UnknownValueError` retornava `None` causando `TypeError`, corrigido apenas na versão final." },
        { title: "Métrica WER ausente e transição Colab → PyCharm", detail: "Apresenta perplexidade, mas não a métrica padrão WER (Word Error Rate); além disso, não explica por que o microfone local exige PyCharm em vez do Google Colab." }
      ]
    }
  ],

  consolidatedGaps: [
    {
      title: "1. Pré-requisitos de Python e Troubleshooting de Ambiente",
      detail: "Os MDs mencionam Google Colab e PyCharm, mas não orientam iniciantes sobre sintaxe básica, matrizes NumPy, ambientes virtuais ou instalação de dependências delicadas (como PyAudio no Windows)."
    },
    {
      title: "2. Fundamentos Estatísticos e Métricas Completas",
      detail: "Citam Precisão, Recall, F1-score, Entropia Cruzada, MSE e Perplexidade, porém faltam explicações intuitivas unificadas de dados desbalanceados e métricas padrão de cada área (IoU/mAP em detecção, WER em voz)."
    },
    {
      title: "3. Trechos de Código e Diagramas Ausentes nas Fontes",
      detail: "Em t1, os códigos da LeNet-5 e 6 diagramas vieram em branco no PDF original; em t2 faltam scripts de OpenCV/PyTorch/GANs; em t4 falta a definição textual das 5 categorias de sistemas de fala."
    },
    {
      title: "4. Inconsistências Técnicas Identificadas nos Originais",
      detail: "Gabarito divergente em t3 (Ativ. 1 Mód. 2: marca C, justifica D); uso de modelo inglês (`en_core_web_sm`) para frase em português em t3; caminhos de imagem sem `imagens/` em t2; 3 imagens faltantes em t1; possível `TypeError` no código inicial de t4."
    },
    {
      title: "5. Ponte para IA Generativa Contemporânea",
      detail: "Constroem base sólida até Transformers e GPT-2/3 (2023), mas não cobrem engenharia de prompts, RAG, janela de contexto, alucinações, modelos multimodais nem modelos de difusão para imagens."
    },
    {
      title: "6. Ética, Viés Algorítmico e Legislação Brasileira (LGPD)",
      detail: "Privacidade, deepfakes e viés aparecem brevemente em t2 e t4, sem aprofundamento prático sobre consentimento de imagem/voz biométrica e adequação à LGPD."
    },
    {
      title: "7. Guia Bilíngue para Brasileiros (PT-BR ↔ Inglês)",
      detail: "Quase todas as bibliotecas, hiperparâmetros e erros de execução estão em inglês, mas os materiais originais não incluem glossário bilíngue nem boas práticas para escolher modelos em português (`pt-BR`)."
    }
  ]
};

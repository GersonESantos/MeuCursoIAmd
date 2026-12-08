---
title: "Tema 3 - IA Aplicada à Visão Computacional"
author: "Prof. Sérgio Assunção Monteiro"
disciplina: "Ciência de Dados em Python"
tags:
  - tipo/estudo
  - estudo/ia
  - estudo/visao-computacional
  - ferramenta/python
---

# IA aplicada à visão computacional

> A inteligência artificial revoluciona a visão computacional, capacitando computadores a interpretar imagens como humanos. Usada em reconhecimento facial, detecção de objetos e diagnóstico médico por imagem, a IA impulsiona a realidade aumentada e veículos autônomos, transformando indústrias e interações humanas com tecnologia. Por isso, entender mais sobre a IA aplicada à visão computacional é essencial para a prática atual.
> — *Prof. Sérgio Assunção Monteiro*

---

## Itens iniciais

### Preparação
Para poder programar no Google Colab, é necessário ter uma conta no Gmail.

### Objetivos
* Reconhecer os fundamentos teóricos da aplicação de IA na visão computacional.
* Descrever as principais características dos diferentes tipos de representação de objetos e cenas.
* Identificar os diferentes padrões de arquitetura para sistemas de visão computacional.
* Reconhecer os desafios e as oportunidades do desenvolvimento de aplicações de visão computacional em Python.

**Conteúdo Interativo**
🎬 [Assistir Vídeo: ResumoTema3 Visão Computacional](<file:///G:/Meu Drive/newton/Ciencia de Dados em Python/Tema 3 - Ia Aplicada à Visão Computacional/Tema 3 - Ia Aplicada à Visão Computacional.mp4>)

### Introdução
A integração da inteligência artificial (IA) com a visão computacional promete revolucionar a forma como as empresas lidam com dados visuais. Por meio de metodologias avançadas, é possível extrair informações valiosas de imagens e vídeos, desde a representação precisa de objetos e cenas até a aplicação de arquiteturas sofisticadas. Com o suporte da linguagem de programação Python, essa combinação oferece insights estratégicos e também abre portas para várias possibilidades profissionais em diversos setores empresariais. Para começar, assista ao vídeo!

**Conteúdo Interativo**
🎬 [Assistir Vídeo: IA Aplicada à Visão Computacional](<file:///G:/Meu Drive/newton/Ciencia de Dados em Python/Tema 3 - Ia Aplicada à Visão Computacional/MOD0-VIDINT-CPP_IA APLICADA A VISÃO COMPUTACIONAL _PGM_EDITADO_1.mp4>)

---

## 1. Metodologia da inteligência artificial

### Fundamentos da inteligência artificial
Vamos explorar os princípios fundamentais que impulsionam a inteligência artificial, desde conceitos básicos até aplicações avançadas em diversos setores.

Neste vídeo, vamos desvendar os pilares da IA, abordando desde lógica e aprendizado de máquina até suas aplicações empresariais mais inovadoras. Assista!

**Conteúdo Interativo**
🎬 [Assistir Vídeo: IA Aplicada à Visão Computacional](<file:///G:/Meu Drive/newton/Ciencia de Dados em Python/Tema 3 - Ia Aplicada à Visão Computacional/MOD0-VIDINT-CPP_IA APLICADA A VISÃO COMPUTACIONAL _PGM_EDITADO_1.mp4>)

#### História da inteligência artificial
O termo inteligência artificial foi criado em **1956**, durante uma conferência em **Dartmouth College**, nos Estados Unidos, na qual os pioneiros da computação exploraram a ideia de desenvolver sistemas capazes de pensar e agir como seres humanos.

Desde então, a IA evoluiu significativamente, passando por altos e baixos em seu desenvolvimento, até se tornar uma parte integrante de muitos aspectos de nossa vida cotidiana, incluindo a visão computacional.

#### Tipos de aprendizado de máquina
Dentro do campo da IA, o aprendizado de máquina (AM) tem um importante papel. Existem diferentes tipos de AM, incluindo:
* **Aprendizado supervisionado**
* **Aprendizado não supervisionado**
* **Aprendizado por reforço**

Para entender melhor, vamos considerar um exemplo numérico: suponha que estejamos construindo um modelo de IA para prever o preço de casas com base em suas características.

No **aprendizado supervisionado**, alimentamos o modelo com um conjunto de dados rotulado contendo características das casas (como tamanho, número de quartos, localização) e seus preços correspondentes. O modelo aprende com esses dados rotulados e pode prever com precisão os preços de casas novas com base em suas características.

| Tamanho (m²) | Número de Quartos | Localização | Preço (em milhares de reais): Resultado Esperado |
| :---: | :---: | :---: | :---: |
| 150 | 3 | Urbana | 250 |
| 200 | 4 | Suburbana | 300 |
| 120 | 2 | Rural | 180 |

*Dados ilustrativos para estimar o preço de um imóvel — Sérgio Assunção Monteiro*

#### Aplicações empresariais de IA
Em setores como varejo, saúde, manufatura e segurança, as empresas estão aproveitando as capacidades da IA para melhorar a eficiência operacional, aumentar a produtividade e impulsionar a inovação.

Por exemplo, na indústria de varejo, os sistemas de visão computacional são usados para análise de estoque, reconhecimento facial para personalização da experiência do cliente e detecção de fraudes. Essas aplicações melhoram os processos internos das empresas e ajudam a oferecer melhores produtos e serviços aos clientes.

![Representação de reconhecimento facial por IA](01_reconhecimento_facial_ia.jpg)
*Representação de reconhecimento facial por IA*

> [!question]- Atividade 1 (Módulo 1)
> A inteligência artificial (IA) está sendo muito aplicada na indústria de saúde para análise de grandes conjuntos de dados clínicos e no desenvolvimento de soluções inovadoras para cuidados de saúde mais eficazes. Na gestão hospitalar, a IA é utilizada para otimizar fluxos de trabalho, prever demandas e reduzir custos operacionais. Considerando o texto, analise as alternativas e assinale a opção correta.
>
> - **A)** A IA na indústria de saúde é utilizada apenas para gerenciamento de pacientes.
> - **B)** A IA não tem aplicações na indústria de saúde.
> - **C)** A IA na indústria de saúde é utilizada apenas para diagnósticos médicos.
> - **D)** A IA na indústria de saúde é aplicada apenas em hospitais de grande porte.
> - **E)** A IA na indústria de saúde é utilizada para melhorar diagnósticos médicos, otimizar tratamentos e aprimorar a gestão hospitalar.
>
> > [!success]- Gabarito
> > **Alternativa E está correta.**
> > A IA na indústria de saúde tem diversas aplicações, incluindo melhorar diagnósticos médicos, otimizar tratamentos e aprimorar a gestão hospitalar. Essas aplicações são essenciais para oferecer um cuidado mais eficiente e preciso aos pacientes, além de otimizar os processos internos das instituições de saúde.

---

### Introdução à visão computacional
Como os computadores interpretam e processam imagens? Neste vídeo, vamos descobrir como a visão computacional permite que os computadores "vejam", identifiquem padrões e tomem decisões inteligentes com base em informações visuais. Confira!

**Conteúdo Interativo**
🎬 [Assistir Vídeo: IA Aplicada à Visão Computacional](<file:///G:/Meu Drive/newton/Ciencia de Dados em Python/Tema 3 - Ia Aplicada à Visão Computacional/MOD0-VIDINT-CPP_IA APLICADA A VISÃO COMPUTACIONAL _PGM_EDITADO_1.mp4>)

#### Conceitos básicos de visão computacional
É uma área da inteligência artificial que se concentra na interpretação e análise de imagens digitais. O objetivo da visão computacional é permitir que os computadores entendam, processem e interpretem o conteúdo visual do mundo real de maneira semelhante ao cérebro humano.

Com o avanço da tecnologia de hardware e algoritmos, a visão computacional tornou-se uma ferramenta poderosa com uma variedade de aplicações em diversas indústrias.

![Representação do conceito da visão computacional](02_conceito_visao_computacional.jpg)
*Representação do conceito da visão computacional*

#### Processamento de imagens e aprendizado de máquina
Na base da visão computacional, estão dois princípios:
* **Processamento de imagem:** Envolve técnicas para manipular e analisar imagens digitais, incluindo filtragem, segmentação, detecção de bordas e reconhecimento de padrões.
* **Aprendizado de máquina:** Fornece os métodos e algoritmos necessários para ensinar os computadores a reconhecer padrões e tomar decisões com base nos dados visuais.

#### Aplicações práticas em diversos setores
* **Indústria automotiva:** A visão computacional é usada para desenvolver sistemas avançados de assistência ao motorista e veículos autônomos, permitindo que os carros reconheçam sinais de trânsito, pedestres e obstáculos na estrada.

![Aplicação na indústria automotiva](03_visao_computacional_automotiva.jpg)
*Visão computacional aplicada à indústria automotiva*

* **Setor de saúde:** A visão computacional é utilizada em diagnósticos médicos, análise de imagens de exames, como ressonâncias magnéticas e tomografias computadorizadas, auxiliando os médicos na identificação de anomalias e doenças.

![Aplicação no setor de saúde](04_visao_computacional_saude.jpg)
*Visão computacional aplicada ao setor de saúde*

Embora a visão computacional tenha avançado nas últimas décadas, ainda existem desafios a serem superados, como a interpretação de imagens em condições variáveis (mudanças de iluminação, oclusões e distorções) e a garantia da privacidade e segurança dos dados visuais.

> [!question]- Atividade 2 (Módulo 1)
> A visão computacional é uma área cujo objetivo é permitir que os computadores funcionem de um modo similar ao nosso cérebro. Com o avanço da tecnologia de hardware e algoritmos, essa área se transformou em um recurso com múltiplas aplicações em diversas indústrias. Considerando o texto, analise as alternativas e assinale a opção correta.
>
> - **A)** O objetivo da visão computacional é interpretar e analisar dados numéricos.
> - **B)** A visão computacional busca entender e interpretar o conteúdo visual do mundo real.
> - **C)** O objetivo da visão computacional é criar imagens digitais.
> - **D)** A visão computacional se concentra apenas na análise de texto.
> - **E)** A visão computacional não tem aplicações em diversas indústrias.
>
> > [!success]- Gabarito
> > **Alternativa B está correta.**
> > A visão computacional busca equipar computadores com a capacidade de compreender, processar e interpretar o mundo visual de forma similar ao cérebro humano, o que se traduz na capacidade de interpretar e analisar imagens digitais.

---

### Redes neurais convolucionais (CNNs)
Inspiradas no córtex visual humano, as **CNNs** (*Convolutional Neural Networks*) aprendem automaticamente aspectos importantes das imagens, tendo impacto revolucionário no reconhecimento de imagens e diagnóstico médico.

**Conteúdo Interativo**
🎬 [Assistir Vídeo: IA Aplicada à Visão Computacional](<file:///G:/Meu Drive/newton/Ciencia de Dados em Python/Tema 3 - Ia Aplicada à Visão Computacional/MOD0-VIDINT-CPP_IA APLICADA A VISÃO COMPUTACIONAL _PGM_EDITADO_1.mp4>)

#### Estrutura e funcionamento das CNNs
1. **Camadas convolucionais:** Extraem características das imagens de entrada por meio de filtros convolucionais.
2. **Camadas de pooling:** Reduzem a dimensionalidade das características extraídas.
3. **Camadas totalmente conectadas:** Realizam a classificação ou regressão com base nas características aprendidas.

![Aprendizado de máquina e rede neural convolucional](05_arquitetura_cnn_fluxo.jpg)
*Aprendizado de máquina e rede neural convolucional*

#### Treinamento de redes neurais convolucionais
Envolve a alimentação de um conjunto de dados de treinamento composto de imagens rotuladas. Durante o processo, os pesos das camadas convolucionais e totalmente conectadas são ajustados iterativamente pelo algoritmo de **retropropagação**, minimizando uma **função de perda**.

*Exemplo:* Treinamento de uma CNN com 60.000 imagens de dígitos manuscritos de 0 a 9:

| Imagem | Rótulo |
| :---: | :---: |
| ... | ... |
| Imagem do 3 | 3 |
| Imagem do 7 | 7 |
| ... | ... |

*Exemplo de classificação de CNN — Sérgio Assunção Monteiro*

#### Aplicações avançadas em reconhecimento de imagens
As CNNs são amplamente utilizadas em reconhecimento facial, identificação de objetos em tempo real e diagnóstico médico (como na análise de ressonâncias magnéticas para detectar anomalias ou doenças).

![Representação de análise de imagem de ressonância magnética com inteligência artificial](06_ressonancia_magnetica_ia.jpg)
*Representação de análise de imagem de ressonância magnética com inteligência artificial*

> [!question]- Atividade 3 (Módulo 1)
> Uma arquitetura hierárquica permite que as redes neurais convolucionais (CNNs) aprendam representações complexas de dados visuais, tornando-as altamente eficazes em tarefas de reconhecimento e análise de imagem. Considerando o texto, analise as alternativas e assinale a opção correta.
>
> - **A)** As CNNs são compostas apenas de camadas convolucionais.
> - **B)** As CNNs são compostas apenas de camadas de pooling.
> - **C)** As CNNs são compostas apenas de camadas totalmente conectadas.
> - **D)** As CNNs extraem e processam características das imagens de entrada por meio de camadas convolucionais, de pooling e camadas totalmente conectadas.
> - **E)** As CNNs são compostas de camadas de pooling e camadas totalmente conectadas.
>
> > [!success]- Gabarito
> > **Alternativa D está correta.**
> > As CNNs se baseiam em uma arquitetura composta de camadas convolucionais, de pooling e camadas totalmente conectadas, cada uma com papel específico na extração e processamento de características.

---

### Aplicações básicas de IA em visão computacional
Neste vídeo, vamos explorar exemplos práticos de como a IA transforma imagens em informações valiosas para tomada de decisões em diferentes áreas empresariais. Confira!

**Conteúdo Interativo**
🎬 [Assistir Vídeo: IA Aplicada à Visão Computacional](<file:///G:/Meu Drive/newton/Ciencia de Dados em Python/Tema 3 - Ia Aplicada à Visão Computacional/MOD0-VIDINT-CPP_IA APLICADA A VISÃO COMPUTACIONAL _PGM_EDITADO_1.mp4>)

1. **Reconhecimento de objetos:** Identifica e classifica objetos em imagens com alta precisão (formas, texturas e cores). Usado em vigilância urbana, veículos autônomos e leitura de placas.
2. **Detecção de faces e emoções:** Localiza rostos e identifica expressões faciais (felicidade, tristeza etc.). Usado em desbloqueio de dispositivos, segurança e monitoramento de motoristas.
3. **Análise de imagens médicas:** Interpreta radiografias, tomografias e mamografias (ex.: detecção de câncer de mama e segmentação de órgãos para cirurgias).

> [!question]- Atividade 4 (Módulo 1)
> O reconhecimento de objetos é uma aplicação fundamental das redes neurais convolucionais (CNNs). As CNNs são bastante utilizadas em sistemas de vigilância, veículos autônomos, reconhecimento de placas de veículos, entre outras aplicações. Considerando o texto, analise as alternativas e assinale a opção correta.
>
> - **A)** As CNNs não são capazes de reconhecer objetos em imagens.
> - **B)** A precisão com que as CNNs identificam e classificam objetos em imagens é um dos seus principais pontos fortes.
> - **C)** As CNNs são usadas apenas em reconhecimento de texto.
> - **D)** As CNNs são usadas apenas em sistemas de entretenimento.
> - **E)** As CNNs são usadas apenas em tarefas de processamento de áudio.
>
> > [!success]- Gabarito
> > **Alternativa B está correta.**
> > Uma aplicação fundamental das CNNs é o reconhecimento de objetos em imagens com alta precisão.

---

### Desenvolvimento de modelos em visão computacional
Neste vídeo, vamos aprimorar habilidades práticas para criar modelos eficientes de visão computacional. Assista!

**Conteúdo Interativo**
🎬 [Assistir Vídeo: IA Aplicada à Visão Computacional](<file:///G:/Meu Drive/newton/Ciencia de Dados em Python/Tema 3 - Ia Aplicada à Visão Computacional/MOD0-VIDINT-CPP_IA APLICADA A VISÃO COMPUTACIONAL _PGM_EDITADO_1.mp4>)

#### Pré-processamento de dados
Envolve a preparação e limpeza dos dados antes de alimentar o modelo:
* Redimensionamento das imagens para um tamanho específico.
* Normalização dos valores de pixel para um intervalo predefinido (ex.: `[0, 1]`).
* Ampliação de dados (*data augmentation*) para aumentar a diversidade do conjunto de treinamento.
* Segmentação de regiões de interesse e remoção de ruídos ou artefatos indesejados.

#### Construção e treinamento de modelos
* Definição da arquitetura (camadas convolucionais, de pooling e totalmente conectadas).
* Compilação com função de perda e algoritmo de otimização (ex.: gradiente descendente).
* Ajuste iterativo dos pesos ao longo de várias épocas (*epochs*) usando dados rotulados.

#### Avaliação e otimização de desempenho
Avaliação em um conjunto de validação/teste utilizando métricas como:
* **Precisão** (*Precision*)
* **Recall**
* **F1-score**
* **Matriz de confusão**

Otimizações possíveis: ajuste de hiperparâmetros, modificação da arquitetura da rede ou aumento de dados.

> [!question]- Atividade 5 (Módulo 1)
> O pré-processamento de dados é a fase que envolve a preparação e limpeza dos dados antes de serem alimentados no modelo. Considerando o texto, analise as alternativas e assinale a opção correta.
>
> - **A)** O pré-processamento de dados não é necessário no desenvolvimento de modelos de aprendizado de máquina.
> - **B)** O pré-processamento de dados inclui apenas a preparação de modelos de texto.
> - **C)** No aprendizado de máquina, especialmente em CNNs, o pré-processamento de dados aprimora seu desempenho.
> - **D)** O pré-processamento de dados inclui apenas a normalização dos valores de pixel.
> - **E)** O pré-processamento de dados envolve apenas a preparação de dados para modelos de processamento de áudio.
>
> > [!success]- Gabarito
> > **Alternativa C está correta.**
> > O pré-processamento prepara e limpa os dados (redimensionamento, normalização e aumento de dados), garantindo aprendizado mais eficaz.

---

## 2. Representação de objetos e de cenas

### Representação de objetos em visão computacional
Neste vídeo, apresentaremos técnicas avançadas de representação de objetos, destacando sua importância na visão computacional para análise e tomada de decisões nos negócios. Acompanhe!

**Conteúdo Interativo**
🎬 [Assistir Vídeo: IA Aplicada à Visão Computacional](<file:///G:/Meu Drive/newton/Ciencia de Dados em Python/Tema 3 - Ia Aplicada à Visão Computacional/MOD0-VIDINT-CPP_IA APLICADA A VISÃO COMPUTACIONAL _PGM_EDITADO_1.mp4>)

#### Extração de características
As características extraídas pelas camadas convolucionais (como bordas, texturas e formas) são combinadas e passadas para camadas posteriores da rede para análise e classificação.

#### Modelagem 3D e segmentação semântica
* **Modelagem 3D:** Reconstrução de objetos tridimensionais a partir de imagens bidimensionais, permitindo compreensão mais completa do ambiente.

![Modelagem 3D](07_modelagem_3d.jpg)
*Exemplo de modelagem 3D*

* **Segmentação semântica:** Atribui rótulos a cada pixel da imagem, indicando a que classe ou objeto pertence (estrada, pedestre, veículo etc.).

![Segmentação semântica em cena urbana](08_segmentacao_semantica.jpg)
*Exemplo de segmentação semântica em cena urbana*

#### Reconhecimento e classificação de objetos
Sistemas treinados com CNNs identificam e classificam objetos atribuindo-lhes rótulos específicos (ex.: tipos de veículos em tráfego urbano ou raças de cães).

![Reconhecimento de carros por IA em tráfego urbano](09_reconhecimento_carros_trafego.jpg)
*Reconhecimento de carros por IA em tráfego urbano*

> [!question]- Atividade 1 (Módulo 2)
> A extração de características é uma etapa fundamental no processo de visão computacional, especialmente ao lidar com redes neurais convolucionais (CNNs). Considerando o texto, analise as alternativas e assinale a opção correta.
>
> - **A)** A extração de características não é uma etapa fundamental no processo de visão computacional.
> - **B)** A extração de características é uma etapa fundamental apenas no processamento de áudio.
> - **C)** A extração de características é realizada apenas pelas camadas totalmente conectadas das CNNs.
> - **D)** A extração de características envolve identificar padrões nas imagens, como bordas, texturas e formas.
> - **E)** A visão computacional não tem aplicações em diversas indústrias.
>
> > [!success]- Gabarito
> > **Alternativa D está correta.**
> > Nas CNNs, as camadas de convolução aplicam filtros que detectam padrões como bordas, texturas e formas.

---

### Modelos de reconhecimento de objetos
Neste vídeo, vamos explorar diferentes modelos de reconhecimento de objetos em visão computacional, destacando suas aplicações em negócios. Não deixe de conferir!

**Conteúdo Interativo**
🎬 [Assistir Vídeo: IA Aplicada à Visão Computacional](<file:///G:/Meu Drive/newton/Ciencia de Dados em Python/Tema 3 - Ia Aplicada à Visão Computacional/MOD0-VIDINT-CPP_IA APLICADA A VISÃO COMPUTACIONAL _PGM_EDITADO_1.mp4>)

#### Aprendizado profundo para reconhecimento de objetos
As CNNs aprendem representações em níveis hierárquicos de características visuais, permitindo reconhecimento preciso em sistemas de vigilância, automação industrial e assistência médica.

![Esquema básico de Deep Learning](10_esquema_deep_learning.jpg)
*Esquema básico de Deep Learning*

#### CNNs para detecção de objetos e otimização
Na detecção de objetos (veículos autônomos, segurança, robótica), a avaliação contínua com **precisão, recall e F1-score** orienta o ajuste de hiperparâmetros, modificações na arquitetura e aumento de dados para reduzir falsos positivos.

> [!question]- Atividade 2 (Módulo 2)
> Com o aumento da disponibilidade de dados e avanços em algoritmos, as redes neurais convolucionais (CNNs) surgiram como uma das abordagens mais eficazes para essa tarefa. Considerando as CNNs, analise as alternativas e assinale a opção correta.
>
> - **A)** As CNNs não são eficazes para reconhecimento de objetos em imagens.
> - **B)** As CNNs são eficazes apenas em condições específicas para reconhecimento de objetos.
> - **C)** A capacidade das CNNs de aprender representações de níveis hierárquicos de características visuais é a base para o seu sucesso prático.
> - **D)** As CNNs não são muito utilizadas para reconhecimento de objetos em imagens.
> - **E)** As CNNs são úteis apenas quando há poucos dados disponíveis.
>
> > [!success]- Gabarito
> > **Alternativa C está correta.**
> > Aprender representações hierárquicas de características visuais é a base do sucesso das CNNs no reconhecimento de objetos.

---

### Segmentação de imagens em visão computacional
Neste vídeo, vamos explorar métodos de segmentação de imagens em visão computacional, demonstrando seu papel em diagnóstico médico e controle de qualidade industrial. Assista!

**Conteúdo Interativo**
🎬 [Assistir Vídeo: IA Aplicada à Visão Computacional](<file:///G:/Meu Drive/newton/Ciencia de Dados em Python/Tema 3 - Ia Aplicada à Visão Computacional/MOD0-VIDINT-CPP_IA APLICADA A VISÃO COMPUTACIONAL _PGM_EDITADO_1.mp4>)

#### Segmentação semântica vs. Segmentação de instâncias
* **Segmentação semântica:** Atribui um rótulo semântico (classe) a cada pixel da imagem (pessoa, carro, árvore etc.).
* **Segmentação de instâncias:** Além do rótulo semântico por pixel, distingue **individualmente** cada instância de objetos da mesma classe — essencial para separar objetos sobrepostos ou próximos.

![Segmentação de instâncias de tomografia computadorizada do tórax renderizada em 3D](11_segmentacao_instancias_torax_3d.jpg)
*Segmentação de instâncias de tomografia computadorizada do tórax renderizada em 3D*

#### Aplicações empresariais da segmentação
1. **Varejo:** Identificar e contar produtos nas prateleiras, monitorar estoque e otimizar layout.
2. **Indústria automotiva:** Identificar e rastrear pedestres, veículos e obstáculos (ADAS).
3. **Agricultura de precisão:** Monitorar crescimento de plantas, identificar pragas e otimizar pesticidas.
4. **Área da saúde:** Diagnóstico precoce de doenças e segmentação de órgãos para planejamento cirúrgico.

> [!question]- Atividade 3 (Módulo 2)
> A segmentação semântica é uma técnica avançada de processamento de imagens cujo objetivo é identificar e classificar os diferentes objetos ou regiões na imagem com base em sua semântica. Considerando o texto, analise as alternativas e assinale a opção correta.
>
> - **A)** A segmentação semântica atribui rótulo semântico a cada pixel na imagem.
> - **B)** O objetivo da segmentação semântica é identificar apenas objetos específicos na imagem.
> - **C)** A segmentação semântica permite uma compreensão menos detalhada e precisa do conteúdo da imagem.
> - **D)** As redes neurais convolucionais (CNNs) não são utilizadas para realizar a segmentação semântica.
> - **E)** A segmentação semântica tem aplicações limitadas em áreas, como vigilância por vídeo, navegação autônoma e análise de imagens médicas.
>
> > [!success]- Gabarito
> > **Alternativa A está correta.**
> > A segmentação semântica distingue diferentes regiões atribuindo um rótulo semântico a cada pixel da imagem.

---

### Reconhecimento de cenas em visão computacional
Neste vídeo, falaremos sobre o reconhecimento de cenas que visa identificar e classificar ambientes e contextos presentes em imagens. Confira!

**Conteúdo Interativo**
🎬 [Assistir Vídeo: IA Aplicada à Visão Computacional](<file:///G:/Meu Drive/newton/Ciencia de Dados em Python/Tema 3 - Ia Aplicada à Visão Computacional/MOD0-VIDINT-CPP_IA APLICADA A VISÃO COMPUTACIONAL _PGM_EDITADO_1.mp4>)

#### Classificação de ambientes
As CNNs são treinadas com conjuntos de dados rotulados para reconhecer cenários completos (ruas urbanas, florestas, praias, interiores de edifícios), sendo fundamentais para navegação autônoma e análise de imagens de satélite.

![Representação de utilização das CNNs em veículo autônomo](12_cnns_veiculo_autonomo.jpg)
*Representação de utilização das CNNs em veículo autônomo*

#### Análise de contexto espacial
As CNNs compreendem a posição relativa entre os objetos de uma cena:

| Objeto | Posição (x, y) |
| :--- | :---: |
| Sofá | (100, 50) |
| Mesa | (150, 120) |
| Cadeira | (130, 90) |
| Televisão | (50, 200) |

*Localização de móveis — Sérgio Assunção Monteiro*

#### Aplicações práticas em reconhecimento de cenas
1. **Sistemas de vigilância:** Detecção automática de atividades suspeitas (roubos, vandalismos).
2. **Agricultura de precisão:** Análise de campos para detectar pragas ou necessidade de irrigação.
3. **Realidade aumentada:** Sobreposição de informações virtuais com base no contexto espacial do ambiente.

> [!question]- Atividade 4 (Módulo 2)
> Na classificação de ambientes, as redes neurais convolucionais (CNNs) têm uma função essencial ao permitir a identificação e rotulação de diferentes tipos de cenários em imagens, utilizando conjuntos de dados previamente rotulados. Considerando as CNNs, analise as alternativas e assinale a opção correta.
>
> - **A)** As CNNs não são utilizadas na classificação de ambientes em imagens.
> - **B)** As CNNs são treinadas para identificar padrões visuais específicos associados a ambientes comuns.
> - **C)** As CNNs são treinadas apenas com conjuntos de dados não rotulados.
> - **D)** As CNNs não são capazes de reconhecer diferentes tipos de cenários em imagens.
> - **E)** As CNNs são treinadas apenas para reconhecer cenários urbanos.
>
> > [!success]- Gabarito
> > **Alternativa B está correta.**
> > As CNNs aprendem texturas, cores e formas de dados rotulados para identificar padrões visuais de diferentes ambientes.

---

### Aplicações avançadas de IA em visão computacional
Neste vídeo, exploramos como a IA em visão computacional está revolucionando a análise de imagens, desde a detecção de eventos anômalos até a síntese de imagens. Assista!

**Conteúdo Interativo**
🎬 [Assistir Vídeo: IA Aplicada à Visão Computacional](<file:///G:/Meu Drive/newton/Ciencia de Dados em Python/Tema 3 - Ia Aplicada à Visão Computacional/MOD0-VIDINT-CPP_IA APLICADA A VISÃO COMPUTACIONAL _PGM_EDITADO_1.mp4>)

#### Geração de imagens (GANs)
Nas **Redes Generativas Adversariais (GANs)**, duas redes competem: o **Gerador** cria imagens sintéticas e o **Discriminador** avalia se são reais ou falsas, refinando continuamente a qualidade.

![Esquema de trabalho de uso de rede generativa adversarial](13_esquema_gan.jpg)
*Esquema de trabalho de uso de rede generativa adversarial*

#### Análise de vídeo em tempo real e tomada de decisões
* **Análise de vídeo em tempo real:** Detecta objetos, padrões de movimento e intrusões em sistemas de vigilância.
* **IA para tomada de decisões:** Em veículos autônomos, CNNs interpretam sinais, pedestres e outros veículos para acelerar, frear ou fazer curvas em tempo real.

![Carro autônomo em uma estrada](14_carro_autonomo_estrada.jpg)
*Carro autônomo em uma estrada*

> [!question]- Atividade 5 (Módulo 2)
> A geração de imagens é uma área empolgante da visão computacional, na qual redes neurais convolucionais (CNNs) têm um papel fundamental. Considerando o texto, analise as alternativas e assinale a opção correta.
>
> - **A)** As CNNs não têm um papel na geração de imagens realistas.
> - **B)** A geração de imagens não tem aplicações práticas.
> - **C)** A geração de imagens é realizada exclusivamente por meio de redes neurais recorrentes (RNNs).
> - **D)** A geração de imagens pode ser alcançada com o uso de redes generativas adversariais (GANs).
> - **E)** A geração de imagens é uma técnica obsoleta na área da visão computacional.
>
> > [!success]- Gabarito
> > **Alternativa D está correta.**
> > CNNs em conjunto com GANs permitem gerar imagens sintéticas altamente realistas.

---

## 3. Arquiteturas para visão computacional

### Arquiteturas convolutivas em visão computacional
Neste vídeo, exploraremos as arquiteturas convolutivas em visão computacional, destacando sua importância e aplicabilidade em cenários de negócios. Confira!

**Conteúdo Interativo**
🎬 [Assistir Vídeo: IA Aplicada à Visão Computacional](<file:///G:/Meu Drive/newton/Ciencia de Dados em Python/Tema 3 - Ia Aplicada à Visão Computacional/MOD0-VIDINT-CPP_IA APLICADA A VISÃO COMPUTACIONAL _PGM_EDITADO_1.mp4>)

* **Fundamentos:** Camadas convolucionais (extração de características) → Camadas de pooling (redução de dimensionalidade) → Camadas totalmente conectadas (classificação final). Exemplo clássico: **LeNet-5** (Yann LeCun), usada no reconhecimento de dígitos manuscritos.
* **Casos de uso empresariais:**
  1. **Setor varejista:** Monitoramento de estoque em tempo real e detecção de furtos.
  2. **Indústria automotiva:** Sistemas avançados de assistência ao motorista (ADAS).
  3. **Setor da saúde:** Diagnósticos por imagem e detecção precoce de doenças.

> [!question]- Atividade 1 (Módulo 3)
> As arquiteturas convolutivas são essenciais para o processamento eficiente de imagens em visão computacional. Considerando o texto, analise as alternativas e assinale a opção correta.
>
> - **A)** As arquiteturas convolutivas não têm importância para as CNNs.
> - **B)** As arquiteturas convolutivas consistem apenas em camadas de pooling.
> - **C)** As arquiteturas convolutivas não são essenciais para o processamento eficiente de imagens.
> - **D)** As arquiteturas convolutivas são responsáveis pela classificação final em visão computacional.
> - **E)** As arquiteturas convolutivas formam a base das redes neurais convolucionais (CNNs).
>
> > [!success]- Gabarito
> > **Alternativa E está correta.**
> > As arquiteturas convolutivas formam a base das CNNs para processar e interpretar imagens.

---

### CNNs para reconhecimento de imagens
Neste vídeo, vamos investigar como as CNNs são usadas em reconhecimento de imagens em empresas (segurança, reconhecimento facial e análise médica). Não deixe de conferir!

**Conteúdo Interativo**
🎬 [Assistir Vídeo: IA Aplicada à Visão Computacional](<file:///G:/Meu Drive/newton/Ciencia de Dados em Python/Tema 3 - Ia Aplicada à Visão Computacional/MOD0-VIDINT-CPP_IA APLICADA A VISÃO COMPUTACIONAL _PGM_EDITADO_1.mp4>)

* **Camadas:** Convolucionais (filtros) + Pooling (redução preservando características) + Totalmente conectadas (classificação).
* **Treinamento e avaliação:** Ajuste de pesos e vieses via gradiente descendente sobre dados rotulados; avaliação com acurácia, precisão e recall.
* **Aplicações empresariais:** Automação de inventário no **varejo** e detecção de atividades suspeitas em tempo real na **segurança**.

> [!question]- Atividade 2 (Módulo 3)
> As redes neurais convolucionais (CNNs) são fundamentais na área de visão computacional, sendo que sua arquitetura consiste em várias camadas, incluindo camadas convolucionais, de pooling e camadas totalmente conectadas. Considerando o texto, analise as alternativas e assinale a opção correta.
>
> - **A)** As CNNs não têm importância na visão computacional.
> - **B)** As CNNs são úteis apenas para processar texto em visão computacional.
> - **C)** As CNNs são fundamentais na visão computacional devido à sua capacidade de processar e extrair características de imagens de forma eficiente.
> - **D)** A arquitetura das CNNs consiste apenas em camadas de pooling.
> - **E)** As CNNs são exclusivamente usadas em visão computacional para reconhecimento de voz.
>
> > [!success]- Gabarito
> > **Alternativa C está correta.**
> > A arquitetura especializada das CNNs permite processar e extrair características visuais de forma eficiente.

---

### Redes neurais recorrentes (RNNs) em visão computacional
Neste vídeo, vamos entender como as RNNs são aplicadas na análise de vídeo para identificar padrões e eventos temporais. Acompanhe!

**Conteúdo Interativo**
🎬 [Assistir Vídeo: IA Aplicada à Visão Computacional](<file:///G:/Meu Drive/newton/Ciencia de Dados em Python/Tema 3 - Ia Aplicada à Visão Computacional/MOD0-VIDINT-CPP_IA APLICADA A VISÃO COMPUTACIONAL _PGM_EDITADO_1.mp4>)

* **Arquitetura:** Projetadas para **dados sequenciais** (vídeos, séries temporais, texto). Possuem **conexões retroativas** e memória interna que permitem que informações anteriores influenciem a saída atual.
* **Análise temporal:** Modelam dependências ao longo do tempo — ex.: reconhecimento de ações (caminhar, correr, dirigir) e gestos com mãos/dedos.
* **Aplicações empresariais:**
  1. **Varejo:** Análise de tráfego e tempo de permanência dos clientes em lojas.
  2. **Segurança:** Detecção em tempo real de invasões, roubos ou vandalismo.
  3. **Manufatura:** Monitoramento contínuo da produção para prevenir falhas.

> [!question]- Atividade 3 (Módulo 3)
> As redes recorrentes são um tipo de rede neural artificial projetada para reconhecer padrões em sequências de dados. Considerando o texto, analise as alternativas e assinale a opção correta.
>
> - **A)** As RNNs não são projetadas para lidar com dados sequenciais.
> - **B)** As RNNs possuem conexões retroativas que não influenciam a saída atual.
> - **C)** As RNNs são adequadas apenas para dados sequenciais.
> - **D)** As RNNs são especialmente adequadas para lidar com dados nos quais a ordem e o contexto não são importantes.
> - **E)** As RNNs são redes neurais tradicionais sem diferenças significativas.
>
> > [!success]- Gabarito
> > **Alternativa C está correta.**
> > As RNNs utilizam conexões retroativas e memória interna para processar dados sequenciais onde ordem e contexto são essenciais.

---

### Arquiteturas generativas adversariais (GANs) em visão computacional
Neste vídeo, veremos como as GANs são usadas para criar imagens de produtos, aprimorar fotos para publicidade e gerar dados de treinamento. Não deixe de conferir!

**Conteúdo Interativo**
🎬 [Assistir Vídeo: IA Aplicada à Visão Computacional](<file:///G:/Meu Drive/newton/Ciencia de Dados em Python/Tema 3 - Ia Aplicada à Visão Computacional/MOD0-VIDINT-CPP_IA APLICADA A VISÃO COMPUTACIONAL _PGM_EDITADO_1.mp4>)

* **Funcionamento:** Dois modelos competem em um **jogo de minimax**: o **Gerador** cria amostras sintéticas e o **Discriminador** distingue reais de sintéticas.
* **Aplicações:** Arte digital, avatares personalizados, síntese de rostos, imagens médicas sintéticas, remoção de ruído, super-resolução e colorização de fotos P&B.
* **Desafios éticos:** Risco de viés, manipulação (*deepfakes*), difamação, direitos autorais e propriedade intelectual.

> [!question]- Atividade 4 (Módulo 3)
> As redes generativas adversariais (GANs) são compostas de dois modelos: o gerador e o discriminador, que competem em um jogo de minimax. Considerando o texto, analise as alternativas e assinale a opção correta.
>
> - **A)** As GANs são redes neurais unidirecionais que geram amostras de dados sintéticos.
> - **B)** As GANs são compostas de um único modelo que gera e discrimina amostras de dados.
> - **C)** As GANs consistem em dois modelos que cooperam para gerar amostras de dados sintéticos.
> - **D)** As GANs são exclusivamente utilizadas na geração de imagens e não podem ser aplicadas em outros domínios.
> - **E)** As GANs são incapazes de gerar dados de alta qualidade.
>
> > [!success]- Gabarito
> > **Alternativa C está correta.**
> > Gerador e discriminador mantêm uma cooperação indireta por meio da competição constante, elevando a qualidade das amostras sintéticas.

---

### Arquiteturas de processamento em nuvem para visão computacional
Neste vídeo, vamos descobrir como as arquiteturas em nuvem são usadas em monitoramento de tráfego, imagens de satélite e segurança em tempo real. Assista!

**Conteúdo Interativo**
🎬 [Assistir Vídeo: IA Aplicada à Visão Computacional](<file:///G:/Meu Drive/newton/Ciencia de Dados em Python/Tema 3 - Ia Aplicada à Visão Computacional/MOD0-VIDINT-CPP_IA APLICADA A VISÃO COMPUTACIONAL _PGM_EDITADO_1.mp4>)

| Modelo | Descrição |
| :--- | :--- |
| **IaaS** (*Infraestrutura como Serviço*) | Controle total sobre máquinas virtuais e software implantado na nuvem. |
| **PaaS** (*Plataforma como Serviço*) | Plataformas e ferramentas prontas para desenvolver e implantar modelos. |
| **SaaS** (*Software como Serviço*) | Serviços totalmente gerenciados prontos para consumo, sem manter infraestrutura. |

* **Provedores e serviços:** AWS (**Amazon Rekognition**), Microsoft Azure (**Azure Computer Vision**) e Google Cloud Platform (GCP).
* **Casos de uso:** Otimização de layout no **varejo**, reconhecimento facial na **segurança** e inspeção de defeitos na **manufatura**.

> [!question]- Atividade 5 (Módulo 3)
> A escolha do modelo de implantação em nuvem ideal para visão computacional depende de diversos fatores. Considerando o texto, analise as alternativas e assinale a opção correta.
>
> - **A)** Os modelos de implantação em nuvem não oferecem flexibilidade para executar aplicativos de análise de imagens.
> - **B)** Apenas o modelo de software como serviço (SaaS) é adequado para visão computacional.
> - **C)** Os modelos de implantação em nuvem para visão computacional não são escaláveis.
> - **D)** A flexibilidade e escalabilidade da nuvem permitem a adaptação da infraestrutura para processar um pequeno número de imagens ou lidar com grandes volumes de dados em tempo real.
> - **E)** Apenas o modelo de plataforma como serviço (PaaS) é escalável para visão computacional.
>
> > [!success]- Gabarito
> > **Alternativa D está correta.**
> > A computação em nuvem oferece flexibilidade e escalabilidade adaptáveis a diferentes volumes de dados visuais.

---

## 4. Aplicação em Python

### Introdução ao Python para visão computacional
Neste vídeo, oferecemos uma introdução prática ao Python para visão computacional, abordando sintaxe básica, estruturas de dados e controle de fluxo. Vamos lá!

**Conteúdo Interativo**
🎬 [Assistir Vídeo: IA Aplicada à Visão Computacional](<file:///G:/Meu Drive/newton/Ciencia de Dados em Python/Tema 3 - Ia Aplicada à Visão Computacional/MOD0-VIDINT-CPP_IA APLICADA A VISÃO COMPUTACIONAL _PGM_EDITADO_1.mp4>)

O Python é uma linguagem de alto nível valorizada pela simplicidade, legibilidade e ecossistema de bibliotecas (como **OpenCV** e **Pillow**) para carregar, redimensionar, rotacionar, filtrar e salvar imagens.

![Representação da linguagem de programação Python](15_linguagem_python.jpg)
*Representação da linguagem de programação Python*

> [!question]- Atividade 1 (Módulo 4)
> Os fundamentos do Python, tais como sintaxe básica, estruturas de controle, tipos de dados e funções, formam a base sobre a qual podemos construir projetos práticos e complexos. Considerando o texto, analise as alternativas e assinale a opção correta.
>
> - **A)** Não é importante compreender os fundamentos do Python para iniciantes em programação.
> - **B)** Os fundamentos do Python incluem apenas tipos de dados, como inteiros e strings.
> - **C)** Para desenvolver aplicações complexas de visão computacional em Python, é necessário conhecimento da sintaxe básica.
> - **D)** Visão computacional não requer conhecimento prévio de Python.
> - **E)** O aprendizado dos fundamentos do Python não é necessário para explorar tópicos mais avançados.
>
> > [!success]- Gabarito
> > **Alternativa C está correta.**
> > Os elementos básicos do Python fornecem a base indispensável para construir programas eficazes de visão computacional.

---

### Bibliotecas Python para processamento de imagens
Neste vídeo, vamos examinar bibliotecas Python, como OpenCV, Pillow e scikit-image, para processamento de imagens em visão computacional. Confira!

**Conteúdo Interativo**
🎬 [Assistir Vídeo: IA Aplicada à Visão Computacional](<file:///G:/Meu Drive/newton/Ciencia de Dados em Python/Tema 3 - Ia Aplicada à Visão Computacional/MOD0-VIDINT-CPP_IA APLICADA A VISÃO COMPUTACIONAL _PGM_EDITADO_1.mp4>)

* **OpenCV:** Ferramentas completas e recursos avançados de visão computacional.
* **Pillow (PIL):** Abertura, manipulação e salvamento de imagens em vários formatos.
* **Scikit-image:** Orientada a algoritmos científicos de processamento e análise de imagens.

Operações comuns incluem redimensionamento, rotação, corte, ajuste de brilho/contraste, filtros, operações morfológicas, detecção de bordas e conversão de cores:

![Imagem original colorida](16_manipulacao_imagem_colorida.jpg)
*Imagem original colorida*

![Imagem convertida para escala de cinza](17_manipulacao_imagem_cinza.jpg)
*Imagem transformada para escala de cinza*

> [!question]- Atividade 2 (Módulo 4)
> O Python permite realizar tarefas de processamento de imagens usando as funções e métodos fornecidos por bibliotecas como OpenCV e PIL. Considerando o texto, analise as alternativas e assinale a opção correta.
>
> - **A)** A manipulação e transformação de imagens são tarefas opcionais no processamento de imagens.
> - **B)** Em Python, as tarefas de manipulação e transformação de imagens são realizadas apenas usando a biblioteca OpenCV.
> - **C)** As transformações de imagens em Python são limitadas a operações simples, como redimensionamento e corte.
> - **D)** A manipulação e transformação de imagens são tarefas fundamentais no processamento de imagens, permitindo modificar e extrair informações relevantes delas para análise e interpretação.
> - **E)** A manipulação de imagens em Python não inclui operações avançadas, como detecção de bordas ou segmentação.
>
> > [!success]- Gabarito
> > **Alternativa D está correta.**
> > Operações simples e avançadas são essenciais para modificar e extrair informações relevantes das imagens.

---

### Construção de modelos de visão computacional em Python
Neste vídeo, você vai aprender a construir e treinar modelos de visão computacional em Python usando TensorFlow e PyTorch. Vamos lá!

**Conteúdo Interativo**
🎬 [Assistir Vídeo: IA Aplicada à Visão Computacional](<file:///G:/Meu Drive/newton/Ciencia de Dados em Python/Tema 3 - Ia Aplicada à Visão Computacional/MOD0-VIDINT-CPP_IA APLICADA A VISÃO COMPUTACIONAL _PGM_EDITADO_1.mp4>)

Bibliotecas como **TensorFlow**, **Keras** e **PyTorch** simplificam a implementação de CNNs (camadas convolucionais, pooling e camadas densas).

![Exemplo de uma arquitetura CNN](18_arquitetura_cnn_robo.jpg)
*Exemplo de uma arquitetura CNN*

#### Aplicações em projetos de negócios
* **Agricultura e agronegócio:** Drones com câmeras identificam pragas, doenças e estresse hídrico.
* **Setor de seguros:** Fotos e vídeos quantificam danos em sinistros e estimam custos de reparo.
* **Logística e cadeia de suprimentos:** Inspeção de qualidade em tempo real e rastreamento por códigos/embalagens.

> [!question]- Atividade 3 (Módulo 4)
> No campo da visão computacional, a construção e o treinamento de modelos de aprendizado de máquina com Python exigem o uso das ferramentas adequadas. Considerando o texto, analise as alternativas e assinale a opção correta.
>
> - **A)** O treinamento de modelos de aprendizado de máquina não é uma etapa fundamental no desenvolvimento de soluções de visão computacional.
> - **B)** TensorFlow, Keras e PyTorch não são bibliotecas muito utilizadas para construir e treinar modelos de aprendizado de máquina em Python.
> - **C)** Durante o treinamento, os modelos aprendem a partir de um conjunto de dados de treinamento não rotulado.
> - **D)** O treinamento de modelos de aprendizado de máquina em Python não envolve a otimização de hiperparâmetros.
> - **E)** O processo de treinamento de modelos de aprendizado de máquina é importante para o desenvolvimento de modelos eficazes.
>
> > [!success]- Gabarito
> > **Alternativa E está correta.**
> > O treinamento (seleção de dados, escolha de algoritmos e otimização de hiperparâmetros) é essencial para modelos eficazes.

---

### Pré-processamento de dados e augmentação de imagens em Python
Neste vídeo, vamos identificar técnicas de pré-processamento de dados (redimensionamento, normalização e aumento de dados) para melhorar a robustez dos modelos. Não deixe de conferir!

**Conteúdo Interativo**
🎬 [Assistir Vídeo: IA Aplicada à Visão Computacional](<file:///G:/Meu Drive/newton/Ciencia de Dados em Python/Tema 3 - Ia Aplicada à Visão Computacional/MOD0-VIDINT-CPP_IA APLICADA A VISÃO COMPUTACIONAL _PGM_EDITADO_1.mp4>)

* **Pré-processamento:** Normalização (ex.: dividir pixels por 255 para `[0, 1]`), redimensionamento, conversão de cores, remoção de ruído e correção de distorções.
* **Augmentação (*Data Augmentation*):** Gera novas variações a partir das imagens originais (rotação, translação, espelhamento, brilho/contraste) para ampliar a diversidade do dataset.

![Comparação entre imagem original e imagens aumentadas](19_augmentacao_imagens_gato.jpg)
*Comparação entre imagem original e imagens aumentadas*

> [!question]- Atividade 4 (Módulo 4)
> Dentro do contexto da visão computacional, o pré-processamento de dados é muito importante na preparação adequada dos dados para análise e modelagem. Considerando o texto, analise as alternativas e assinale a opção correta.
>
> - **A)** O pré-processamento de dados não é importante na visão computacional.
> - **B)** Normalização de valores de pixel não é uma técnica comum de pré-processamento de dados em visão computacional.
> - **C)** O pré-processamento de dados em visão computacional não ajuda a tornar os modelos mais robustos durante o treinamento.
> - **D)** Remover ruído e corrigir distorções não são consideradas técnicas de pré-processamento de dados em visão computacional.
> - **E)** O pré-processamento de dados em visão computacional abrange técnicas como normalização, redimensionamento, remoção de ruído e correção de distorções.
>
> > [!success]- Gabarito
> > **Alternativa E está correta.**
> > Todas essas técnicas aprimoram a qualidade dos dados e a eficácia dos modelos.

---

### Implementação de CNNs em Python para visão computacional (Base MNIST)
A base **MNIST** (*Modified National Institute of Standards and Technology*) contém **70.000 imagens** em escala de cinza de dígitos manuscritos (0 a 9), sendo 60.000 para treino e 10.000 para teste.

![Exemplo de base MNIST](20_base_mnist.jpg)
*Exemplo de base MNIST*

**Conteúdo Interativo**
🎬 [Assistir Vídeo: IA Aplicada à Visão Computacional](<file:///G:/Meu Drive/newton/Ciencia de Dados em Python/Tema 3 - Ia Aplicada à Visão Computacional/MOD0-VIDINT-CPP_IA APLICADA A VISÃO COMPUTACIONAL _PGM_EDITADO_1.mp4>)

#### Roteiro de prática — Treinamento da rede neural (Google Colab)

**Passo 1)** Instale o TensorFlow:
```bash
!pip install tensorflow
```

**Passo 2 e 3)** Implemente e execute no Google Colab:
```python
import tensorflow as tf
from tensorflow.keras import layers, models
from keras.datasets import mnist
import numpy as np
import matplotlib.pyplot as plt

# Carregar dados MNIST
(train_images, train_labels), (test_images, test_labels) = mnist.load_data()

# Pré-processamento: redimensionar e normalizar para [0, 1]
train_images = train_images.reshape((60000, 28, 28, 1)).astype('float32') / 255
test_images = test_images.reshape((10000, 28, 28, 1)).astype('float32') / 255

# Converter rótulos em codificação one-hot
train_labels = tf.keras.utils.to_categorical(train_labels)
test_labels = tf.keras.utils.to_categorical(test_labels)

# Construir o modelo CNN
model = models.Sequential([
    layers.Conv2D(32, (3, 3), activation='relu', input_shape=(28, 28, 1)),
    layers.MaxPooling2D((2, 2)),
    layers.Conv2D(64, (3, 3), activation='relu'),
    layers.MaxPooling2D((2, 2)),
    layers.Conv2D(64, (3, 3), activation='relu'),
    layers.Flatten(),
    layers.Dense(64, activation='relu'),
    layers.Dense(10, activation='softmax')
])

# Compilar o modelo
model.compile(
    optimizer='adam',
    loss='categorical_crossentropy',
    metrics=['accuracy']
)

# Treinar o modelo
model.fit(
    train_images, train_labels,
    epochs=5,
    batch_size=64,
    validation_data=(test_images, test_labels)
)
```

#### Matriz de confusão com Seaborn

**Passo 4)** Instale o Seaborn:
```bash
!pip install seaborn
```

**Passo 5 e 6)** Gere e plote a matriz de confusão:
```python
import seaborn as sns

# Fazer previsões no conjunto de teste
predictions = model.predict(test_images)

# Converter previsões em rótulos
predicted_labels = np.argmax(predictions, axis=1)
true_labels = np.argmax(test_labels, axis=1)

# Calcular a matriz de confusão
confusion_matrix = tf.math.confusion_matrix(
    labels=true_labels,
    predictions=predicted_labels
)

# Plotar o mapa de calor
plt.figure(figsize=(10, 8))
sns.heatmap(confusion_matrix, annot=True, fmt='d', cmap='viridis')
plt.xlabel('Classe Predita')
plt.ylabel('Classe Verdadeira')
plt.title('Matriz de Confusão')
plt.show()
```

![Matriz de confusão - Modelo original](21_matriz_confusao_original.jpg)
*Matriz de confusão (modelo original com 3 camadas convolucionais)*

#### Faça você mesmo!
Comente a terceira camada convolucional (`# layers.Conv2D(64, (3, 3), activation='relu'),`) e execute novamente o treinamento e a matriz de confusão. Houve modificação dos resultados? Por quê?

> [!success]- Chave de resposta
> ![Matriz de confusão - Modelo modificado](22_matriz_confusao_modificada.jpg)
> *Matriz de confusão após comentar a 3ª camada convolucional*
>
> Comparando as duas matrizes, percebemos que a segunda possui **mais erros** do que a primeira. Isso ocorre porque eliminamos uma camada de convolução que tem por objetivo capturar características das imagens ao longo do processamento das camadas.

---

## 5. Conclusão

### Considerações finais
Neste conteúdo você aprendeu:
* Quais são e como funcionam as metodologias da inteligência artificial.
* Fundamentos da representação de objetos e de cenas.
* Quais são algumas das principais arquiteturas para visão computacional (CNNs, RNNs, GANs e nuvem).
* Aplicação de IA para visão computacional em Python.

### Explore +
* Assista ao filme *Ex_Machina: Instinto Artificial*, de Alex Garland (2015).
* Acesse o site oficial do Google Cloud e procure por *Visão Computacional*.
* Confira a documentação oficial: *O tutorial de Python — Documentação Python 2024*.

### Referências
* BISHOP, C. M. *Pattern recognition and machine learning*. New York: Springer, 2006.
* GONZALEZ, R. C.; WOODS, R. E. *Processamento Digital de Imagens*. 3. ed. São Paulo: Pearson, 2009.
* GOODFELLOW, I.; BENGIO, Y.; COURVILLE, A. *Deep Learning*. Cambridge, MA: MIT Press, 2016.
* MINICHINO, J.; HOWSE, J. *Learning OpenCV 4 Computer Vision with Python 3*. 3rd ed. Packt Publishing, 2020.
* RASCHKA, S.; MIRJALILI, V. *Python Machine Learning: Machine Learning and Deep Learning with Python, scikit-learn, and TensorFlow 2*. Birmingham: Packt Publishing, 2019.
* RUSSEL, S.; NORVIG, P. *Inteligência Artificial*. 3. ed. Rio de Janeiro: GEN, 2020.
* SONKA, M.; HLAVAC, V.; BOYLE, R. *Image processing, analysis, and machine vision*. Cengage Learning, 2014.
* SZELISKI, R. *Computer Vision: Algorithms and Applications*. London: Springer, 2010.

---
titulo: "Redes neurais convolucionais"
autor: "Prof. Sérgio Assunção Monteiro"
tags:
  - redes-neurais-convolucionais
  - cnn
  - deep-learning
  - visao-computacional
  - tensorflow
  - python
---

# Redes neurais convolucionais

**Autor:** Prof. Sérgio Assunção Monteiro

![Redes neurais convolucionais](imagens/01_capa_redes_neurais_convolucionais.jpg)
*Redes neurais convolucionais*

**Descrição:** Conceitos sobre as redes neurais de convolução e suas aplicações no contexto de aprendizado de máquina profundo.

**Propósito:** Compreender os fundamentos das redes de convolução ou convolucionais (CNN — *Convolutional Neural Networks*) e as principais arquiteturas e aplicações para classificação de imagens em aprendizado de máquina profundo.

---

**Conteúdo Interativo**
🎬 [Assistir Vídeo: Resumo Redes Neurais Convolucionais ](<file:///G:/Meu Drive/newton/Ciencia de Dados em Python/Tema 2 - Redes Neurais Convolucionais/Tema 2 - Redes Neurais Convolucionais.mp4>)

## 1. Itens Iniciais

### Preparação
É necessário criar uma conta no Google Colab para executar os exemplos desenvolvidos na linguagem Python.

### Objetivos
- **Módulo 1 — Fundamentos de redes convolucionais:** Identificar fundamentos de redes convolucionais e suas aplicações.
- **Módulo 2 — Arquiteturas de redes convolucionais:** Distinguir as principais variações de arquiteturas de redes convolucionais e suas aplicações.
- **Módulo 3 — Classificação de imagens com rede convolucional:** Empregar rede convolucional para classificação de imagens.

### Introdução
As redes neurais artificiais são aplicadas com sucesso em diferentes contextos. De modo geral, elas simulam aspectos da biologia que são representados por meio de modelos computacionais. Recentemente, elas ganharam mais destaque com a utilização do termo **"Aprendizado Profundo"** em que as arquiteturas das redes possuem camadas ocultas que se conectam para extrair características dos dados de treinamento.

As redes de aprendizado profundo possuem categorias que são mais adequadas para determinadas situações, como é o caso das **redes neurais de convolução ou convolucionais (CNN — *Convolutional Neural Networks*)**. As redes CNN têm sido empregadas com sucesso para aplicações de visão computacional. São estruturas elaboradas com diversos aspectos que devem ser parametrizados. Felizmente, existem frameworks e bibliotecas computacionais que facilitam o trabalho de desenvolvimento. Essa área é muito relevante e tem crescido bastante nos últimos anos e ainda tem muito espaço para avançar.

---

## 2. Módulo 1 — Fundamentos de redes convolucionais

![Módulo 1 - Fundamentos de redes convolucionais](imagens/02_modulo1_fundamentos_cnn.jpg)
*Módulo 1 — Fundamentos de redes convolucionais*

Ao final deste módulo, você será capaz de identificar fundamentos de redes convolucionais e suas aplicações.

### Ligando os pontos (Case: Enxergue Mais S.A.)
A **Enxergue Mais S.A.** (empresa fictícia) atua no ramo de segurança privada, desenvolvendo soluções de software utilizadas para aumentar os controles de proteção de pessoas e recursos patrimoniais:
- Detecção de movimentos suspeitos;
- Identificação de pessoas em imagens estáticas e dinâmicas;
- Detecção de objetos que ofereçam riscos à segurança.

Depois que qualquer uma dessas aplicações é acionada, são enviados alertas aos responsáveis pela segurança. Seus sócios fundadores conheceram as redes CNN em um curso de aprendizado profundo e enxergaram a oportunidade de aplicá-las à visão computacional voltada para segurança. No início, enfrentaram dificuldades porque o comportamento das CNNs é fortemente influenciado pela arquitetura, pelos parâmetros e pelos dados de treinamento. A estratégia adotada foi aprofundar os estudos e realizar mais testes, consolidando o alto padrão de qualidade da empresa.

#### Atividade 1 (Módulo 1 — Ligando os pontos)
Como visto, a Enxergue Mais S.A. encontrou nas redes CNN uma oportunidade de melhorar a qualidade de suas soluções. O que essas redes têm de especial que você poderia aplicar em sua empresa?

- A) Funcionam muito bem para aplicações de visão computacional.
- B) São redes modernas que ajudam a fortalecer a marca da empresa.
- C) São muito simples de serem usadas.
- D) Foi uma tentativa da empresa que deu certo.
- E) São o único modelo computacional adequado para o tipo de problema da empresa.

> [!success]- Gabarito
> **Alternativa A está correta.**
>
> As redes CNNs são aplicadas para problemas de visão computacional com muito sucesso. No caso da Enxergue Mais S.A., os tomadores de decisão aprenderam isso e tiveram de trabalhar bastante para viabilizar o uso no dia a dia da empresa.

#### Atividade 2 (Módulo 1 — Ligando os pontos)
Considere a seguinte situação: você é responsável por demonstrar a eficácia de uma rede CNN sobre outros modelos existentes na Enxergue Mais S.A. Como faria essa tarefa?

- A) Através de métricas específicas de qualidade específica para cada modelo.
- B) Com a aplicação de testes em um conjunto específico de dados.
- C) Através de testes que utilizassem uma medida de qualidade comum para os modelos.
- D) Não é possível realizar esse tipo de teste, pois cada modelo tem seus pontos fortes e fracos.
- E) Os modelos devem ser testados através das soluções oferecidas por bibliotecas de linguagens de programação.

> [!success]- Gabarito
> **Alternativa C está correta.**
>
> Para testar a eficácia de um modelo em relação a outros, é preciso utilizar uma métrica comum. No caso da Enxergue Mais S.A., é necessário realizar testes em massas de dados aleatórios que combinem situações muito simples e muito complexas para verificar qual a resposta que os modelos produzem.

#### Atividade 3 (Módulo 1 — Ligando os pontos)
Considere a seguinte situação: você foi convidado para participar de um treinamento da Enxergue Mais S.A. cujo objetivo é qualificar profissionais para trabalhar nas soluções dela. Como você se comportaria nesse curso para conseguir se destacar?

> [!success]- Gabarito
> **Chave de resposta:**
>
> Uma empresa como a Enxergue Mais S.A. está à procura, constantemente, de pessoas talentosas e que possam contribuir para a expansão dos negócios. Portanto, um curso de qualificação deve ser visto como uma ótima oportunidade de demonstrar interesse por redes CNN aplicadas aos problemas da empresa. Estudar, fazer os exercícios e apresentar propostas de soluções é uma excelente forma de se destacar.

---

### Introdução às redes neurais convolucionais (CNN)
[[redes_neurais_convolucionais_cnn]]

As redes neurais artificiais são modelos computacionais baseados na estrutura de uma rede de neurônios biológicos, usadas com sucesso no reconhecimento de padrões. Com o avanço das aplicações, surgiram arquiteturas especializadas para domínios específicos, como a **visão computacional** — técnicas que permitem a um sistema computacional distinguir objetos em cenários estáticos ou dinâmicos.

As **CNNs (*Convolutional Neural Networks*)** foram projetadas para extrair características dos objetos de forma automática e adaptativa, por meio do algoritmo de treinamento de retropropagação (*backpropagation*), usando blocos de construção em estruturas de hierarquias espaciais:
- Camadas de convolução (`CONV`);
- Camadas de aglomeração (`POOL`);
- Camadas totalmente conectadas (*Dense*).

### Arquitetura do córtex visual
A origem das redes convolucionais está nos trabalhos de **David H. Hubel e Torsten Wiesel** (1958–1959; 1968), que realizaram experimentos com gatos e macacos sobre a estrutura do córtex visual (rendendo-lhes o Prêmio Nobel de Medicina e Fisiologia em 1981).

Muitos neurônios no córtex visual têm um pequeno **campo receptor local**, reagindo apenas a estímulos visuais em determinada região do campo visual (por exemplo, apenas a linhas horizontais ou a outras orientações). Os campos receptivos de diferentes neurônios se sobrepõem para cobrir todo o campo visual, permitindo detectar padrões complexos. Esses estudos e a rede **neocognitron** (Fukushima, 1980) evoluíram para as CNNs modernas.

### Camada de convolução (`CONV`)


---

# Introdução às redes neurais convolucionais (CNN)

As redes neurais artificiais são modelos computacionais baseados na estrutura de uma rede de neurônios biológicos. Elas são usadas com bastante sucesso no reconhecimento de padrões e, por isso, são utilizadas para resolver muitos problemas práticos.

Com o avanço das aplicações das redes neurais, foram feitas adaptações das arquiteturas dos modelos que tinham como objetivo tratar, de forma mais especializada, determinados domínios de problemas.

![Detecção de objetos e pessoas em cenário urbano por visão computacional](imagens/01_visao_computacional_deteccao_objetos.jpg)
*Detecção de objetos e pessoas em cenário urbano por visão computacional*

Um desses domínios de problemas é a **visão computacional**, a qual trata das técnicas para que um sistema computacional possa distinguir objetos em cenários que podem ser estáticos ou dinâmicos e, dessa maneira, fornecer dados para que outras estruturas sistêmicas possam analisar as propriedades desses objetos ou, ainda, acionar outras ações.

Nesse sentido, surgiram as redes neurais de convolução, mais conhecidas pela sigla **CNN**, que é uma abreviação do termo original em inglês: *Convolutional Neural Network*.

As CNN são uma classe de redes neurais artificiais que é aplicada com sucesso para visão computacional.

O projeto da CNN foi desenvolvido para que ela extraia características dos objetos de forma automática e adaptativa, por meio de algoritmo de treinamento de retropropagação, usando, para isso, vários blocos de construção como:

- Camada de convolução (`CONV`)
- Camada de preenchimento (*Padding*)

---

## 1. Camada de convolução

A camada de convolução é responsável por mapear as características da imagem que vamos fornecer para a CNN.

> [!info] Nomenclatura
> Cabe ressaltar que a camada de convolução é referida pela expressão **CONV**.

Então, a camada **CONV** faz uso de filtros que realizam operações de convolução enquanto ela processa a imagem de entrada. Veja um exemplo de uma camada de convolução:

![Exemplo de operação de convolução entre matriz de entrada e kernel](imagens/02_operacao_convolucao_entrada_kernel_resultado.jpg)
*Exemplo de operação de convolução entre matriz de entrada e kernel*

### Representação Matricial da Operação de Convolução

A submatriz $3 \times 3$ destacada no canto superior esquerdo da imagem de entrada é multiplicada elemento a elemento (*produto de Hadamard*) pelo **Kernel (Filtro)** $3 \times 3$, e a soma dos produtos gera o primeiro elemento do **Mapa de Características**:

$$
\begin{bmatrix}
1 & 0 & 0 \\
1 & 1 & 1 \\
0 & 0 & 1
\end{bmatrix}
*
\begin{bmatrix}
1 & 2 & 3 \\
4 & 5 & 6 \\
7 & 8 & 9
\end{bmatrix}
=
(1\cdot 1 + 0\cdot 2 + 0\cdot 3) + (1\cdot 4 + 1\cdot 5 + 1\cdot 6) + (0\cdot 7 + 0\cdot 8 + 1\cdot 9) = 25
$$

---

## 2. Camada de preenchimento (*Padding*)

Um aspecto que a CNN trata é que o centro de cada *kernel* possa se sobrepor ao elemento mais externo da submatriz de entrada. Isso é feito por meio de uma técnica chamada de preenchimento, mais conhecida pelo nome original em inglês (**padding**), sendo mais comumente usada a de **preenchimento com zeros** (*zero-padding*).

Na imagem a seguir, apresentamos um exemplo de *padding*:

![Matriz de entrada 6x6 expandida para 8x8 com preenchimento de zeros nas bordas](imagens/03_camada_preenchimento_zero_padding.jpg)
*Matriz de entrada 6x6 expandida para 8x8 com preenchimento de zeros nas bordas*

### Representação da Matriz com *Zero-Padding* ($8 \times 8$)

$$
\begin{bmatrix}
\mathbf{0} & \mathbf{0} & \mathbf{0} & \mathbf{0} & \mathbf{0} & \mathbf{0} & \mathbf{0} & \mathbf{0} \\
\mathbf{0} & 1 & 0 & 0 & 1 & 0 & 1 & \mathbf{0} \\
\mathbf{0} & 1 & 1 & 1 & 1 & 1 & 1 & \mathbf{0} \\
\mathbf{0} & 0 & 0 & 1 & 1 & 1 & 0 & \mathbf{0} \\
\mathbf{0} & 1 & 1 & 1 & 1 & 0 & 1 & \mathbf{0} \\
\mathbf{0} & 1 & 0 & 1 & 0 & 0 & 0 & \mathbf{0} \\
\mathbf{0} & 0 & 1 & 1 & 1 & 1 & 1 & \mathbf{0} \\
\mathbf{0} & \mathbf{0} & \mathbf{0} & \mathbf{0} & \mathbf{0} & \mathbf{0} & \mathbf{0} & \mathbf{0}
\end{bmatrix}
$$

---

A camada de convolução é responsável por mapear as características da imagem fornecida para a CNN, utilizando filtros (*kernels*) que realizam operações de convolução (`*`) sobre a imagem de entrada.

Em um exemplo de uma imagem de entrada $6 \times 6$ com valores binários (`0` ou `1`) e um filtro $3 \times 3$, o valor `25` na matriz de resultado é obtido por:

$$f = 1\times 1 + 0\times 2 + 0\times 3 + 1\times 4 + 1\times 5 + 1\times 6 + 0\times 7 + 0\times 8 + 1\times 9 = 1 + 4 + 5 + 6 + 9 = 25$$

*(Nota: o diagrama "Camada de convolução" não foi renderizado no PDF original).*

O deslocamento do filtro sobre a imagem de entrada é chamado de tamanho do passo (**stride**). Os hiperparâmetros da camada de convolução incluem o tamanho do filtro e o passo, e sua saída é chamada de **mapa de características** (ou mapa de ativação).

### Camada de preenchimento (*Padding*)
Para permitir que o centro de cada *kernel* se sobreponha ao elemento mais externo da submatriz de entrada, utiliza-se o **preenchimento (*padding*)**, comumente com zeros (*zero padding*). Sem o preenchimento de zeros, cada mapa de características sucessivo ficaria menor após a convolução.

*(Nota: o diagrama "Exemplo de padding" não foi renderizado no PDF original).*

### Função de ativação
Após a operação de convolução, os resultados passam por uma função de ativação não linear:

- **Função sigmoide (logística):**
  $$\sigma(s) = \frac{1}{1 + e^{-s}}$$
- **Função Tanh (tangente hiperbólica):**
  $$\tanh(s) = 2\sigma(2s) - 1$$
- **Função ReLU (Unidade Linear Retificada — mais utilizada na camada de convolução):**
  $$\text{ReLU}(s) = \max\{0, s\}$$
- **Função Softmax (utilizada na camada de saída da CNN):**
  $$p_i = \frac{e^{z_i}}{\sum_{j=1}^{n} e^{z_j}}$$
  Onde $p_i$ é a probabilidade de saída da classe $i$, $z_i$ é a pontuação do $i$-ésimo neurônio de saída e $n$ é a quantidade de neurônios de saída.

### Camada de aglomeração (*Pooling layer* — `POOL`)
Aplicada geralmente após uma camada de convolução, reduz a quantidade de neurônios para as camadas posteriores, diminuindo carga computacional, uso de memória, número de parâmetros e o risco de **overfitting** (sobreajuste). Um neurônio de *pooling* não possui pesos: apenas agrega entradas por meio de uma função de agregação:

- **Max pooling:** Obtém o maior valor de uma submatriz (preserva os recursos detectados).
- **Average pooling:** Obtém a média dos valores de uma submatriz (não preserva diretamente os picos dos recursos detectados).

Em uma matriz $4 \times 4$ (16 elementos), a aplicação de *pooling* com janela $2 \times 2$ gera uma matriz de saída $2 \times 2$ (4 elementos).

*(Nota: o diagrama "Camada de pooling" não foi renderizado no PDF original).*

### Camada totalmente conectada (*Dense*)
Aplicada normalmente ao final da CNN. Opera sobre uma entrada plana (uma matriz retangular transformada em vetor/matriz coluna — *Flatten*), conectando cada célula de entrada a todos os neurônios da camada seguinte. Também chamada de **camada densa**.

*(Nota: o diagrama "Camada totalmente conectada" não foi renderizado no PDF original).*

---

### Parâmetros e hiperparâmetros da rede CNN
- **Parâmetro:** Variável otimizada automaticamente durante o processo de treinamento (ex.: matrizes de filtros/*kernels* na camada de convolução e pesos sinápticos na camada totalmente conectada — Aszemi; Dominic, 2019).
- **Hiperparâmetro:** Variável que precisa ser definida com antecedência pelo projetista:
  - *Camada de convolução:* dimensões dos *kernels*, quantidade de filtros, *stride*, *padding* e funções de ativação.
  - *Camada de aglomeração:* método de agrupamento, tamanho do filtro, *stride* e *padding*.
  - *Camada totalmente conectada:* quantidade de pesos e função de ativação.
  - *Outros aspectos:* arquitetura do modelo, método de otimização, taxa de aprendizagem, função de perda, *batch size*, épocas, regularização, inicialização de pesos e divisão dos dados.

#### Hiperparâmetros que determinam a estrutura da rede
- **Dimensionamento e tipo de *kernel*:** Extraem características como bordas, detecção e nitidez.
- **Stride:** Distância (em pixels) que o *kernel* se move sobre a entrada. Quanto maior o *stride*, menor a sobreposição e menor o mapa de características resultante.
- **Preenchimento (*Padding*):**
  - *Valid Padding (sem preenchimento):* Não adiciona zeros; reduz as dimensões da saída.
  - *Same Padding (mesmo preenchimento):* Garante que a saída tenha o mesmo tamanho da entrada.
  - *Full Padding (preenchimento completo):* Aumenta o tamanho da saída adicionando zeros à borda.

**Fórmula das dimensões da saída (mapa de características):**

$$O = \frac{I - K + 2P}{S} + 1$$

Onde $I$ é a dimensão da entrada, $K$ é a dimensão do *kernel*, $P$ é o *padding* e $S$ é o *stride*.

> [!example] Exemplo de dimensionamento
> Dados $I_h = 4$, $I_v = 4$, $K_h = 2$, $K_v = 2$, $P_h = 1$, $P_v = 1$, $S_h = 2$, $S_v = 2$:
> $$O_h = \frac{4 - 2 + 2(1)}{2} + 1 = 3$$

- **Camadas e unidades ocultas:** Definidas por experimentação; excesso aumenta o custo computacional e escassez reduz a capacidade de classificação.
- **Funções de ativação:** ReLU (mais comum na convolução), sigmoide, tanh e Softmax (na saída).
- **Camada *Dropout*:** Técnica de regularização que "esquece" aleatoriamente alguns nós durante o treinamento, aumentando a generalização e combatendo o *overfitting* (especialmente em redes grandes).

#### Hiperparâmetros que determinam o treinamento da rede
- **Taxa de aprendizagem ($\eta$):** Valor real positivo que define a velocidade de atualização dos pesos. Taxa baixa converge suavemente mas é lenta; taxa alta acelera mas pode impedir a convergência.
  $$w_{ji}^{t} = w_{ji}^{t-1} + \Delta w_{ji}^{t-1}, \qquad \Delta w_{ji}^{t-1} = \eta \frac{\partial E}{\partial w_{ji}}$$
- **Momentum ($\gamma$):** Valor positivo (na prática entre $0,5$ e $0,9$) que utiliza informações de iterações anteriores para evitar grandes oscilações:
  $$\Delta w_{ji}^{t} = \eta \frac{\partial E}{\partial w_{ji}} + \gamma \Delta w_{ji}^{t-1}$$
- **Quantidade de épocas:** Número de vezes que todo o conjunto de treinamento passa pela rede. Poucas épocas podem causar **underfitting** (rede não aprende os padrões); muitas épocas podem causar **overfitting** (superespecialização nos dados de treino).
- **Tamanho do lote (*Batch size*):** Quantidade de amostras propagadas por iteração antes de atualizar os pesos (ex.: 1.000 amostras com *batch size* = 100 exigem 10 iterações por época).
- **Pesos iniciais:** Influenciam a convergência; geralmente inicializados via distribuição uniforme conforme a função de ativação.

---

### Treinamento da rede CNN
O treinamento busca encontrar os *kernels* das camadas de convolução e os pesos sinápticos das camadas densas que minimizam o erro entre as previsões e os dados rotulados, usando o algoritmo de **retropropagação de erro (*backpropagation*)**:
1. **Etapa de avanço (*forward*):** As ativações são propagadas da entrada para a saída.
2. **Etapa de retrocesso (*backward*):** O erro entre o valor obtido e o valor de referência (nominal/alvo) é propagado para trás para atualizar os pesos sinápticos.

#### Função de perda (função de custo)
Mede a compatibilidade entre as previsões e os valores reais (aplicada após a ativação de saída, como a Softmax):
- **Entropia cruzada (classificação multiclasse):**
  $$H(y, \hat{y}) = -\frac{1}{N} \sum_{i=1}^{N} y_i \cdot \log(\hat{y}_i)$$
- **Erro quadrático médio — MSE (*Mean Square Error*, regressão de valores contínuos):**
  $$\text{MSE}(y, \hat{y}) = \frac{1}{N} \sum_{i=1}^{N} (y_i - \hat{y}_i)^2$$

#### Algoritmos de otimização
- **Gradiente de descida:** Calcula o gradiente da função de custo sobre todo o conjunto para atualizar os pesos.
- **Gradiente de descida estocástico (SGD):** Usa apenas um subconjunto dos exemplos de treinamento por vez.
- **Gradiente acelerado de Nesterov:** Dá um "salto" na direção do gradiente acumulado anterior e aplica uma correção antes de atualizar os pesos.

### Aplicações das redes CNN em visão computacional
- **Classificação:** Atribui um objeto de entrada a uma categoria (rótulo).
- **Localização:** Destaca o objeto alvo dentro de uma moldura.
- **Detecção:** Localiza múltiplos objetos em uma imagem.
- **Segmentação:** Classifica e localiza o objeto de interesse dentro da imagem.

### Fundamentos das redes de convolução (Vídeo)
**Conteúdo Interativo**
🎬 [Assistir Vídeo: Redes Neurais Convolucionais](<file:///G:/Meu Drive/newton/Ciencia de Dados em Python/Tema 2 - Redes Neurais Convolucionais/REDES NEURAIS CONVOLUCIONAIS MOD1VID1.mp4>)

#### Atividade 4 (Módulo 1 — Verificando o aprendizado, Questão 1)
As redes neurais convolucionais são um exemplo da aplicação de redes neurais para aprendizado profundo. Elas são utilizadas, especialmente, para aplicações de visão computacional. Em relação ao princípio de funcionamento das redes convolucionais, selecione a opção correta.

- A) São baseadas no comportamento dos neurônios do córtex visual de se combinarem para visualizar uma imagem.
- B) São baseadas nos neurônios artificiais, consistindo no uso de mais camadas ocultas.
- C) As redes convolucionais foram desenvolvidas no ano de 1958 por pesquisadores que realizavam trabalhos sobre a arquitetura do córtex visual.
- D) São abstrações da arquitetura do córtex visual dos animais.
- E) São representações do comportamento probabilístico das redes neurais artificiais que, quando aplicadas para reconhecimento de imagens, são chamadas de redes convolucionais.

> [!success]- Gabarito
> **Alternativa A está correta.**
>
> Os neurônios do córtex visual têm a capacidade de reconhecer imagens através da combinação entre eles. Os pesquisadores David H. Hubel e Torsten Wiesel observaram em alguns animais que os neurônios responsáveis pelo campo de visão reagiam de forma especializada para determinadas características das imagens.

#### Atividade 5 (Módulo 1 — Verificando o aprendizado, Questão 2)
As redes neurais convolucionais são muito conhecidas. Isso se justifica devido ao seu sucesso para resolver muitas situações práticas, como o reconhecimento de imagens. Por outro lado, implementar uma rede neural convolucional implica ajuste de diversos hiperparâmetros. Em relação aos hiperparâmetros das redes convolucionais, selecione a opção correta.

- A) O batch size é usado para limitar a quantidade de iterações que o algoritmo de treinamento vai utilizar para treinar a rede.
- B) A camada dropout é usada para prevenir que a rede fique superespecializada nos dados de treinamento.
- C) Os hiperparâmetros são limitados à camada completamente conectada, uma vez que é nela que ficam os pesos sinápticos.
- D) Os filtros de convolução são utilizados para evitar a sobreposição de informações dos dados de entrada.
- E) O hiperparâmetro de tipo de preenchimento é utilizado para preservar as características dos dados de entrada.

> [!success]- Gabarito
> **Alternativa B está correta.**
>
> Existem duas categorias para os hiperparâmetros: os estruturais e os de treinamento. Os estruturais dão forma à arquitetura da rede, enquanto os hiperparâmetros de treinamento são relacionados às características dos algoritmos de aprendizado. A camada dropout faz parte da categoria dos hiperparâmetros estruturais. Ela é aplicada como uma tentativa de prevenir o overfitting da rede.

---

## 3. Módulo 2 — Arquiteturas de redes convolucionais

![Módulo 2 - Arquiteturas de redes convolucionais](imagens/03_modulo2_arquiteturas_cnn.jpg)
*Módulo 2 — Arquiteturas de redes convolucionais*

Ao final do módulo, você será capaz de distinguir as principais variações de arquiteturas de redes convolucionais e suas aplicações.

### Ligando os pontos (Case: Estrutura Neural S.A.)
A **Estrutura Neural S.A.** (empresa fictícia) atua na elaboração e teste de eficiência de arquiteturas de redes neurais. Seu fundador, um professor universitário que orientava projetos finais de curso em visão computacional com redes CNN, percebeu que os resultados das redes eram altamente sensíveis à arquitetura e aos parâmetros iniciais — e que empresas também enfrentavam o mesmo desafio ao usar bibliotecas apenas como "caixas pretas". A partir dessa percepção, criou um processo estruturado para arquitetar, parametrizar e testar redes CNNs para clientes corporativos.

#### Atividade 1 (Módulo 2 — Ligando os pontos)
Como visto, a arquitetura de uma rede CNN faz toda a diferença sobre o desempenho dela. Pensando na importância da arquitetura para essas redes e considerando o texto, qual a oportunidade de negócio que você vislumbra para a Estrutura Neural S.A. em relação às redes CNNs?

- A) Realizar aplicações de visão computacional.
- B) Desenvolver arquiteturas e parametrizações eficientes.
- C) Agregar valor para o negócio dos clientes através de técnicas de inteligência artificial.
- D) Encontrar novas oportunidades de negócio.
- E) Desenvolver projetos de pesquisa em parceria com instituições de ensino.

> [!success]- Gabarito
> **Alternativa B está correta.**
>
> A oportunidade que a Estrutura Neural S.A. encontrou foi a de melhorar a qualidade das redes CNNs e aperfeiçoar os testes para construir parametrizações eficientes. Isso é fundamental, pois essas redes são muito sensíveis à forma como são estruturadas e aos valores iniciais de seus parâmetros.

#### Atividade 2 (Módulo 2 — Ligando os pontos)
Como visto, o processo de criação da Estrutura Neural S.A. não foi trivial, e sim foi consistente. Na sua opinião como membro da equipe da referida empresa, qual foi a grande ideia que o fundador teve?

- A) As redes CNNs são excelentes para aplicações de visão computacional.
- B) As redes CNNs são úteis para questões de segurança.
- C) Uma das aplicações das redes CNN é para identificação de objetos.
- D) Muitas empresas ainda vão investir no uso de redes CNNs, portanto é muito importante ser pioneiro.
- E) Que outros tinham as mesmas dificuldades para construir redes CNN.

> [!success]- Gabarito
> **Alternativa E está correta.**
>
> O fundador da empresa era um professor que trabalhava com as redes CNN com objetivos acadêmicos, mas, ainda assim, percebeu que as dificuldades pelas quais passava não eram triviais e que era muito provável que outros também as tivessem.

#### Atividade 3 (Módulo 2 — Ligando os pontos)
Considere o seguinte cenário: você foi um dos orientandos do fundador da Estrutura Neural S.A. e, ao desenvolver o seu projeto, percebeu a oportunidade de acrescentar uma solução que pode ser útil para a empresa do professor. Nesse cenário, o que você faria para mostrar o potencial do seu projeto?

> [!success]- Gabarito
> **Chave de resposta:**
>
> Um bom projeto passa por diversas etapas, sendo a primeira delas uma boa documentação. A ideia do que o projeto faz e como pode ser útil precisa estar bem documentada, para que a pessoa que vai avaliá-lo possa entender bem. No caso de uma rede CNN, é fundamental, além da documentação, apresentar exemplos práticos que demonstrem a eficiência do projeto.

---

### Arquiteturas de redes neurais de convolução e base MNIST
A arquitetura básica de uma CNN combina camadas de convolução (geralmente seguidas de **ReLU**), camadas de **pooling** (*max* ou *average*) e, ao final, camadas **totalmente conectadas** (com ReLU nas ocultas e **Softmax** na saída). À medida que a imagem avança pela rede, suas dimensões espaciais diminuem.

Um fator decisivo na evolução das CNNs foram bases padronizadas como a **MNIST** (*Modified National Institute of Standards and Technology*): 70.000 imagens em tons de cinza ($28 \times 28$ pixels) de dígitos manuscritos de 0 a 9 (tipicamente divididas em 50.000 treino, 10.000 validação e 10.000 teste).

*(Nota: os diagramas "Esquema conceitual de uma CNN" e "Exemplo de banco de dados MNIST" não foram renderizados no PDF original).*

---

### Variações da arquitetura das redes CNN
Impulsionadas por competições como o **ILSVRC** (*ImageNet Large Scale Visual Recognition Challenge*), diversas arquiteturas marcaram a evolução das CNNs:

#### LeNet-5 (Yann LeCun, 1998)
Desenvolvida para reconhecer dígitos manuscritos em cheques digitalizados, recebendo entradas em escala de cinza de $32 \times 32$ pixels (as imagens $28 \times 28$ do MNIST recebem *zero padding* até $32 \times 32$ e normalização dividindo por 255). Não usa *padding* nas camadas seguintes, reduzindo o tamanho do mapa ao longo da rede. Usa **ReLU** nas camadas 2 a 8 e **Softmax** na saída.

| Número da camada | Tipo / Função | Dimensões da entrada/saída | Dimensões do *kernel* |
| :---: | :--- | :---: | :---: |
| 1 | Entrada (com *zero padding*) | $32 \times 32$ | — |
| 2 | Convolução (6 *kernels*) | $28 \times 28$ | $5 \times 5$ |
| 3 | Pooling (*Average pooling*) | $14 \times 14$ | $2 \times 2$ |
| 4 | Convolução (16 *kernels*) | $10 \times 10$ | $5 \times 5$ |
| 5 | Pooling (*Average pooling*, 16 mapas) | $5 \times 5$ | $2 \times 2$ |
| 6 | Convolução (120 *kernels*) | $1 \times 1$ | $5 \times 5$ |
| 7 | Totalmente conectada | 84 | — |
| 8 | Saída totalmente conectada (Softmax) | 10 | — |

*Tabela: Arquitetura da LeNet-5 (Adaptada de LeCun et al., 1998).*

#### AlexNet (Krizhevsky, Sutskever e Hinton, 2012)
Vencedora do ILSVRC 2012 (taxa de erro de 17% vs. 26% do 2º lugar). Mais profunda que a LeNet-5, empilha camadas convolucionais diretamente umas sobre as outras, usando *max pooling*, *dropout*, aumento de dados, ativação ReLU e otimizador **SGD com momentum**. (Em 2013, a **ZF Net**, de Zeiler e Fergus, venceu o ILSVRC ajustando hiperparâmetros da AlexNet).

| Número da camada | Dimensões do *kernel* | *Stride* |
| :---: | :---: | :---: |
| 1 | — | — |
| 2 | $11 \times 11$ | 4 |
| 3 | $3 \times 3$ | 2 |
| 4 | $5 \times 5$ | 1 |
| 5 | $3 \times 3$ | 2 |
| 6 | $3 \times 3$ | 1 |
| 7 | $3 \times 3$ | 1 |
| 8 | $3 \times 3$ | 1 |
| 9 | — | — |
| 10 | — | — |
| 11 | — | — |

*Tabela: Arquitetura da AlexNet (Adaptada de Krizhevsky et al., 2012).*

#### GoogLeNet / Inception V1 (Christian Szegedy, 2014)
Vencedora do ILSVRC 2014 (taxa de erro abaixo de 6,67%). Muito mais profunda, utiliza **módulos de iniciação (*inception modules*)** que combinam *kernels* de diferentes dimensões ($1 \times 1$, $3 \times 3$ e $5 \times 5$) com *same padding*, *stride* = 1 e ativação ReLU para capturar padrões em múltiplas escalas.

#### VGGNet (Simonyan e Zisserman, 2014)
2º lugar no ILSVRC 2014 (92,7% de precisão no ImageNet). Arquitetura simples e uniforme: sequências de 2 ou 3 camadas convolucionais seguidas de *pooling*, totalizando 16 camadas convolucionais + 2 camadas densas ocultas + camada de saída, usando apenas filtros $3 \times 3$.

#### ResNet — Rede Residual (Microsoft, 2015)
Vencedora do ILSVRC 2015 (taxa de erro abaixo de 3,6%) com **152 camadas**. Introduziu **conexões de salto (atalho)** nos blocos residuais, somando a entrada de uma camada à saída de uma camada mais acima na pilha para evitar que camadas profundas degradem o desempenho.

#### Xception (François Chollet)
Evolução da GoogLeNet baseada em **convolução separável em profundidade**. Possui 36 camadas convolucionais organizadas em 14 módulos com conexões residuais lineares ao redor (exceto o primeiro e o último módulo).

#### SENet — Squeeze-and-Excitation Network (2017)
Vencedora do ILSVRC 2017 (taxa de erro de 2,25%). Estende arquiteturas como a ResNet adicionando **blocos SE** (*Squeeze* e *Excitation*) que ponderam de forma adaptativa cada canal/mapa de características.

### Modelos pré-treinados para transferência de aprendizado
Na prática, é possível reutilizar redes já pré-treinadas nessas arquiteturas (**transferência de aprendizado**), acelerando significativamente projetos em ciclos ágeis de desenvolvimento como o **RAD** (*Rapid Application Development*).

### As principais arquiteturas de redes de convolução (Vídeo)
**Conteúdo Interativo**
🎬 [Assistir Vídeo: Redes Neurais Convolucionais](<file:///G:/Meu Drive/newton/Ciencia de Dados em Python/Tema 2 - Redes Neurais Convolucionais/REDES NEURAIS CONVOLUCIONAIS MOD2VID1.mp4>)

#### Atividade 4 (Módulo 2 — Verificando o aprendizado, Questão 1)
As redes neurais convolucionais (CNN) são compostas por diversas camadas. Essas camadas têm finalidades distintas e o modo como podem ser estruturadas caracteriza a arquitetura de uma rede CNN. Em relação às arquiteturas das redes CNN, selecione a opção correta.

- A) As camadas têm objetivos distintos, mas podem ser combinadas e mudar sua funcionalidade básica.
- B) As camadas podem ser organizadas de diferentes formas, inclusive camadas do mesmo tipo podem aparecer mais de uma vez.
- C) A arquitetura das redes convolucionais é dinâmica, o que significa que as camadas podem mudar as ligações entre si durante a execução.
- D) O treinamento das redes neurais CNN pode reduzir o tamanho dos dados de uma entrada, por isso é necessário aplicar a camada de preenchimento.
- E) A quantidade de camadas de uma arquitetura de rede CNN é limitada a oito níveis, pois, do contrário, seria necessário muito tempo para serem treinadas.

> [!success]- Gabarito
> **Alternativa B está correta.**
>
> A arquitetura das redes CNN possui camadas de convolução, de pooling e totalmente conectadas, além das camadas de entrada e de saída. Essas camadas têm objetivos distintos e bem determinados e podem aparecer diversas vezes ao longo do modelo.

#### Atividade 5 (Módulo 2 — Verificando o aprendizado, Questão 2)
Cada vez mais a demanda por aplicações de visão computacional aumenta, como nas áreas de segurança, saúde e entretenimento. As redes neurais de convolução (CNN) são aplicadas com sucesso, especialmente para visão computacional, e possuem diversas arquiteturas que estão em constante evolução. Em relação às arquiteturas das redes CNN, selecione a opção correta.

- A) As arquiteturas das redes de convolução dependem de informações dos dados de entrada, nesse sentido, as competições contribuem para a padronização desses dados.
- B) As arquiteturas das redes neurais de convolução têm evoluído para modelos de camadas lineares, uma vez que são mais semelhantes com o córtex visual.
- C) As redes de convolução podem ter diferentes arquiteturas, mas todas precisam utilizar a função de ativação ReLU na camada de convolução.
- D) As competições de visão computacional são um dos fatores que auxiliam na padronização de bases de dados que são usadas para testar as arquiteturas das redes CNN.
- E) Um dos importantes fatores que influenciaram o avanço das arquiteturas das redes CNN foi a limitação de camadas ocultas.

> [!success]- Gabarito
> **Alternativa D está correta.**
>
> As redes de convolução são bastante conhecidas como modelos de aprendizado profundo devido ao seu sucesso para aplicações de visão computacional. Os desafios organizados sobre essa área ajudam a divulgar novas arquiteturas e a atrair profissionais que, ao longo dos anos, têm conseguido melhorar a taxa de acerto dos modelos.

---

## 4. Módulo 3 — Classificação de imagens com rede convolucional

![Módulo 3 - Classificação de imagens com rede convolucional](imagens/04_modulo3_classificacao_imagens_cnn.jpg)
*Módulo 3 — Classificação de imagens com rede convolucional*

Ao final deste módulo, você será capaz de empregar rede convolucional para classificação de imagens.

### Ligando os pontos (Case: Enxergue Mais S.A. no varejo)
A Enxergue Mais S.A. expandiu suas soluções de visão computacional baseadas em CNNs para clientes do varejo físico (vestuário, acessórios e utensílios). Quando os clientes entram nas lojas, o sistema identifica e classifica as peças vestidas por eles e seus acompanhantes, traça um perfil e sugere ofertas personalizadas. A escolha pelas CNNs baseou-se no excelente desempenho em visão computacional, flexibilidade estrutural para respostas rápidas e potencial de expansão.

#### Atividade 1 (Módulo 3 — Ligando os pontos)
Como visto, a Enxergue Mais S.A. utiliza as redes CNNs para construir suas soluções. Imagine que você é um integrante da equipe de engenharia de software dessa empresa. Como justificaria o motivo dessa escolha?

- A) As redes CNNs são o único tipo de modelo computacional que pode ser aplicado para problemas de visão computacional.
- B) Para se posicionar no mercado como uma empresa inovadora.
- C) Por ser o modelo computacional que as pessoas da empresa dominam.
- D) Devido à grande popularização dos métodos de aprendizado de máquina.
- E) As redes CNNs são adequadas para visão computacional e oferecem flexibilidade.

> [!success]- Gabarito
> **Alternativa E está correta.**
>
> A escolha da Enxergue Mais S.A. pelas redes CNNs deve-se ao fato de que elas funcionam bem para aplicações de visão computacional e são suficientemente adaptáveis para situações práticas que fazem parte do negócio da empresa.

#### Atividade 2 (Módulo 3 — Ligando os pontos)
Como visto, o tipo de serviço oferecido pela Enxergue Mais S.A. é muito interessante, mas bastante complexo de ser realizado. Como você justificaria o emprego das redes CNNs na identificação das roupas que as pessoas estão usando?

- A) As redes CNNs utilizam um grande banco de dados de imagens das roupas que os clientes possam vir a utilizar.
- B) As redes CNNs precisam ser treinadas para reconhecer características que auxiliem na identificação das roupas.
- C) Através de técnicas de processamento de imagens que permitem destacar características específicas das roupas dos clientes.
- D) As redes CNNs utilizam elementos de uma base histórica de imagens dos clientes para traçar perfis.
- E) As redes CNNs são utilizadas em conjunto com especialistas que identificam as roupas dos clientes e auxiliam na classificação do perfil deles.

> [!success]- Gabarito
> **Alternativa B está correta.**
>
> Semelhante ao que ocorre com as demais redes neurais, as redes CNNs devem ser treinadas com vários tipos de imagens a respeito das possíveis roupas que os clientes podem utilizar. De fato, essa etapa de treinamento foi um grande desafio enfrentado pela Enxergue Mais S.A.

#### Atividade 3 (Módulo 3 — Ligando os pontos)
Considere o seguinte cenário: você foi contratado pela Enxergue Mais S.A. para encontrar novas aplicações das redes CNNs e, assim, auxiliar a empresa a expandir os negócios dela. Com base em sua experiência, como você cumpriria essa missão?

> [!success]- Gabarito
> **Chave de resposta:**
>
> A Enxergue Mais S.A. possui excelência na identificação de peças de vestuário. Mais do que isso, ela identifica as peças enquanto os clientes as vestem, o que torna a situação muito mais complexa. Portanto, a proposta de expansão dos negócios tem de estar relacionada às competências que a empresa já possui e manter o mesmo padrão de qualidade. Um exemplo de área de atuação é na de segurança patrimonial, que poderia ajudar a identificar objetos usados por pessoas mal-intencionadas para cometer crimes.

---

### Redes CNN na prática — Implementação da arquitetura LeNet-5 (Python + TensorFlow no Google Colab)

> [!warning] Aviso sobre os blocos de código no PDF original
> No PDF enviado (gerado por impressão de página web), as caixas de código Python e as capturas de saída das páginas 47 a 59 vieram em branco no arquivo original. Abaixo estão transcritas todas as etapas, explicações, cálculos de dimensões e resultados descritos no texto do PDF.

O projeto no Google Colab está dividido em 12 etapas:
1. **Carregamento dos dados:** Importação da base MNIST via TensorFlow (`x_treino`, `y_treino`, `x_teste`, `y_teste`).
2. **Visualização dos dados:** Uso de `matplotlib.pyplot` em um laço para exibir os 5 primeiros registros de treinamento com seus rótulos.
3. **Separação dos conjuntos de dados:** Uso de `numpy` para dividir os 70.000 registros em:
   - Formato da imagem: `(28, 28, 1)`
   - Conjunto de treinamento: `55.000` registros
   - Conjunto de validação: `5.000` registros
   - Conjunto de testes: `10.000` registros
4. **Preenchimento (*padding*) dos dados de entrada:** Uso de `numpy.pad` para preencher com zeros de $28 \times 28$ para $32 \times 32$:
   - Treinamento: `(55000, 32, 32, 1)`
   - Validação: `(5000, 32, 32, 1)`
   - Testes: `(10000, 32, 32, 1)`
5. **Normalização dos dados:** Função `lambda` dividindo os valores de escala de cinza (`0` a `255`) por `255` para o intervalo `[0, 1]`.
6. **Arquitetura LeNet-5:** Implementação da função `arquitetura_LeNet_5` com `Sequential` (`tensorflow.keras`) usando `Conv2D`, `AveragePooling2D`, `Flatten` e `Dense` (8 camadas: 1 entrada, 3 convolução, 2 *pooling* e 2 totalmente conectadas).

   **Cálculo das dimensões de saída pela fórmula $O = \frac{I - K + 2P}{S} + 1$:**
   - **Camada 1 (Conv2D):** Entrada $32 \times 32$, *kernel* $5 \times 5$, *valid padding* ($P=0$), *stride* $S=1$:
     $$O_1 = \frac{32 - 5 + 2(0)}{1} + 1 = 28$$
   - **Camada 2 (AveragePooling2D):** Entrada $28 \times 28$, *kernel* $2 \times 2$, *valid padding* ($P=0$), *stride* $S=2$:
     $$O_2 = \frac{28 - 2 + 2(0)}{2} + 1 = 14$$
   - **Camada 3 (Conv2D):** Entrada $14 \times 14$, *kernel* $5 \times 5$, *valid padding* ($P=0$), *stride* $S=1$:
     $$O_3 = \frac{14 - 5 + 2(0)}{1} + 1 = 10$$
   - **Camada 4 (AveragePooling2D):** Entrada $10 \times 10$, *kernel* $2 \times 2$, *valid padding* ($P=0$), *stride* $S=2$:
     $$O_4 = \frac{10 - 2 + 2(0)}{2} + 1 = 5$$
   - Em seguida, os $400$ nós ($5 \times 5 \times 16$) passam para 120 filtros, depois 84 neurônios densos e, por fim, 10 neurônios na camada de saída (dígitos `0` a `9`).
7. **Visualização da arquitetura do modelo:** Chamada de `arquitetura_LeNet_5('relu')` e exibição do resumo (`summary()`).
8. **Treinamento do modelo:** Compilação (`compile` com função de perda, otimizador e métrica de acurácia), treinamento (`fit`) armazenando `historico_treinamento` e salvamento do modelo.
9. **Avaliação do modelo:** Uso de `evaluate` sobre o conjunto de testes, obtendo **erro (loss) de `0.0845`** e **acurácia de `0.9742`** (97,42%).
10. **Predição de dados:** Predição de uma imagem de teste gerando um vetor de probabilidades cujo maior valor é na posição 4 (`9.9373490e-01`, correspondente ao dígito `3`, já que a posição 1 corresponde ao `0`).
11. **Recuperação do modelo:** Carregamento do modelo previamente salvo em disco.
12. **Impressão do treinamento:** Plotagem das curvas de `loss` (erro de treinamento) e `val_loss` (erro de validação cruzada) a partir de `historico_treinamento`.

### Redes de convolução na prática (Vídeo)
**Conteúdo Interativo**


🎬 [Assistir Vídeo: Redes Neurais Convolucionais](<file:///G:/Meu Drive/newton/Ciencia de Dados em Python/Tema 2 - Redes Neurais Convolucionais/REDES NEURAIS CONVOLUCIONAIS MOD3VID1.mp4>)

#### Atividade 4 (Módulo 3 — Verificando o aprendizado, Questão 1)
Existem muitos pontos que devem ser considerados no desenvolvimento de um projeto que utiliza redes de convolução (CNN). Um dos fatores que facilita esse processo é o uso de frameworks, como o Tensorflow. Em relação ao desenvolvimento de um projeto de redes CNN, selecione a opção correta:

- A) O principal aspecto que deve ser considerado em um projeto de redes CNN é a organização das camadas.
- B) Frameworks como o Tensorflow evitam que o desenvolvedor tenha que se preocupar com a organização dos dados.
- C) É fundamental fazer a separação dos dados para avaliar a qualidade do modelo.
- D) Existe uma proporção ideal para a separação dos dados de treinamento e testes.
- E) As redes CNN possuem estruturas rígidas quanto à sua arquitetura, o que reduz as possibilidades de erro ao longo do desenvolvimento.

> [!success]- Gabarito
> **Alternativa C está correta.**
>
> As redes de convolução, como as demais redes neurais, são modelos probabilísticos. Portanto, para que possam extrair as características dos dados de treinamento e fazer generalizações, é preciso separar os dados para treinamento, validação e teste.

#### Atividade 5 (Módulo 3 — Verificando o aprendizado, Questão 2)
As funções de ativação são um dos aspectos de um projeto que utiliza redes de convolução (CNN). O framework Tensorflow já disponibiliza essas funções, o que facilita bastante o trabalho de desenvolvimento. Em relação às funções de ativação de redes CNN, selecione a opção correta.

- A) As funções de ativação devem ser escolhidas levando em consideração as camadas completamente conectadas do modelo.
- B) A escolha da função de ativação está relacionada aos hiperparâmetros do modelo, como stride e padding.
- C) As camadas das redes CNN estão habilitadas para trabalhar apenas com determinadas funções de ativação.
- D) As funções de ativação não influenciam o tempo de treinamento de um modelo.
- E) As camadas ao longo do modelo podem combinar funções ReLU e tanh.

> [!success]- Gabarito
> **Alternativa E está correta.**
>
> As redes de convolução podem utilizar funções ReLU e tanh ao longo do modelo, porém, na camada de saída, precisamos utilizar a função de ativação Softmax. O que vai definir qual é a melhor função que deve ser aplicada é o contexto em que aplicamos o modelo.

---

## 5. Conclusão

### Considerações finais
Ao longo do texto, abordamos conceitos sobre as redes neurais de convolução e vimos aspectos sobre suas camadas de convolução, preenchimento (*padding*), aglomeração (*pooling*) e totalmente conectadas. Em especial, estudamos como as operações de convolução, os filtros e outros hiperparâmetros são importantes para o funcionamento dos modelos.

Focamos ainda as arquiteturas das redes CNN, que evoluíram para modelos mais elaborados com taxas de erro muito baixas, tornando evidente seu potencial para visão computacional. Por fim, abordamos a implementação prática da arquitetura LeNet-5 em Python com TensorFlow.

### Podcast
Ouça o resumo sobre redes de convolução na versão online deste conteúdo.


![[Pasted image 20261203102722.png|300]]


 [Ouvir: Redes Neurais Convolucionai](<file:///G:/Meu Drive/newton/Ciencia de Dados em Python/Tema 2 - Redes Neurais Convolucionais/podcast.mp3>)
### Explore +
- Acesse o site oficial de **Yann LeCun** (criador da arquitetura LeNet-5) para conhecer exemplos de visão computacional e outros materiais sobre redes de convolução.
- Acesse o site oficial do **TensorFlow** para explorar exemplos e documentação aprofundada do framework.

### Referências Bibliográficas
- ASZEMI, N. M.; DOMINIC, P. D. D. Hyperparameter optimization in convolutional neural network using genetic algorithms. *Int. J. Adv. Comput. Sci. Appl.*, vol. 10, n. 6, p. 269-278, 2019.
- CAMACHO, C. *Convolutional neural networks*. Publicado em: 3 de jun. 2018. Consultado na internet em: 13 ago. 2021.
- FUKUSHIMA, K. Neocognitron: a self-organizing neural network model for a mechanism of pattern recognition unaffected by shift in position. *Biol. Cybernetics*, 36, p. 193-202, 1980.
- HUBEL, D.; WIESEL, T. Receptive fields and functional architecture of monkey striate cortex. *J. Physiol.*, 195, p. 215-243, 1968.
- IMAGENET. *Large Scale Visual Recognition Challenge (ILSVRC)*. Consultado na internet em: 13 ago. 2021.
- KRIZHEVSKY, A.; SUTSKEVER, I.; HINTON, G. E. ImageNet classification with deep convolutional neural networks. *Adv Neural Inf Process Syst*, 2012.
- LECUN, Y.; BOTTOU, L.; BENGIO, Y.; HAFFNER, P. Gradient-based learning applied to document recognition. *Proceedings of the IEEE*, 86, p. 2278-2324, 1998.
- SIMONYAN, K.; ZISSERMAN, A. Very deep convolutional networks for large-scale image recognition. In: *ICLR*, 2015.
- SZEGEDY, C.; LIU, W.; JIA, Y. et al. Going deeper with convolutions. *Proceedings of the IEEE Conference on Computer Vision and Pattern Recognition (CVPR)*, p. 1-9, 2015.
- TARG, S.; ALMEIDA, D.; LYMAN, K. *ResNet in ResNet: generalizing residual architectures*. Cornell University, 2016.

**Conteúdo Interativo**

🎬 [Assistir Vídeo: Redes Neurais Convolucionais](<file:///G:/Meu Drive/newton/Ciencia de Dados em Python/Tema 2 - Redes Neurais Convolucionais/Tema 2 - Redes Neurais Convolucionais.mp4>)


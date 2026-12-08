---
titulo: "IA aplicada ao reconhecimento de voz"
autor: "Prof. Sérgio Assunção Monteiro"
tags:
  - inteligencia-artificial
  - reconhecimento-de-voz
  - processamento-de-sinais
  - pln
  - quantizacao
  - python
---

# IA aplicada ao reconhecimento de voz

**Autor:** Prof. Sérgio Assunção Monteiro

**Resumo:** A inteligência artificial (IA) está revolucionando a forma como interagimos com o mundo. O reconhecimento de voz vem crescendo como uma das áreas mais promissoras nessa transformação. Imagine um futuro em que você pode controlar dispositivos, realizar pesquisas na internet, ditar documentos e até mesmo ter conversas com máquinas usando apenas a sua voz. Essa realidade está cada vez mais próxima do nosso cotidiano e, por isso, atrai investimentos profissionais.

---

## 1. Itens Iniciais

### Preparação
Para rodar os exemplos, você deve ter uma conta do Google para utilizar o Google Colab (e/ou a IDE PyCharm Community para os exemplos práticos com microfone local).

### Objetivos
- Descrever os sistemas tecnológicos para o reconhecimento de voz.
- Categorizar os elementos arquitetônicos para o reconhecimento de voz.
- Identificar os elementos essenciais da quantização de sinais.
- Implementar práticas de reconhecimento de voz com Python.

### Introdução
Há poucos anos, filmes de ficção científica apresentavam cenas de conversas com aparelhos domésticos, carros e robôs. Atualmente, esse cenário está se tornando cada vez mais normal. Podemos encontrar produtos capazes de reconhecer comandos de voz e nos ajudar na resolução de tarefas do dia a dia.

Ainda há muito espaço para esses sistemas crescerem e proporcionarem melhorias no cotidiano. Pessoas com restrições físicas poderão usufruir de uma vida com melhor qualidade e respeito; segurança e saúde públicas também poderão ter os serviços realizados com mais eficiência; e, no entretenimento, as possibilidades com jogos e filmes são gigantescas.

Algumas dessas aplicações já fazem parte da realidade e foram possíveis em função de muito estudo e da percepção da necessidade de resolver problemas reais. Nesse contexto futurístico, porém real, os algoritmos de reconhecimento de voz têm avançado de forma significativa, em especial com o uso dos métodos de aprendizado de máquina e da popularização de tecnologias que permitem que mais pessoas possam estudar e desenvolver soluções.

Você vai estudar os principais conceitos que envolvem essa área e, ao final, vamos desenvolver uma aplicação prática. Para começar, assista ao vídeo!

**Conteúdo Interativo**
🎬 [Assistir Vídeo: IA Aplicada ao Reconhecimento de Voz](<file:///G:/Meu Drive/newton/Ciencia de Dados em Python/Tema 5 - Ia Aplicada ao Reconhecimento de Voz/MOD0_VIDINT_IA APLICADA AO RECONHECIMENTO DE VOZ.mp4>)

---

## 2. Sistema de Reconhecimento de Voz

### Reconhecimento de voz: como funciona e suas aplicações

#### Dispositivos integrados com reconhecimento de voz
Atualmente, temos acesso a diversos dispositivos integrados com o reconhecimento de voz, como os celulares e os computadores. Esses equipamentos possuem microfones sensíveis à captação da voz. Com a utilização de programas específicos, transformam o som em comandos. Alguns desses equipamentos podem ser usados em diversas atividades rotineiras, como é o caso da Alexa, da Amazon (Chung; Park; Lee, 2017).

![Mulher interagindo com equipamento com reconhecimento de voz](imagens/01_mulher_dispositivo_reconhecimento_voz.jpg)
*Mulher interagindo com equipamento com reconhecimento de voz*

#### Eficiência na captura de dados
O reconhecimento de voz é um recurso potente para capturar dados, de modo que possam ser inseridos na gestão do ciclo de vida tradicional da informação de forma bastante hábil. No dia a dia, muitas informações são perdidas pela dificuldade de serem inseridas em um sistema.

> [!example] Exemplo
> Vamos imaginar uma inspeção de equipamentos. Inspetores verificam diversos detalhes, mas, para colocar essas informações no sistema, precisam escrever em formulários ou digitá-las, o que acaba sendo um inconveniente e, principalmente, uma perda de oportunidade. Se usassem um sistema de reconhecimento de voz, poderiam falar no dispositivo com microfone embutido enquanto suas palavras seriam transformadas em texto digital.

#### Benefícios para pessoas com restrições de mobilidade
Os sistemas de reconhecimento de voz podem ser úteis em inúmeras situações. Para pessoas com restrições de movimentos, no entanto, ganham um significado muito maior, pois aumentam a independência e a inclusão digital. Entre as aplicações desses sistemas, podemos citar:
- Produzir textos: gerar, formatar e arquivar.
- Imprimir documentos.
- Escrever e enviar e-mails.
- Fazer buscas e navegação na web.
- Auxiliar em atividades domésticas: ligar e desligar dispositivos, fornecer e registrar informações relevantes.

#### Atividade 1 (Módulo 1)
Uma empresa de inspeção de equipamentos enfrenta dificuldades ao inserir dados em seus sistemas de gestão de informações, pois é necessário que um profissional transcreva informações anotadas em formulários. Esse processo, além de ser custoso, também pode gerar erros, pois é necessário que o profissional interprete o texto registrado no formulário. Considerando essa situação, como o reconhecimento de voz poderia ajudar a tratar essa situação da empresa?

- A) O reconhecimento de voz não tem utilidade prática em ambientes de inspeção de equipamentos.
- B) O reconhecimento de voz consegue capturar a informação diretamente de quem a produz e, assim, inserir dados de forma mais fidedigna nos sistemas de gestão de informações.
- C) A inserção manual de dados nos sistemas de gestão de informações é mais eficiente do que o reconhecimento de voz.
- D) O reconhecimento de voz só é útil para situações específicas e não pode ser aplicado amplamente.
- E) O reconhecimento de voz não é uma tecnologia confiável o suficiente para ser utilizada em ambientes de trabalho.

> [!success]- Gabarito
> **Alternativa B está correta.**
>
> O reconhecimento de voz pode aumentar a eficiência operacional da empresa ao simplificar a captura e a entrada de dados nos sistemas de gestão de informações. As outras opções não representam corretamente a utilidade do reconhecimento de voz.

---

### Elementos fundamentais dos sistemas de reconhecimento de voz

#### Atividade 2 (Módulo 1)
Uma empresa está desenvolvendo um sistema de reconhecimento de voz para seu novo produto. Ela precisa decidir que tipo de sistema de reconhecimento de fala será mais adequado às suas necessidades. Considerando as diferentes categorias de sistemas de reconhecimento de fala, qual delas seria a mais apropriada para o produto da empresa?

- A) Palavras isoladas
- B) Palavras conectadas
- C) Fala contínua
- D) Fala espontânea
- E) Verificação e identificação de voz

> [!success]- Gabarito
> **Alternativa C está correta.**
>
> Para um produto que requer reconhecimento de fala em uma sequência contínua, como um assistente virtual ou um sistema de ditado, a categoria de fala contínua seria a mais adequada. Isso permitiria ao sistema interpretar a fala natural dos usuários sem interrupções entre as expressões. As outras opções não atendem às necessidades de interpretação contínua da fala.

---

### Algoritmos de reconhecimento de fala
Existem muitos algoritmos desenvolvidos especificamente para fazer o reconhecimento de fala. Eles se diferenciam pela forma como extraem características da fala para que possam generalizar o reconhecimento e, assim, transformarem sinais sonoros em texto.

Alguns dos principais algoritmos para reconhecimento de fala são: **processamento de linguagem natural**, **modelos ocultos de Markov**, **N-gramas** e **diarização do locutor**.

Neste vídeo, vamos entender como os algoritmos de reconhecimento de fala funcionam, desde a captação dos sinais sonoros até a interpretação e o processamento das palavras faladas.

**Conteúdo Interativo**
🎬 [Assistir Vídeo: IA Aplicada ao Reconhecimento de Voz](<file:///G:/Meu Drive/newton/Ciencia de Dados em Python/Tema 5 - Ia Aplicada ao Reconhecimento de Voz/MOD0_VIDINT_IA APLICADA AO RECONHECIMENTO DE VOZ.mp4>)

#### Conceitos básicos sobre processamento de linguagem natural
O processamento de linguagem natural (PLN) é o conjunto de técnicas que permite a um programa de computador compreender a linguagem humana falada ou escrita. Assim como usamos os ouvidos, os sistemas computacionais usam os dados de microfones para coletar áudio. No PLN, temos duas fases principais: **pré-processamento de dados** e **desenvolvimento de algoritmo**.

#### Pré-processamento de dados
Nessa etapa é feita a remoção de dados que podem atrapalhar o trabalho do algoritmo de processamento (limpeza ou higienização dos dados), estruturando o texto com as seguintes técnicas (exemplo base: *"A inteligência artificial pode ser utilizada para reconhecer emoções"*):

- **Tokenização:** Divisão do texto em unidades menores (*tokens*, geralmente palavras).
  - *Saída:* `"A"`, `"inteligência"`, `"artificial"`, `"pode"`, `"ser"`, `"utilizada"`, `"para"`, `"reconhecer"`, `"emoções"`.
- **Remoção de palavras de parada (*stop words*):** Remoção de palavras comuns (como artigos e preposições) para encontrar os termos mais significativos.
  - *Saída:* `"inteligência"`, `"artificial"`, `"pode"`, `"ser"`, `"utilizada"`, `"reconhecer"`, `"emoções"`.
- **Lematização:** Reduz as palavras para suas formas de raiz, removendo flexões.
  - *Saída:* `"inteligência"`, `"artificial"`, `"poder"`, `"ser"`, `"utilizar"`, `"reconhecer"`, `"emoção"`.
- **Marcação de parte da fala (*POS Tagging*):** Marcação das palavras de acordo com a classe gramatical contextualizada:
  - `"A"`: artigo | `"inteligência"`: substantivo | `"artificial"`: adjetivo | `"pode"`: verbo | `"ser"`: verbo | `"utilizada"`: verbo | `"para"`: preposição | `"reconhecer"`: verbo | `"emoções"`: substantivo.

#### Algoritmo para extração de características
Dois paradigmas principais são utilizados com mais frequência:

| Abordagem | Funcionamento | Vantagens | Desvantagens |
| :--- | :--- | :--- | :--- |
| **Sistema baseado em regras** | Utiliza normas linguísticas e gramáticas construídas por especialistas de domínio (ex.: jargões técnicos de manutenção). | Muito flexível: falas mal classificadas podem ser corrigidas com novas regras inseridas por especialistas. | Forte dependência de especialistas e dificuldade de generalizar soluções. |
| **Sistema baseado em aprendizado de máquina** | Extrai características de dados de treinamento por meio de métodos estatísticos e redes neurais, sem regras explícitas. | Alta capacidade de generalização e menor dependência de especialistas. | Exige grande base de treinamento, alta capacidade computacional e rotina contínua de atualização. |

#### Atividade 3 (Módulo 1)
Uma empresa de tecnologia está desenvolvendo um sistema de processamento de linguagem natural para análise de feedbacks de clientes. Ela está considerando técnicas de pré-processamento de dados para melhorar a eficiência do algoritmo de processamento. Levando em conta a necessidade de preparar os dados para o processamento linguístico, qual técnica seria mais adequada para destacar os recursos essenciais do texto?

- A) Tokenização
- B) Remoção de palavras de parada
- C) Lematização
- D) Marcação de parte da fala
- E) Codificação de palavras-chave

> [!success]- Gabarito
> **Alternativa B está correta.**
>
> A remoção de palavras de parada é a técnica mais apropriada para eliminar termos comuns e irrelevantes, permitindo que o algoritmo se concentre nos aspectos mais significativos do texto. As demais opções estão erradas, pois a tokenização divide o texto em unidades menores, a lematização reduz palavras para suas formas de raiz, a marcação de parte da fala faz a identificação da classe gramatical das palavras e a codificação de palavras-chave envolve atribuir códigos a palavras-chave, mas nenhuma delas remove termos irrelevantes.

---

### Cadeias ocultas de Markov
Em um exemplo probabilístico (como estimar as probabilidades de um indivíduo tirar nota baixa em 6,95%, nota média em 18,26% e nota alta em 74,78%), podemos aplicar o mesmo método de **cadeias ocultas de Markov** para o processamento de linguagem natural.

#### Aplicação em processamento de linguagem natural
Os **estados** são as palavras ou marcações de parte da fala, e o que queremos estimar é a **probabilidade de ocorrência de uma determinada palavra dado o estado atual**. Dessa forma, as cadeias ocultas de Markov são utilizadas como referência para o sequenciamento e a validação de palavras, tendo como principal desafio a obtenção de uma base de treinamento robusta.

#### Atividade 4 (Módulo 1)
Uma equipe de pesquisadores está desenvolvendo um sistema de processamento de linguagem natural para análise de texto. Eles estão considerando o uso de cadeias ocultas de Markov como parte de sua abordagem. Os pesquisadores estão interessados em entender como as cadeias de Markov podem ajudá-los nessa missão. Analise as alternativas e assinale a opção correta.

- A) As cadeias de Markov são utilizadas exclusivamente para processamento de linguagem natural.
- B) Os estados em cadeias de Markov representam apenas categorias gramaticais.
- C) As cadeias de Markov podem ser úteis para o sequenciamento e a validação de palavras em PLN.
- D) A principal vantagem das cadeias de Markov é sua base de treinamento robusta.
- E) As cadeias de Markov são ineficazes para lidar com textos complexos.

> [!success]- Gabarito
> **Alternativa C está correta.**
>
> As cadeias de Markov são úteis para o sequenciamento e a validação de palavras em processamento de linguagem natural. Nas demais opções, as cadeias de Markov podem ser aplicadas a outros contextos que vão além de PLN, o que está incorreto. Além disso, os estados em cadeias de Markov podem representar palavras, não apenas categorias gramaticais.

---

### N-gramas e diarização do locutor
Neste vídeo, vamos apresentar o mundo das técnicas dos N-gramas e da diarização do locutor e como eles revolucionam o processamento de linguagem natural.

**Conteúdo Interativo**
🎬 [Assistir Vídeo: IA Aplicada ao Reconhecimento de Voz](<file:///G:/Meu Drive/newton/Ciencia de Dados em Python/Tema 5 - Ia Aplicada ao Reconhecimento de Voz/MOD0_VIDINT_IA APLICADA AO RECONHECIMENTO DE VOZ.mp4>)

#### Fundamentação de N-gramas
É um modelo que agrupa sequências de $N$ itens (geralmente palavras ou caracteres) de uma sentença para calcular a probabilidade de esses grupos ocorrerem juntos.

Considerando a frase *"Este é um texto de exemplo"*:
- **Para $N = 1$ (equivale à tokenização):** `"Este"`, `"é"`, `"um"`, `"texto"`, `"de"`, `"exemplo"`.
- **Para $N = 3$:**
  - `('Este', 'é', 'um')`
  - `('é', 'um', 'texto')`
  - `('um', 'texto', 'de')`
  - `('texto', 'de', 'exemplo')`

Antes de alimentar o modelo de aprendizado de máquina, é importante selecionar os grupos mais significativos (filtro) para não inserir ruído na rede. Além disso, a escolha de $N$ exige equilíbrio: se $N$ for muito pequeno, há pouco relacionamento entre palavras; se for muito grande, a associação fica rígida demais, prejudicando a generalização.

#### Diarização do locutor
Consiste em dividir um fluxo de áudio em segmentos homogêneos associados a cada falante, respondendo a **"quem falou e quando falou"** (muito usado em ferramentas como Zoom, Skype e Teams). Combina duas etapas:
- **Segmentação:** Procura por pontos de mudança do locutor em um fluxo de áudio.
- **Agrupamento:** Reúne segmentos de fala com base nas características do falante.

**Aplicações práticas:**
- **Indexação:** Marcação de termos utilizados em reuniões registradas em áudio.
- **Recuperação:** Busca rápida por termos-alvo sem precisar escutar toda a gravação.
- **Reconhecimento de fala com identificação do locutor:** Identifica quem proferiu cada trecho.
- **Agenda de reuniões e palestras:** Transcrições mais realísticas de eventos.

#### Atividade 5 (Módulo 1)
Imagine uma situação em que uma empresa precisa analisar horas de gravações de reuniões virtuais para extrair informações relevantes. Uma das necessidades é identificar automaticamente quem fala em cada momento, simplificando a transcrição e a indexação dos conteúdos discutidos. Considerando o texto, analise as alternativas e assinale a opção correta.

- A) A melhor forma de usar o tempo dos profissionais da empresa é realizar a transcrição manual de fala.
- B) A técnica de diarização do locutor é apropriada porque permite identificar apenas o momento em que uma pessoa começa a falar.
- C) A técnica indicada para atender à necessidade da empresa é a transcrição automática.
- D) A técnica adequada para atender à necessidade da empresa depende da identificação de quem está falando e quando.
- E) Ainda não há técnicas disponíveis para analisar automaticamente a fala de uma pessoa.

> [!success]- Gabarito
> **Alternativa D está correta.**
>
> A diarização de locutor não se limita à transcrição automática de fala; também permite identificar quando cada pessoa fala em um fluxo de áudio. Isso melhora a organização e a indexação de áudio, tornando-a útil no contexto empresarial e acadêmico. As demais opções estão erradas porque limitam a aplicabilidade e a funcionalidade dessa técnica.

---

## 3. Arquitetura de Reconhecimento de Voz

### Elementos básicos e aplicações da arquitetura de reconhecimento de voz
Neste vídeo, vamos compreender os princípios fundamentais por trás da arquitetura de reconhecimento de voz por meio do estudo de como os algoritmos transformam padrões de áudio em informações compreensíveis para os dispositivos.

**Conteúdo Interativo**
🎬 [Assistir Vídeo: IA Aplicada ao Reconhecimento de Voz](<file:///G:/Meu Drive/newton/Ciencia de Dados em Python/Tema 5 - Ia Aplicada ao Reconhecimento de Voz/MOD0_VIDINT_IA APLICADA AO RECONHECIMENTO DE VOZ.mp4>)

#### Elementos básicos e aplicações
O reconhecimento de fala abrange a captação dos sinais sonoros e sua representação digital para manipulação por algoritmos de processamento de sinal digital (pré-processamento do sinal, extração de características, modelagem linguística e aprendizado de máquina).

Principais aplicações:
1. **Codificação de fala:** Transforma sinais de áudio em códigos de texto (ex.: comandos de voz para ligar/desligar luzes).
2. **Síntese de texto para fala:** Transforma palavras de um texto em sons, desde leitura isolada até leitura natural.
3. **Reconhecimento e verificação de locutor:** Identifica quem está falando e o que está sendo dito.
4. **Aprimoramento de fala:** Faz ajustes na fala do locutor (ex.: afinação em jogos de karaokê).
5. **Segmentação e rotulagem de fala:** Transcrição e legendagem automática de vídeos (ex.: YouTube).
6. **Identificação de linguagem:** Identifica o idioma falado.
7. **Reconhecimento de atitude e emoção:** Identifica padrões emocionais na voz (ex.: detectores de mentira).
8. **Processamento de sinal audiovisual:** Lê sinais visuais para produzir fala ou capta sinais sonoros para produzir sinais visuais.

Além dos aspectos técnicos, não se devem ignorar questões de **ética, privacidade e legislação** envolvendo gravação e processamento contínuo de voz em dispositivos modernos.

#### Atividade 1 (Módulo 2)
Uma empresa de tecnologia busca aprimorar seus dispositivos eletrônicos para oferecer uma experiência de usuário mais intuitiva. Para isso, deseja implementar uma arquitetura de reconhecimento de voz eficiente. Considerando a importância desse recurso na interação humano-máquina, quais são os principais desafios enfrentados pela empresa nesse processo de implementação? Analise as alternativas e assinale a opção correta.

- A) Dificuldade em integrar os algoritmos de reconhecimento de voz com os dispositivos eletrônicos.
- B) Necessidade de desenvolver estratégias para lidar com sotaques e variações linguísticas.
- C) Falta de demanda por interações por voz em dispositivos eletrônicos.
- D) Limitações técnicas na representação digital dos sinais sonoros da fala.
- E) Desafios éticos relacionados à privacidade dos usuários.

> [!success]- Gabarito
> **Alternativa B está correta.**
>
> Os sotaques e as variações linguísticas representam desafios significativos no reconhecimento de voz, pois exigem algoritmos aptos a compreender uma ampla gama de padrões de fala. As demais opções estão incorretas, pois não refletem os desafios específicos mencionados no enunciado da questão.

---

### Arquitetura de reconhecimento de voz e representação da fala
Neste vídeo, você vai aprender como a arquitetura de reconhecimento de voz e a representação da fala trabalham juntas para permitir que dispositivos eletrônicos compreendam e respondam a comandos de voz.

**Conteúdo Interativo**
🎬 [Assistir Vídeo: IA Aplicada ao Reconhecimento de Voz](<file:///G:/Meu Drive/newton/Ciencia de Dados em Python/Tema 5 - Ia Aplicada ao Reconhecimento de Voz/MOD0_VIDINT_IA APLICADA AO RECONHECIMENTO DE VOZ.mp4>)

#### Etapas da arquitetura para reconhecimento de voz
1. **Entrada do sinal sonoro:** Remoção de ruídos por filtragem, adquirindo a forma de onda de fala.
2. **Processamento e conversão:** As ondas são convertidas em uma sequência de vetores de características.
3. **Decodificação:** O decodificador busca a melhor combinação entre os vetores de características e a base de conhecimento (classes acústicas), usando os modelos acústico, léxico e de linguagem treinados previamente.
4. **Resultado:** As palavras reconhecidas podem retroalimentar e aperfeiçoar os modelos acústicos.

![Arquitetura básica de um algoritmo de reconhecimento de voz](imagens/02_arquitetura_basica_reconhecimento_voz.jpg)
*Arquitetura básica de um algoritmo de reconhecimento de voz*

#### Representação da fala
Fatores que geram variações nos sinais de voz: **acústica dos fonemas**, **variações acústicas do ambiente** (e posição do locutor), **variações de humor** (forma e velocidade da fala) e **aspectos culturais**.

Um **fonema** é a menor unidade sonora da língua, enquanto **grafemas** são as letras:

| Palavra | Grafemas (letras) | Fonemas (sons) | Observação |
| :--- | :---: | :---: | :--- |
| **Estudar** | 7 | 7 | Quantidade igual de letras e fonemas |
| **Canto** | 5 | 4 | Menos fonemas que letras |
| **Táxi** | 4 | 5 | Mais fonemas que letras (o *x* tem som de *ks*) |

#### Atividade 2 (Módulo 2)
Uma empresa que atua com o desenvolvimento de soluções para atendimento de clientes implementou um assistente virtual que utiliza reconhecimento de voz para interagir com os usuários. No entanto, os clientes relataram problemas de compreensão, especialmente em ambientes ruidosos e com diferentes sotaques. Qual seria a melhor maneira para solucionar esses problemas?

- A) Implementar um sistema de reconhecimento de voz mais avançado.
- B) Oferecer aos clientes a opção de digitar em vez de usar o reconhecimento de voz.
- C) Realizar uma atualização no software do assistente virtual.
- D) Melhorar a supressão de ruído no ambiente de interação.
- E) Treinar o assistente virtual para reconhecer uma variedade maior de sotaques.

> [!success]- Gabarito
> **Alternativa D está correta.**
>
> A opção correta aborda diretamente o problema relatado pelos clientes, melhorando a compreensão em ambientes ruidosos e, consequentemente, a eficácia do assistente virtual. As demais opções estão erradas, pois melhorar o reconhecimento de voz não é determinante para resolver o problema da compreensão em ambientes ruidosos ou com diferentes sotaques. Obrigar os clientes a digitarem não é uma solução ideal, pois o objetivo é melhorar a eficiência do assistente virtual. Além disso, a atualização do sistema pode não ser suficiente para corrigir alguns problemas. Treinar o assistente virtual pode ser útil para melhorar a compreensão em ambientes com diferentes sotaques, mas não aborda o problema do ruído ambiente.

---

### Vetor de características e modelagem acústica
Neste vídeo, vamos explorar o papel dos vetores de características e da modelagem acústica no reconhecimento de fala, destacando como a extração de características de áudio é realizada e os dados são usados para treinar modelos acústicos.

**Conteúdo Interativo**
🎬 [Assistir Vídeo: IA Aplicada ao Reconhecimento de Voz](<file:///G:/Meu Drive/newton/Ciencia de Dados em Python/Tema 5 - Ia Aplicada ao Reconhecimento de Voz/MOD0_VIDINT_IA APLICADA AO RECONHECIMENTO DE VOZ.mp4>)

#### Vetor de características
Características (*features* ou recursos) são as estruturas sobre as quais os dados são classificados. O sistema de reconhecimento de voz extrai características do sinal digital transformando-o em um conjunto de medidas a uma taxa fixa, antes de associá-las às palavras pelas modelagens acústica, léxica e de linguagem.

#### Modelagem acústica
O **modelo acústico** trabalha com as formas de onda de áudio para identificar a qual fonema correspondem (nível letra a letra), criando representações estatísticas para as sequências de vetores de características. As técnicas mais comuns incluem **Modelos Ocultos de Markov (HMM)** e **algoritmos de aprendizado de máquina**, aplicados em atendimento ao cliente e dispositivos de controle por voz (smart TVs, automação residencial).

#### Atividade 3 (Módulo 2)
Uma empresa de tecnologia está criando um assistente virtual inovador para aparelhos inteligentes residenciais. Para garantir a precisão e a eficácia do reconhecimento de voz, ela deve estabelecer uma estrutura resistente que envolva a extração de vetores característicos e a modelagem acústica. O propósito é capacitar o assistente para interpretar e responder a comandos de voz em uma variedade de ambientes e situações. Qual deve ser a ação desenvolvida pela empresa?

- A) Realizar testes de usabilidade com potenciais usuários.
- B) Contratar uma equipe de marketing para promover o assistente virtual.
- C) Treinar o assistente virtual para reconhecer diferentes línguas.
- D) Implementar um algoritmo de aprendizado de máquina para melhorar o reconhecimento de voz.
- E) Desenvolver uma interface de usuário mais intuitiva para o assistente virtual.

> [!success]- Gabarito
> **Alternativa D está correta.**
>
> A implementação de um algoritmo de aprendizado de máquina aborda diretamente o problema em questão, utilizando técnicas avançadas de aprendizado de máquina para melhorar a precisão do reconhecimento de voz. As demais opções estão incorretas. Embora os testes de usabilidade sejam importantes, não abordam diretamente o problema do reconhecimento de voz. Por outro lado, contar com uma campanha de marketing pode ajudar a aumentar a conscientização sobre o assistente virtual, mas não resolverá os problemas relacionados ao reconhecimento de voz.

---

### Modelagens da linguagem e léxica
Neste vídeo, você vai aprender os conceitos de modelagem da linguagem e de modelagem léxica, necessários para o reconhecimento de voz, apresentando como essas modelagens funcionam e sua importância no processamento de linguagem natural.

**Conteúdo Interativo**
🎬 [Assistir Vídeo: IA Aplicada ao Reconhecimento de Voz](<file:///G:/Meu Drive/newton/Ciencia de Dados em Python/Tema 5 - Ia Aplicada ao Reconhecimento de Voz/MOD0_VIDINT_IA APLICADA AO RECONHECIMENTO DE VOZ.mp4>)

#### Modelagem da linguagem
O **modelo de linguagem** atua junto ao modelo acústico para descartar previsões sem sentido, usando regras gramaticais e probabilidades de sequências de palavras (normalmente N-gramas).

Matematicamente, dado um conjunto finito de palavras $V$, um conjunto de sentenças $S$ formadas a partir de $V$ e uma função de probabilidade $p(x_1, x_2, \dots, x_n)$:

1. Para qualquer sequência $\langle x_1, \dots, x_n \rangle \in S$:
$$p(x_1, x_2, \dots, x_n) \ge 0$$

2. A soma das probabilidades é igual a 1:
$$\sum_{x \in V} p(x_1, x_2, \dots, x_n) = 1$$

Para um N-grama com $N = 3$, a probabilidade de ocorrência da sequência $\langle x_1, x_2, x_3 \rangle$ é dada por:
$$p(x_1, x_2, x_3) = p(x_1) \cdot p(x_2 \mid x_1) \cdot p(x_3 \mid x_1, x_2)$$

Ou seja: o produto da probabilidade da palavra $x_1$, pela probabilidade de $x_2$ dada $x_1$, pela probabilidade de $x_3$ dadas $x_1$ e $x_2$.

#### Modelagem léxica
Refere-se ao relacionamento entre palavras e seus significados, descrevendo o conjunto completo de **morfemas** (menores unidades significativas de um idioma) e suas derivações:
- **Desinência:** Variações das palavras em número, tempo e modo verbal.
  - *Desinência verbal:* `chover-á`, `estud-ou`, `poder-ia`.
  - *Desinência nominal:* `noss-os`, `test-es`, `ilustrativ-os`.
- **Radical:** Base na construção das palavras (ex.: `problem-a`, `problem-inha`, `problem-ão` têm o radical `"problem"`).
- **Afixo:** Morfemas que aparecem antes (prefixo: `im-possível`) ou depois (sufixo: `feliz-mente`) do radical.
- **Vogal temática:** Liga o radical à desinência de uma palavra.
  - *Vogal temática verbal:* `cant-a`, `resolv-e-sse` (`"a"` e `"e"`).
  - *Vogal temática nominal:* `escol-a`, `text-o` (`"a"` e `"o"`).

#### Atividade 4 (Módulo 2)
Uma empresa de tecnologia está desenvolvendo um novo assistente virtual e deseja melhorar a precisão do reconhecimento de voz. Para isso, precisa implementar uma modelagem léxica eficaz que considere a estrutura morfêmica das palavras do idioma português. A equipe de desenvolvimento está analisando como diferentes tipos de morfemas, como desinências, radicais, afixos e vogais temáticas, podem ser integrados ao sistema para melhorar a transcrição e a compreensão das falas dos usuários. Analise as alternativas e assinale a opção correta.

- A) A modelagem léxica se preocupa apenas com a pronúncia correta das palavras.
- B) Os radicais são irrelevantes para a modelagem léxica no reconhecimento de voz.
- C) A desinência é responsável apenas pela variação do número das palavras.
- D) A vogal temática liga o radical à desinência de uma palavra.
- E) Afixos são desnecessários no contexto da modelagem léxica.

> [!success]- Gabarito
> **Alternativa D está correta.**
>
> A vogal temática realmente faz a ligação entre o radical e a desinência, permitindo a formação correta das palavras. Já as demais opções estão incorretas, pois a modelagem léxica não se limita à pronúncia das palavras, abrangendo significados e estrutura; os radicais são fundamentais como base das palavras; as desinências variam em número, tempo e modo verbal e os afixos desempenham papel importante na formação e modificação das palavras.

---

### Algoritmo de busca (decodificador) e palavras reconhecidas
Neste vídeo, vamos apresentar os algoritmos de busca utilizados nos sistemas de reconhecimento de voz.

**Conteúdo Interativo**
🎬 [Assistir Vídeo: IA Aplicada ao Reconhecimento de Voz](<file:///G:/Meu Drive/newton/Ciencia de Dados em Python/Tema 5 - Ia Aplicada ao Reconhecimento de Voz/MOD0_VIDINT_IA APLICADA AO RECONHECIMENTO DE VOZ.mp4>)

#### Algoritmo de busca (decodificador) e palavras reconhecidas
O **decodificador** combina as informações das modelagens acústica, de linguagem e léxica, comparando-as com as cadeias de sua base de conhecimento. Quanto maior o vocabulário, maior o número de comparações — exigindo estruturas de dados eficientes. As **palavras reconhecidas** são a saída (comandos ou transcrição), podendo retroalimentar o modelo para aperfeiçoamento contínuo.

![Representação da voz sendo decodificada](imagens/03_representacao_voz_decodificada.jpg)
*Representação da voz sendo decodificada*

#### Como medir a qualidade de um modelo: perplexidade
A **perplexidade** mede com que qualidade um modelo previu uma determinada sequência de palavras, quantificando a dificuldade de reconhecimento imposta pela língua:

$$\text{perplexidade}(x_1, \dots, x_n) = 2^{-\sum_{i=1}^{n} p(x_i) \log_2 p(x_i)}$$

Equivalente a:

$$\text{perplexidade}(x_1, \dots, x_n) = \prod_{i=1}^{n} p(x_i)^{-p(x_i)}$$

Onde:
- $x_1, \dots, x_n$ corresponde a uma sequência de palavras.
- $p(x_i)$ é a probabilidade de ocorrência da palavra $x_i$.
- $\prod_{i=1}^{n} w_i = w_1 w_2 \dots w_n$ representa o produtório dos termos da sequência.

**Quanto mais alta for a perplexidade, pior será o modelo.**

> [!example] Exemplo
> Suponha duas escolhas para um mesmo evento, com probabilidades $0,8$ (80%) e $0,2$ (20%):
> $$\text{perplexidade}(x_1, x_2) = 2^{-(0,8)\log_2(0,8) - (0,2)\log_2(0,2)} \approx 1,4170$$
> Calculando a inversa da perplexidade, obtemos a probabilidade média de acerto:
> $$\text{perplexidade}(x_1, x_2)^{-1} = 1,4170^{-1} \approx 0,7070 \quad (70,70\%)$$

#### Atividade 5 (Módulo 2)
Suponha que você faça parte do desenvolvimento de um sistema de reconhecimento de fala para uma assistente virtual. Ao longo do processo de implementação, surge a necessidade de compreender o papel do decodificador no sistema. Como você descreveria a importância do decodificador e sua interação com as modelagens da linguagem, acústica e vocabulário no processo de reconhecimento de fala?

- A) O decodificador apenas transforma os dados acústicos em probabilidades de palavras.
- B) O decodificador verifica se a sequência de palavras pronunciadas faz sentido de acordo com o contexto da conversa.
- C) O decodificador combina as probabilidades das palavras com modelos de linguagem e vocabulário para determinar a sequência de palavras mais provável.
- D) O decodificador corrige erros de pronúncia e vocabulário.
- E) O decodificador geralmente é a parte mais complexa do sistema de reconhecimento de fala.

> [!success]- Gabarito
> **Alternativa C está correta.**
>
> O decodificador não se limita a transformar dados acústicos em probabilidades. Ele integra essas probabilidades com informações dos modelos de linguagem e vocabulário para construir uma sequência de palavras com significado e coerência. Essa combinação é indispensável para a precisão do reconhecimento de fala.

---

## 4. Quantização de Sinais

### Conceitos fundamentais sobre a quantização de sinais
Neste vídeo, você vai compreender a quantização de sinais. Veremos como esse processo converte sinais analógicos em digitais e sua importância em tecnologias modernas.

**Conteúdo Interativo**
🎬 [Assistir Vídeo: IA Aplicada ao Reconhecimento de Voz](<file:///G:/Meu Drive/newton/Ciencia de Dados em Python/Tema 5 - Ia Aplicada ao Reconhecimento de Voz/MOD0_VIDINT_IA APLICADA AO RECONHECIMENTO DE VOZ.mp4>)

#### Esquema básico de aquisição de dados
Todos os trabalhos práticos em reconhecimento de voz compartilham o tratamento probabilístico (como HMM e aprendizado de máquina) e o pipeline de aquisição de dados:

![Exemplo da etapa de aquisição de dados](imagens/04_etapa_aquisicao_dados.jpg)
*Exemplo da etapa de aquisição de dados*

- **Sistema físico:** Emissão do áudio pelo locutor (sinal analógico contínuo).
- **Sensor:** Microfone que captura o sinal analógico.
- **CAD (Conversor Analógico-Digital):** Realiza a **quantização**, mapeando valores contínuos para um conjunto de valores discretos (Haykin, 2014).
- **Sistema computacional:** Recebe o sinal digital (sequência binária) para processamento.

#### Desafios da quantização e erros numéricos
Durante a conversão analógico-digital, a aproximação para valores discretos introduz **erros de quantização** e perda de informações, exigindo equilíbrio entre a resolução da quantização e a capacidade de processamento dos dispositivos.

#### Atividade 1 (Módulo 3)
No processo de reconhecimento de voz, a conversão de sinais analógicos em digitais é fundamental para que computadores possam "ouvir" e entender a linguagem humana. No entanto, essa quantização esconde um desafio: a perda de informações. Sobre a quantização é correto afirmar que:

- A) elimina completamente as informações do sinal analógico.
- B) reduz a quantidade de informações do sinal analógico, mas preserva a precisão do reconhecimento de voz.
- C) aumenta a capacidade de processamento dos dispositivos, mas reduz a precisão do reconhecimento de voz.
- D) introduz erros que podem distorcer a informação original do sinal analógico.
- E) é um processo independente do reconhecimento de voz e não impacta a precisão do sistema.

> [!success]- Gabarito
> **Alternativa D está correta.**
>
> A quantização, por sua natureza, discretiza um sinal contínuo, gerando perda de informações. Essa perda pode se manifestar como ruído ou distorções no sinal digitalizado, impactando a precisão do reconhecimento de voz.

---

### Elementos essenciais do processamento de sinais
Neste vídeo, vamos apresentar os conceitos do processamento de sinais. Você verá como os sinais são adquiridos, representados e processados.

**Conteúdo Interativo**
🎬 [Assistir Vídeo: IA Aplicada ao Reconhecimento de Voz](<file:///G:/Meu Drive/newton/Ciencia de Dados em Python/Tema 5 - Ia Aplicada ao Reconhecimento de Voz/MOD0_VIDINT_IA APLICADA AO RECONHECIMENTO DE VOZ.mp4>)

#### Detalhes sobre o quantizador
- **Sinais analógicos:** Sinais contínuos que podem assumir quaisquer valores entre os limites mínimo e máximo audíveis, variando no tempo.
- **Sinais digitais:** Representação dos dados como sequência de valores discretos (com perdas inerentes à conversão).

O **quantizador** não usa memória e é instantâneo (o instante $t$ não depende de amostras anteriores ou posteriores). Antes da quantização, o sinal analógico passa pela **amostragem** (discretização no tempo). Em seguida, cada amostra é mapeada para um nível discreto representado por $N$ bits, gerando $2^N$ níveis (por exemplo, para $N = 3$ bits, temos $2^3 = 8$ níveis).

![Resolução de três bits com oito níveis](imagens/05_resolucao_tres_bits_oito_niveis.jpg)
*Resolução de três bits com oito níveis*

#### Medição do erro
O **erro de quantização** no instante $t$ é a diferença absoluta entre o valor quantizado e o valor da amostra:

$$\text{erro}_t = |\text{quantizado}_t - \text{amostra}_t|$$

Por exemplo, para uma amostra de valor $6,3$ quantizada para $6$:
$$\text{erro}_t = |6 - 6,3| = 0,3$$

O **erro total** para $N$ amostras é o somatório dos erros individuais, que o quantizador busca minimizar:

$$\text{erroTotal} = \sum_{t=1}^{N} \text{erro}_t$$

#### Atividade 2 (Módulo 3)
Entender o procedimento de captura e processamento de sinais sonoros é fundamental para melhorar os sistemas de identificação vocal. A mudança de sinais analógicos para digitais, chamada de discretização, se executada com precisão, faz com que esses efeitos tenham um impacto mínimo na qualidade do reconhecimento vocal. Considerando o texto, analise as alternativas e assinale a opção correta.

- A) A discretização elimina completamente as informações do sinal analógico, tornando a identificação vocal impossível.
- B) A discretização preserva todas as informações do sinal analógico, garantindo uma identificação vocal perfeita.
- C) A discretização introduz erros que podem distorcer a informação original, exigindo técnicas avançadas para minimizar o impacto na identificação vocal.
- D) A discretização reduz a quantidade de informações do sinal analógico, mas não afeta a qualidade da identificação vocal.
- E) A discretização é um processo independente da identificação vocal e não impacta a precisão do sistema.

> [!success]- Gabarito
> **Alternativa C está correta.**
>
> A discretização, por sua natureza, converte um sinal contínuo em valores discretos, o que gera perda de informações. Essa perda pode se manifestar como ruído ou distorções no sinal digitalizado, impactando a precisão da identificação vocal.

---

### Quantização vetorial
Neste vídeo, você vai conhecer a técnica da quantização vetorial, explorando seus princípios básicos e suas diversas aplicações.

**Conteúdo Interativo**
🎬 [Assistir Vídeo: IA Aplicada ao Reconhecimento de Voz](<file:///G:/Meu Drive/newton/Ciencia de Dados em Python/Tema 5 - Ia Aplicada ao Reconhecimento de Voz/MOD0_VIDINT_IA APLICADA AO RECONHECIMENTO DE VOZ.mp4>)

#### Fundamentação e algoritmo K-Means
A **quantização vetorial** agrupa elementos semelhantes em torno de centroides, sendo utilizada na compactação de dados, compressão de imagens, processamento de fala, reconhecimento de padrões e codificação de áudio. Matematicamente:

$$k^* = \arg\min_{k} \|x - c_k\|_2$$

Onde $x$ representa os pontos da amostragem, $c_k$ representa o centroide e $k$ representa o índice/quantidade ótima de grupos. A partição do espaço em grupos gera as **regiões de Voronoi**, frequentemente obtidas pelo algoritmo **K-Means**, que atualiza iterativamente os centroides dos *clusters* até a convergência.

![Exemplo de agrupamentos (Regiões de Voronoi)](imagens/06_exemplo_agrupamentos_voronoi.jpg)
*Exemplo de agrupamentos*

#### Atividade 3 (Módulo 3)
A quantização vetorial se destaca como uma técnica versátil e poderosa, presente em diversas áreas, como compressão de imagens, processamento de fala, reconhecimento de padrões e codificação de áudio. Podemos compará-la com um mapa gigante que representa uma cidade: a quantização vetorial seria como dividi-lo em bairros, simplificando a navegação e economizando espaço. Sobre a quantização vetorial, é correto afirmar que:

- A) elimina informações dos dados, tornando-os inúteis.
- B) preserva todas as informações dos dados, mas não oferece compactação.
- C) reduz a quantidade de informações dos dados, mas não impacta a eficiência.
- D) representa os dados de forma mais compacta, reduzindo o armazenamento e aumentando a eficiência.
- E) é um processo independente das aplicações e não oferece benefícios.

> [!success]- Gabarito
> **Alternativa D está correta.**
>
> A quantização vetorial agrupa dados semelhantes, reduzindo a quantidade de informações redundantes. Essa simplificação diminui o espaço de armazenamento necessário e aumenta o desempenho computacional, pois os algoritmos precisam processar menos dados.

---

## 5. Aplicação em Python

### Visão geral do projeto
Neste vídeo, vamos explorar passo a passo o desenvolvimento de um sistema de reconhecimento de voz utilizando Python.

**Conteúdo Interativo**
🎬 [Assistir Vídeo: IA Aplicada ao Reconhecimento de Voz](<file:///G:/Meu Drive/newton/Ciencia de Dados em Python/Tema 5 - Ia Aplicada ao Reconhecimento de Voz/MOD0_VIDINT_IA APLICADA AO RECONHECIMENTO DE VOZ.mp4>)

O projeto utiliza a biblioteca **SpeechRecognition** (e **PyAudio**) para capturar áudio do microfone, ajustar o ruído ambiente e transcrever a fala em texto por meio do serviço **Google Speech Recognition**, dividido em:
- Instalação dos pacotes
- Importação dos pacotes
- Função para obter o áudio
- Função para transformar áudio em texto
- Função para escutar o microfone
- Função principal

#### Atividade 1 (Módulo 4)
A linguagem de programação Python tem se destacado como uma escolha proeminente no desenvolvimento de sistemas de reconhecimento de voz e fala, evidenciando sua versatilidade e eficácia na área. Nesse sentido, qual é o principal destaque do uso de Python para o desenvolvimento de sistemas de reconhecimento de voz?

- A) A complexidade de sintaxe, garantindo mais exclusividade.
- B) A falta de comunidade de desenvolvedores e poucos profissionais na área.
- C) A disponibilidade limitada de bibliotecas.
- D) A estrutura simples, a variedade de recursos e o grande número de usuários.
- E) A incapacidade de integrar funcionalidades de reconhecimento de voz em projetos.

> [!success]- Gabarito
> **Alternativa D está correta.**
>
> A estrutura clara e concisa do Python facilita a leitura e a escrita de código, tornando-o ideal para iniciantes e experientes. Além disso, o Python possui uma gama de bibliotecas especializadas em reconhecimento de voz, como SpeechRecognition, agilizando o desenvolvimento e reduzindo a necessidade de codificação manual.

---

### Instalação e importação dos pacotes
Neste vídeo, vamos apresentar o passo a passo de como instalar e importar os pacotes para o reconhecimento de voz em Python.

**Conteúdo Interativo**
🎬 [Assistir Vídeo: IA Aplicada ao Reconhecimento de Voz](<file:///G:/Meu Drive/newton/Ciencia de Dados em Python/Tema 5 - Ia Aplicada ao Reconhecimento de Voz/MOD0_VIDINT_IA APLICADA AO RECONHECIMENTO DE VOZ.mp4>)

#### Roteiro de prática
Utilizando a IDE **PyCharm (versão Community)** (`https://www.jetbrains.com/pycharm/download/?section=windows`), instale os pacotes **SpeechRecognition** e **PyAudio** pelo terminal:

```bash
pip install SpeechRecognition
```

![Instalação do pacote SpeechRecognition](imagens/07_instalacao_speechrecognition.jpg)
*Instalação do pacote SpeechRecognition*

```bash
pip install pyaudio
```

![Instalação do pacote PyAudio](imagens/08_instalacao_pyaudio.jpg)
*Instalação do pacote PyAudio*

Teste a importação no Python Console do PyCharm:

```python
import speech_recognition as sr
```

![Importação do pacote SpeechRecognition](imagens/09_importacao_speechrecognition.jpg)
*Importação do pacote SpeechRecognition*

#### Faça você mesmo! (Importação do PyAudio)
Teste no Console do PyCharm se a sua instalação do pacote PyAudio funcionou corretamente por meio da importação. Siga exatamente os mesmos passos realizados para testar o pacote SpeechRecognition.

> [!success]- Gabarito
>1. Execute o PyCharm.
>2. Garanta que o pacote PyAudio tenha sido instalado anteriormente.
>3. Execute o comando abaixo no Console do PyCharm:
>```python
>import pyaudio
>```
>
>![Importação do pacote PyAudio](imagens/10_importacao_pyaudio.jpg)
>*Importação do pacote PyAudio no Python Console*
>
> O pacote PyAudio foi importado corretamente. Caso apresente um erro, verifique os passos anteriores de instalação.

---

### Obtenção do áudio
Neste vídeo, você vai aprender como criar funções em Python para obter áudio de microfones e arquivos de áudio, para uso no reconhecimento de voz.

**Conteúdo Interativo**
🎬 [Assistir Vídeo: IA Aplicada ao Reconhecimento de Voz](<file:///G:/Meu Drive/newton/Ciencia de Dados em Python/Tema 5 - Ia Aplicada ao Reconhecimento de Voz/MOD0_VIDINT_IA APLICADA AO RECONHECIMENTO DE VOZ.mp4>)

#### Roteiro de prática — Função para obter o áudio
1. Abrir o PyCharm, criar um projeto e o arquivo principal.
2. Escrever o código da função `obter_audio` e o bloco de teste:

```python
import speech_recognition as sr


def obter_audio(microfone):
    with sr.Microphone() as source:
        microfone.adjust_for_ambient_noise(source)
        print("Diga alguma coisa: ")
        audio = microfone.listen(source)
    return audio


# Testando a função obter_audio()
if __name__ == "__main__":
    microfone = sr.Recognizer()
    audio = obter_audio(microfone)
    print("Função obter_audio() executada com sucesso.")
```

Ao executar e pronunciar *"Isto é um teste"*, o resultado exibido é:

![Resultado da execução do programa obter_audio](imagens/11_resultado_obter_audio.jpg)
*Resultado da execução do programa*

#### Faça você mesmo! (Mensagem personalizada)
Modifique a função/programa para que apareça a mensagem `"Esse programa está bom, mas podemos explorar ainda mais o reconhecimento de voz e fala"`. Use como base o programa desenvolvido anteriormente.

> [!success]- Gabarito
>```python
># O objetivo desse código é testar apenas se a função
># obter_audio está funcionando corretamente
>import speech_recognition as sr
>
>
>def obter_audio(microfone):
>    with sr.Microphone() as source:
>        microfone.adjust_for_ambient_noise(source)
>        print("Diga alguma coisa: ")
>        audio = microfone.listen(source)
>    return audio
>
>
># Testando a função obter_audio()
>if __name__ == "__main__":
>    microfone = sr.Recognizer()
>    audio = obter_audio(microfone)
>    print("Função obter_audio() executada com sucesso.")
>    print("Esse programa está bom, mas podemos explorar ainda mais o reconhecimento de voz e fala")
>```
>
>![Resultado da execução do programa modificado](imagens/12_resultado_obter_audio_modificado.jpg)
>*Resultado da execução do programa*

---

### Programa completo para transformar áudio em texto
Neste vídeo, vamos explorar passo a passo como criar um programa completo em Python para transformar áudio em texto usando a biblioteca `SpeechRecognition`.

**Conteúdo Interativo**
🎬 [Assistir Vídeo: IA Aplicada ao Reconhecimento de Voz](<file:///G:/Meu Drive/newton/Ciencia de Dados em Python/Tema 5 - Ia Aplicada ao Reconhecimento de Voz/MOD0_VIDINT_IA APLICADA AO RECONHECIMENTO DE VOZ.mp4>)

#### Roteiro de prática

**Função para transformar áudio em texto:**
```python
def transformar_audio_em_texto(microfone, audio):
    try:
        frase = microfone.recognize_google(audio, language='pt-BR')
        return frase
    except sr.UnknownValueError:
        print("Não entendi")
```

**Função para escutar o microfone:**
```python
def escutar_microfone():
    microfone = sr.Recognizer()
    audio = obter_audio(microfone)
    texto = transformar_audio_em_texto(microfone, audio)
    return texto
```

**Função principal:**
```python
if __name__ == "__main__":
    texto = escutar_microfone()
    print("A frase que você disse foi: " + texto)
```

*(Lembre-se de incluir a importação `import speech_recognition as sr` e a função `obter_audio` no mesmo arquivo.)*

**Resultado esperado:**
```text
Diga alguma coisa:
A frase que você disse foi: Olá isto é um teste
```

#### Faça você mesmo! (Tokenização das palavras faladas)
Modifique o programa de forma que as palavras que você pronunciou apareçam separadas (tokenizadas). Use como base o programa desenvolvido anteriormente.

> [!success]- Gabarito
>```python
>import speech_recognition as sr
>
>
>def obter_audio(microfone):
>    with sr.Microphone() as source:
>        microfone.adjust_for_ambient_noise(source)
>        print("Diga alguma coisa: ")
>        audio = microfone.listen(source)
>    return audio
>
>
>def transformar_audio_em_texto(microfone, audio):
>    try:
>        frase = microfone.recognize_google(audio, language='pt-BR')
>        return frase.split()  # Tokenização da frase em uma lista de palavras
>    except sr.UnknownValueError:
>        print("Não foi possível entender o áudio. Por favor, tente novamente.")
>        return []
>
>
>def escutar_microfone():
>    microfone = sr.Recognizer()
>    audio = obter_audio(microfone)
>    palavras = transformar_audio_em_texto(microfone, audio)
>    if palavras:
>        print("As palavras que você disse foram:")
>        print(palavras)
>
>
>if __name__ == "__main__":
>    escutar_microfone()
>```
>
>Ao pronunciar *"isto é um teste"*, o resultado exibido é:
>
>![Resultado da execução do programa com tokenização](imagens/13_resultado_tokenizacao_palavras.jpg)
>*Resultado da execução do programa*

---

## 6. Conclusão

### Considerações finais
O que você aprendeu neste conteúdo:
- Fundamentos do reconhecimento de voz e processamento de áudio.
- Domínio dos conceitos de probabilidade.
- Aprendizado de máquina, processamento de sinais e linguística.
- Arquitetura de reconhecimento de voz.
- Elementos essenciais da quantização de sinais.
- Implementação de um sistema de reconhecimento de voz em Python.

### Explore +
- Acesse o site oficial da **Microsoft** e pesquise pelo termo *acoustic modeling* para conhecer uma das mais importantes etapas da arquitetura dos sistemas de reconhecimento de voz.
- Acesse o site oficial da biblioteca **SpeechRecognition** para encontrar diversos exemplos práticos que ajudarão no desenvolvimento de projetos.

### Referências Bibliográficas
- CHUNG, H.; PARK, J.; LEE, S. Digital forensic approaches for Amazon Alexa ecosystem. *Digital Investigation*, v. 22, suppl., p. S15-S25, 2017.
- COLE, R. A. et al. *Survey of the state of the art in human language technology*. Cambridge, UK: Cambridge University Press, 1997.
- HAYKIN, S. *Digital communication*. New York, US: John Wiley & Sons, 2014.

import React, { useMemo, useState } from "react";
import "./App.css";

const dimensions = [
  {
    "key": "abertura_novidades",
    "label": "Abertura a novidades",
    "definition": "Disposição para experimentar, aprender, revisar ideias e lidar com o novo.",
    "high": "Busca variedade, aprende com facilidade e aceita revisar pontos de vista.",
    "low": "Prefere referências conhecidas, estabilidade e mudanças graduais.",
    "excessRisk": "Pode se dispersar, trocar de rota cedo demais ou subestimar riscos.",
    "healthyPotential": "Aprendizado contínuo, adaptação e renovação sem perder critério."
  },
  {
    "key": "organizacao",
    "label": "Organização",
    "definition": "Capacidade de estruturar tarefas, ambientes, informações e compromissos.",
    "high": "Gosta de planejar, ordenar prioridades e reduzir confusão.",
    "low": "Pode preferir espontaneidade, fluxo livre ou resolver quando surge.",
    "excessRisk": "Pode virar rigidez, controle excessivo ou dificuldade de improvisar.",
    "healthyPotential": "Clareza, confiabilidade e continuidade."
  },
  {
    "key": "energia_social",
    "label": "Energia social",
    "definition": "Grau de energia obtido em interação com pessoas, grupos e ambientes sociais.",
    "high": "Ganha energia em trocas, conversas e circulação social.",
    "low": "Recupera energia em silêncio, privacidade ou interações menores.",
    "excessRisk": "Pode depender demais de estímulo externo ou evitar pausas.",
    "healthyPotential": "Conexão, comunicação e presença social."
  },
  {
    "key": "sensibilidade_emocional",
    "label": "Sensibilidade emocional",
    "definition": "Capacidade de perceber nuances emocionais em si, nos outros e no ambiente.",
    "high": "Capta clima, detalhes e mudanças emocionais com facilidade.",
    "low": "Pode priorizar fatos, tarefas e objetividade emocional.",
    "excessRisk": "Pode absorver tensão alheia ou interpretar sinais de forma acelerada.",
    "healthyPotential": "Empatia, percepção e cuidado com o contexto humano."
  },
  {
    "key": "autonomia",
    "label": "Autonomia",
    "definition": "Necessidade de independência, espaço próprio e autodireção.",
    "high": "Prefere decidir com liberdade e preservar espaço pessoal.",
    "low": "Pode se sentir melhor com orientação, parceria ou validação coletiva.",
    "excessRisk": "Pode recusar ajuda ou se isolar para proteger independência.",
    "healthyPotential": "Iniciativa, responsabilidade pessoal e autodireção."
  },
  {
    "key": "busca_seguranca",
    "label": "Busca de segurança",
    "definition": "Preferência por previsibilidade, estabilidade, proteção e redução de risco.",
    "high": "Valoriza previsibilidade, acordos claros e redução de incerteza.",
    "low": "Tolera risco, improviso e mudanças com mais naturalidade.",
    "excessRisk": "Pode evitar oportunidades por necessidade de garantia.",
    "healthyPotential": "Prudência, proteção e planejamento realista."
  },
  {
    "key": "busca_reconhecimento",
    "label": "Busca de reconhecimento",
    "definition": "Importância atribuída a validação, mérito, visibilidade e apreciação externa.",
    "high": "Sente motivação quando esforço e competência são percebidos.",
    "low": "Pode se orientar mais por critérios internos do que por aplauso externo.",
    "excessRisk": "Pode confundir valor pessoal com desempenho ou aprovação.",
    "healthyPotential": "Busca de excelência, mérito e comunicação de valor."
  },
  {
    "key": "cuidado_outros",
    "label": "Cuidado com os outros",
    "definition": "Tendência a proteger, ajudar, acolher ou considerar necessidades alheias.",
    "high": "Considera impactos humanos e tende a apoiar quem precisa.",
    "low": "Pode priorizar autonomia, resultado ou limites pessoais.",
    "excessRisk": "Pode assumir responsabilidades que não são suas.",
    "healthyPotential": "Acolhimento, responsabilidade relacional e proteção."
  },
  {
    "key": "assertividade",
    "label": "Assertividade",
    "definition": "Capacidade de se posicionar, dizer não, defender limites e agir com firmeza.",
    "high": "Consegue se colocar, sustentar decisões e definir limites.",
    "low": "Pode evitar exposição, ceder ou demorar a se posicionar.",
    "excessRisk": "Pode soar duro, dominante ou pouco receptivo.",
    "healthyPotential": "Clareza, limites e coragem prática."
  },
  {
    "key": "tolerancia_conflito",
    "label": "Tolerância ao conflito",
    "definition": "Capacidade de permanecer funcional diante de tensão, discordância ou confronto.",
    "high": "Consegue discutir, negociar e sustentar tensão sem perder o eixo.",
    "low": "Pode evitar conflito, ceder cedo ou se desgastar com tensão.",
    "excessRisk": "Pode normalizar confronto demais ou parecer insensível.",
    "healthyPotential": "Negociação, firmeza e maturidade em discordâncias."
  },
  {
    "key": "pragmatismo",
    "label": "Pragmatismo",
    "definition": "Orientação para solução, consequência prática, utilidade e resultado realista.",
    "high": "Busca resolver, simplificar e transformar ideias em ações úteis.",
    "low": "Pode priorizar reflexão, valores, experiência ou imaginação.",
    "excessRisk": "Pode reduzir questões humanas a eficiência operacional.",
    "healthyPotential": "Solução, clareza e senso de realidade."
  },
  {
    "key": "criatividade",
    "label": "Criatividade",
    "definition": "Tendência a gerar alternativas, imaginar possibilidades e criar soluções novas.",
    "high": "Gera opções, combina ideias e propõe caminhos diferentes.",
    "low": "Pode preferir métodos testados, simplicidade ou repetição confiável.",
    "excessRisk": "Pode começar mais possibilidades do que consegue concluir.",
    "healthyPotential": "Inovação, solução alternativa e expressão original."
  },
  {
    "key": "estabilidade_emocional",
    "label": "Estabilidade emocional",
    "definition": "Capacidade de manter equilíbrio interno diante de frustração, incerteza e crítica.",
    "high": "Mantém funcionamento mesmo sob frustração ou pressão.",
    "low": "Pode sentir oscilações mais fortes diante de tensão ou crítica.",
    "excessRisk": "Pode parecer distante ou demorar a reconhecer impactos emocionais.",
    "healthyPotential": "Regulação, calma e continuidade."
  },
  {
    "key": "ambicao",
    "label": "Ambição",
    "definition": "Desejo de crescer, conquistar, melhorar desempenho ou ampliar impacto.",
    "high": "Busca progresso, superação e objetivos maiores.",
    "low": "Pode priorizar equilíbrio, simplicidade ou estabilidade.",
    "excessRisk": "Pode virar cobrança constante ou dificuldade de descansar.",
    "healthyPotential": "Crescimento, avanço e energia de realização."
  },
  {
    "key": "cooperacao",
    "label": "Cooperação",
    "definition": "Facilidade para colaborar, dividir responsabilidade e construir com outras pessoas.",
    "high": "Gosta de somar, ouvir, combinar e construir em conjunto.",
    "low": "Pode preferir autonomia, decisões individuais ou menor dependência grupal.",
    "excessRisk": "Pode ceder demais para preservar acordo.",
    "healthyPotential": "Trabalho conjunto, confiança e reciprocidade."
  },
  {
    "key": "busca_controle",
    "label": "Busca de controle",
    "definition": "Necessidade de acompanhar, dirigir, prever ou regular situações e resultados.",
    "high": "Prefere acompanhar detalhes, reduzir risco e manter direção.",
    "low": "Tolera incerteza, delega e aceita processos mais abertos.",
    "excessRisk": "Pode virar microgestão, ansiedade por previsão ou rigidez.",
    "healthyPotential": "Gestão, responsabilidade e prevenção de problemas."
  },
  {
    "key": "flexibilidade",
    "label": "Flexibilidade",
    "definition": "Capacidade de mudar de rota, adaptar plano e aceitar ajustes.",
    "high": "Adapta-se a mudanças, revisa planos e aceita alternativas.",
    "low": "Pode preferir continuidade, previsibilidade e métodos consistentes.",
    "excessRisk": "Pode perder firmeza, foco ou compromisso com decisões.",
    "healthyPotential": "Adaptação, leveza e resposta ao contexto."
  },
  {
    "key": "introspeccao",
    "label": "Introspecção",
    "definition": "Tendência a refletir, observar, analisar a si mesmo e buscar compreensão interna.",
    "high": "Pensa antes de agir e busca entender motivações e padrões.",
    "low": "Pode preferir ação, conversa ou solução externa rápida.",
    "excessRisk": "Pode pensar demais e agir tarde.",
    "healthyPotential": "Autoconhecimento, prudência e leitura de contexto."
  },
  {
    "key": "idealismo",
    "label": "Idealismo",
    "definition": "Orientação por valores, princípios, justiça, coerência e propósito.",
    "high": "Procura coerência entre escolhas, valores e impacto.",
    "low": "Pode priorizar praticidade, adaptação ou resultado imediato.",
    "excessRisk": "Pode exigir pureza impossível de si, dos outros ou do mundo.",
    "healthyPotential": "Ética, sentido e direção por valores."
  },
  {
    "key": "execucao",
    "label": "Execução",
    "definition": "Capacidade de transformar intenção em ação, entrega e continuidade.",
    "high": "Consegue iniciar, manter ritmo e entregar resultados.",
    "low": "Pode permanecer mais tempo na ideia, análise ou intenção.",
    "excessRisk": "Pode agir rápido demais sem escuta ou reflexão suficiente.",
    "healthyPotential": "Concretização, responsabilidade e avanço real."
  }
];

const blocks = [
  {
    "id": 1,
    "title": "Energia e comportamento geral",
    "description": "Mede rotina, novidade, energia social, solidão, previsibilidade, improviso, organização, curiosidade, ritmo pessoal e adaptação."
  },
  {
    "id": 2,
    "title": "Relações e convivência",
    "description": "Mede cooperação, cuidado, limites, confiança, autonomia, comunicação, sensibilidade e vínculo."
  },
  {
    "id": 3,
    "title": "Decisão, trabalho e ação",
    "description": "Mede execução, ambição, planejamento, risco, liderança, pragmatismo, reconhecimento e consistência."
  },
  {
    "id": 4,
    "title": "Pressão, conflito e defesa",
    "description": "Mede reação a crítica, frustração, injustiça, tensão, controle, confronto, negociação e resiliência."
  },
  {
    "id": 5,
    "title": "Valores, identidade e futuro",
    "description": "Mede propósito, tradição, liberdade, pertencimento, mudança, legado, segurança, idealismo e adaptação."
  }
];

const questions = [
  {
    "id": 1,
    "block": 1,
    "text": "Gosto de experimentar formas novas de fazer as coisas quando há espaço para isso.",
    "weights": {
      "abertura_novidades": 1.2,
      "criatividade": 0.8,
      "flexibilidade": 0.6
    }
  },
  {
    "id": 2,
    "block": 1,
    "text": "Sinto mais confiança quando tenho uma rotina minimamente organizada.",
    "weights": {
      "organizacao": 1.2,
      "busca_seguranca": 0.8,
      "busca_controle": 0.5
    }
  },
  {
    "id": 3,
    "block": 1,
    "text": "Ambientes com muitas conversas e pessoas costumam me dar energia.",
    "weights": {
      "energia_social": 1.3,
      "cooperacao": 0.4,
      "busca_reconhecimento": 0.3
    }
  },
  {
    "id": 4,
    "block": 1,
    "text": "Preciso de momentos de silêncio ou privacidade para me reorganizar.",
    "weights": {
      "introspeccao": 1.0,
      "autonomia": 0.8,
      "energia_social": -0.5
    }
  },
  {
    "id": 5,
    "block": 1,
    "text": "Mudanças inesperadas costumam me deixar desconfortável no começo.",
    "weights": {
      "busca_seguranca": 1.0,
      "busca_controle": 0.7,
      "flexibilidade": -0.7,
      "estabilidade_emocional": -0.4
    }
  },
  {
    "id": 6,
    "block": 1,
    "text": "Consigo me adaptar quando um plano muda no meio do caminho.",
    "weights": {
      "flexibilidade": 1.2,
      "estabilidade_emocional": 0.6,
      "abertura_novidades": 0.5
    }
  },
  {
    "id": 7,
    "block": 1,
    "text": "Tenho facilidade para perceber bagunça, falhas ou detalhes fora do lugar.",
    "weights": {
      "organizacao": 1.0,
      "busca_controle": 0.7,
      "sensibilidade_emocional": 0.4
    }
  },
  {
    "id": 8,
    "block": 1,
    "text": "Tenho curiosidade por assuntos diferentes dos que fazem parte da minha rotina.",
    "weights": {
      "abertura_novidades": 1.2,
      "criatividade": 0.6,
      "introspeccao": 0.4
    }
  },
  {
    "id": 9,
    "block": 1,
    "text": "Quando estou cansado, prefiro reduzir estímulos e simplificar o ambiente.",
    "weights": {
      "introspeccao": 0.8,
      "busca_seguranca": 0.6,
      "energia_social": -0.4
    }
  },
  {
    "id": 10,
    "block": 1,
    "text": "Tenho facilidade para começar o dia mesmo sem tudo estar perfeitamente definido.",
    "weights": {
      "flexibilidade": 0.9,
      "execucao": 0.7,
      "busca_controle": -0.5
    }
  },
  {
    "id": 11,
    "block": 2,
    "text": "Quando alguém próximo precisa de ajuda, minha tendência é tentar contribuir.",
    "weights": {
      "cuidado_outros": 1.2,
      "cooperacao": 0.8,
      "sensibilidade_emocional": 0.5
    }
  },
  {
    "id": 12,
    "block": 2,
    "text": "Consigo dizer não quando algo ultrapassa meus limites.",
    "weights": {
      "assertividade": 1.1,
      "autonomia": 0.8,
      "cooperacao": -0.2
    }
  },
  {
    "id": 13,
    "block": 2,
    "text": "Demoro para confiar totalmente em pessoas novas.",
    "weights": {
      "busca_seguranca": 0.9,
      "introspeccao": 0.5,
      "cooperacao": -0.3
    }
  },
  {
    "id": 14,
    "block": 2,
    "text": "Em convivência, valorizo clareza, respeito e combinados justos.",
    "weights": {
      "cooperacao": 0.8,
      "idealismo": 0.7,
      "busca_seguranca": 0.5
    }
  },
  {
    "id": 15,
    "block": 2,
    "text": "Tenho facilidade para trabalhar em grupo quando há objetivo claro.",
    "weights": {
      "cooperacao": 1.1,
      "pragmatismo": 0.5,
      "energia_social": 0.4
    }
  },
  {
    "id": 16,
    "block": 2,
    "text": "Prefiro tentar resolver meus problemas sozinho antes de pedir ajuda.",
    "weights": {
      "autonomia": 1.1,
      "assertividade": 0.4,
      "cooperacao": -0.5
    }
  },
  {
    "id": 17,
    "block": 2,
    "text": "Costumo considerar o impacto das minhas escolhas sobre outras pessoas.",
    "weights": {
      "cuidado_outros": 1.0,
      "cooperacao": 0.7,
      "idealismo": 0.5
    }
  },
  {
    "id": 18,
    "block": 2,
    "text": "Consigo falar sobre uma necessidade pessoal sem sentir que estou incomodando.",
    "weights": {
      "assertividade": 0.8,
      "estabilidade_emocional": 0.6,
      "autonomia": 0.4
    }
  },
  {
    "id": 19,
    "block": 2,
    "text": "O clima emocional de um ambiente costuma afetar meu comportamento.",
    "weights": {
      "sensibilidade_emocional": 1.2,
      "estabilidade_emocional": -0.4,
      "cuidado_outros": 0.4
    }
  },
  {
    "id": 20,
    "block": 2,
    "text": "Gosto de relações em que cada pessoa mantém sua individualidade.",
    "weights": {
      "autonomia": 1.0,
      "cooperacao": 0.4,
      "busca_controle": -0.3
    }
  },
  {
    "id": 21,
    "block": 3,
    "text": "Quando tenho uma meta, gosto de transformá-la em passos práticos.",
    "weights": {
      "pragmatismo": 1.2,
      "organizacao": 0.8,
      "execucao": 0.8
    }
  },
  {
    "id": 22,
    "block": 3,
    "text": "Costumo assumir a frente quando percebo que ninguém está conduzindo a situação.",
    "weights": {
      "assertividade": 1.0,
      "ambicao": 0.8,
      "busca_controle": 0.5
    }
  },
  {
    "id": 23,
    "block": 3,
    "text": "Prefiro pensar com calma antes de tomar decisões importantes.",
    "weights": {
      "introspeccao": 0.9,
      "pragmatismo": 0.6,
      "busca_seguranca": 0.4
    }
  },
  {
    "id": 24,
    "block": 3,
    "text": "Aceito correr riscos quando vejo uma possibilidade concreta de crescimento.",
    "weights": {
      "ambicao": 1.0,
      "abertura_novidades": 0.7,
      "flexibilidade": 0.5,
      "busca_seguranca": -0.4
    }
  },
  {
    "id": 25,
    "block": 3,
    "text": "Gosto de ver resultados concretos do meu esforço.",
    "weights": {
      "execucao": 1.1,
      "ambicao": 0.7,
      "busca_reconhecimento": 0.5
    }
  },
  {
    "id": 26,
    "block": 3,
    "text": "Quando uma estratégia falha, consigo ajustar o caminho sem abandonar o objetivo.",
    "weights": {
      "flexibilidade": 0.9,
      "execucao": 0.8,
      "estabilidade_emocional": 0.6
    }
  },
  {
    "id": 27,
    "block": 3,
    "text": "Fico incomodado quando pessoas não cumprem responsabilidades assumidas.",
    "weights": {
      "idealismo": 0.7,
      "organizacao": 0.6,
      "busca_controle": 0.5,
      "tolerancia_conflito": -0.2
    }
  },
  {
    "id": 28,
    "block": 3,
    "text": "Gosto de encontrar soluções diferentes para problemas comuns.",
    "weights": {
      "criatividade": 1.2,
      "abertura_novidades": 0.7,
      "pragmatismo": 0.5
    }
  },
  {
    "id": 29,
    "block": 3,
    "text": "Reconhecimento pelo meu esforço costuma me motivar.",
    "weights": {
      "busca_reconhecimento": 1.2,
      "ambicao": 0.5,
      "energia_social": 0.2
    }
  },
  {
    "id": 30,
    "block": 3,
    "text": "Prefiro consistência a grandes impulsos sem continuidade.",
    "weights": {
      "organizacao": 0.8,
      "execucao": 0.9,
      "busca_seguranca": 0.5,
      "abertura_novidades": -0.2
    }
  },
  {
    "id": 31,
    "block": 4,
    "text": "Críticas duras costumam mexer comigo, mesmo quando tento manter a calma.",
    "weights": {
      "sensibilidade_emocional": 1.0,
      "estabilidade_emocional": -0.6,
      "busca_reconhecimento": 0.4
    }
  },
  {
    "id": 32,
    "block": 4,
    "text": "Quando há tensão, tento resolver antes que o problema cresça.",
    "weights": {
      "pragmatismo": 0.8,
      "tolerancia_conflito": 0.7,
      "execucao": 0.5
    }
  },
  {
    "id": 33,
    "block": 4,
    "text": "Tenho dificuldade de ficar calado quando percebo algo injusto.",
    "weights": {
      "idealismo": 1.0,
      "assertividade": 0.7,
      "tolerancia_conflito": 0.4
    }
  },
  {
    "id": 34,
    "block": 4,
    "text": "Sob pressão, tento controlar o máximo possível da situação.",
    "weights": {
      "busca_controle": 1.2,
      "busca_seguranca": 0.6,
      "flexibilidade": -0.4
    }
  },
  {
    "id": 35,
    "block": 4,
    "text": "Quando estou estressado, posso me afastar para pensar melhor.",
    "weights": {
      "introspeccao": 0.8,
      "autonomia": 0.6,
      "energia_social": -0.3
    }
  },
  {
    "id": 36,
    "block": 4,
    "text": "Consigo pedir desculpas quando percebo que errei.",
    "weights": {
      "cooperacao": 0.8,
      "estabilidade_emocional": 0.6,
      "assertividade": 0.3
    }
  },
  {
    "id": 37,
    "block": 4,
    "text": "Desorganização, atraso ou falta de clareza tendem a me irritar.",
    "weights": {
      "organizacao": 0.7,
      "busca_controle": 0.7,
      "tolerancia_conflito": -0.4
    }
  },
  {
    "id": 38,
    "block": 4,
    "text": "Em discussões, tento entender o ponto de vista da outra pessoa.",
    "weights": {
      "cooperacao": 0.9,
      "cuidado_outros": 0.6,
      "tolerancia_conflito": 0.5
    }
  },
  {
    "id": 39,
    "block": 4,
    "text": "Depois de um problema, costumo me recuperar e seguir em frente.",
    "weights": {
      "estabilidade_emocional": 1.1,
      "execucao": 0.6,
      "flexibilidade": 0.4
    }
  },
  {
    "id": 40,
    "block": 4,
    "text": "Quando algo dá errado, minha primeira reação é procurar uma solução prática.",
    "weights": {
      "pragmatismo": 1.1,
      "execucao": 0.7,
      "sensibilidade_emocional": -0.2
    }
  },
  {
    "id": 41,
    "block": 5,
    "text": "Gosto de sentir que minhas escolhas têm alguma direção ou propósito.",
    "weights": {
      "idealismo": 0.9,
      "ambicao": 0.5,
      "introspeccao": 0.5
    }
  },
  {
    "id": 42,
    "block": 5,
    "text": "Valorizo liberdade para escolher meu próprio caminho.",
    "weights": {
      "autonomia": 1.0,
      "abertura_novidades": 0.6,
      "assertividade": 0.4
    }
  },
  {
    "id": 43,
    "block": 5,
    "text": "Tradições, raízes ou referências familiares têm importância para mim.",
    "weights": {
      "busca_seguranca": 0.8,
      "cuidado_outros": 0.5,
      "idealismo": 0.4
    }
  },
  {
    "id": 44,
    "block": 5,
    "text": "Quero contribuir de alguma forma para algo além dos meus interesses imediatos.",
    "weights": {
      "idealismo": 1.0,
      "cuidado_outros": 0.7,
      "cooperacao": 0.5
    }
  },
  {
    "id": 45,
    "block": 5,
    "text": "Aprender coisas novas é uma parte importante de uma vida interessante.",
    "weights": {
      "abertura_novidades": 1.0,
      "criatividade": 0.5,
      "introspeccao": 0.4
    }
  },
  {
    "id": 46,
    "block": 5,
    "text": "Prefiro uma vida previsível e segura a uma vida cheia de mudanças.",
    "weights": {
      "busca_seguranca": 1.1,
      "organizacao": 0.4,
      "abertura_novidades": -0.6,
      "flexibilidade": -0.5
    }
  },
  {
    "id": 47,
    "block": 5,
    "text": "Tenho vontade de construir resultados que permaneçam ao longo do tempo.",
    "weights": {
      "execucao": 0.9,
      "ambicao": 0.7,
      "organizacao": 0.5
    }
  },
  {
    "id": 48,
    "block": 5,
    "text": "Sinto necessidade de pertencer a grupos, comunidades ou relações significativas.",
    "weights": {
      "cooperacao": 0.8,
      "energia_social": 0.5,
      "busca_seguranca": 0.4
    }
  },
  {
    "id": 49,
    "block": 5,
    "text": "Procuro agir de acordo com meus valores, mesmo quando isso exige esforço.",
    "weights": {
      "idealismo": 1.1,
      "assertividade": 0.5,
      "execucao": 0.4
    }
  },
  {
    "id": 50,
    "block": 5,
    "text": "Consigo mudar minha opinião quando encontro bons motivos para isso.",
    "weights": {
      "flexibilidade": 1.0,
      "abertura_novidades": 0.7,
      "busca_controle": -0.3
    }
  }
];

const archetypes = [
  {
    "id": "ORG01",
    "name": "O Organizador Confiável",
    "family": "Organizadores",
    "summary": "Perfil que mantém compromissos e dá previsibilidade ao grupo.",
    "description": "Valoriza constância, combinados claros e entrega responsável.",
    "centralDesire": "criar ordem suficiente para que a vida funcione com menos desperdício; em especial, clareza antes de agir.",
    "centralFear": "ver energia, tempo ou responsabilidade se perderem por falta de clareza; em especial, ficar sobrecarregado por ser sempre a pessoa confiável.",
    "traits": [
      "Execução",
      "Organização"
    ],
    "strengths": [
      "Usa execução como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver flexibilidade sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 5,
      "organizacao": 9,
      "energia_social": 5,
      "sensibilidade_emocional": 5,
      "autonomia": 5,
      "busca_seguranca": 7,
      "busca_reconhecimento": 5,
      "cuidado_outros": 5,
      "assertividade": 5,
      "tolerancia_conflito": 5,
      "pragmatismo": 7,
      "criatividade": 5,
      "estabilidade_emocional": 7,
      "ambicao": 5,
      "cooperacao": 5,
      "busca_controle": 6,
      "flexibilidade": 4,
      "introspeccao": 5,
      "idealismo": 5,
      "execucao": 8
    },
    "shadowDimensions": [
      "execucao",
      "organizacao"
    ],
    "growthDimensions": [
      "autonomia",
      "flexibilidade"
    ]
  },
  {
    "id": "ORG02",
    "name": "A Estrategista de Rotina",
    "family": "Organizadores",
    "summary": "Perfil que transforma rotina em estrutura de avanço.",
    "description": "Usa repetição, método e prioridade para reduzir ruído e ganhar consistência.",
    "centralDesire": "criar ordem suficiente para que a vida funcione com menos desperdício; em especial, método que simplifique a vida.",
    "centralFear": "ver energia, tempo ou responsabilidade se perderem por falta de clareza; em especial, perder ritmo por excesso de improviso.",
    "traits": [
      "Organização",
      "Pragmatismo"
    ],
    "strengths": [
      "Usa pragmatismo como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver abertura a novidades sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 4,
      "organizacao": 9,
      "energia_social": 5,
      "sensibilidade_emocional": 5,
      "autonomia": 5,
      "busca_seguranca": 7,
      "busca_reconhecimento": 5,
      "cuidado_outros": 5,
      "assertividade": 5,
      "tolerancia_conflito": 5,
      "pragmatismo": 8,
      "criatividade": 5,
      "estabilidade_emocional": 5,
      "ambicao": 5,
      "cooperacao": 5,
      "busca_controle": 7,
      "flexibilidade": 5,
      "introspeccao": 5,
      "idealismo": 5,
      "execucao": 8
    },
    "shadowDimensions": [
      "organizacao",
      "pragmatismo"
    ],
    "growthDimensions": [
      "abertura_novidades",
      "flexibilidade"
    ]
  },
  {
    "id": "ORG03",
    "name": "O Executor Direto",
    "family": "Organizadores",
    "summary": "Perfil que prefere ação clara a excesso de discussão.",
    "description": "Vai ao ponto, busca entrega e tende a cortar desvios quando há trabalho a fazer.",
    "centralDesire": "criar ordem suficiente para que a vida funcione com menos desperdício; em especial, resultado visível.",
    "centralFear": "ver energia, tempo ou responsabilidade se perderem por falta de clareza; em especial, ficar preso em conversa sem conclusão.",
    "traits": [
      "Execução",
      "Pragmatismo"
    ],
    "strengths": [
      "Usa pragmatismo como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver sensibilidade emocional sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 5,
      "organizacao": 8,
      "energia_social": 5,
      "sensibilidade_emocional": 4,
      "autonomia": 5,
      "busca_seguranca": 7,
      "busca_reconhecimento": 5,
      "cuidado_outros": 5,
      "assertividade": 7,
      "tolerancia_conflito": 5,
      "pragmatismo": 8,
      "criatividade": 5,
      "estabilidade_emocional": 5,
      "ambicao": 5,
      "cooperacao": 5,
      "busca_controle": 6,
      "flexibilidade": 5,
      "introspeccao": 5,
      "idealismo": 5,
      "execucao": 9
    },
    "shadowDimensions": [
      "execucao",
      "pragmatismo"
    ],
    "growthDimensions": [
      "cuidado_outros",
      "sensibilidade_emocional"
    ]
  },
  {
    "id": "ORG04",
    "name": "A Guardiã de Processo",
    "family": "Organizadores",
    "summary": "Perfil que protege qualidade por meio de etapas bem definidas.",
    "description": "Acompanha detalhes e acredita que bons processos evitam problemas previsíveis.",
    "centralDesire": "criar ordem suficiente para que a vida funcione com menos desperdício; em especial, qualidade consistente.",
    "centralFear": "ver energia, tempo ou responsabilidade se perderem por falta de clareza; em especial, ser responsabilizada por falhas evitáveis.",
    "traits": [
      "Busca de controle",
      "Organização"
    ],
    "strengths": [
      "Usa busca de controle como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver tolerância ao conflito sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 5,
      "organizacao": 9,
      "energia_social": 5,
      "sensibilidade_emocional": 5,
      "autonomia": 5,
      "busca_seguranca": 7,
      "busca_reconhecimento": 5,
      "cuidado_outros": 5,
      "assertividade": 5,
      "tolerancia_conflito": 5,
      "pragmatismo": 7,
      "criatividade": 5,
      "estabilidade_emocional": 5,
      "ambicao": 5,
      "cooperacao": 5,
      "busca_controle": 8,
      "flexibilidade": 3,
      "introspeccao": 5,
      "idealismo": 5,
      "execucao": 8
    },
    "shadowDimensions": [
      "busca_controle",
      "organizacao"
    ],
    "growthDimensions": [
      "flexibilidade",
      "tolerancia_conflito"
    ]
  },
  {
    "id": "ORG05",
    "name": "O Planejador Sereno",
    "family": "Organizadores",
    "summary": "Perfil que organiza sem perder a calma.",
    "description": "Busca preparação e estabilidade, mas com postura tranquila e cuidadosa.",
    "centralDesire": "criar ordem suficiente para que a vida funcione com menos desperdício; em especial, previsibilidade sem tensão desnecessária.",
    "centralFear": "ver energia, tempo ou responsabilidade se perderem por falta de clareza; em especial, ser empurrado para decisões apressadas.",
    "traits": [
      "Estabilidade emocional",
      "Organização"
    ],
    "strengths": [
      "Usa estabilidade emocional como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver abertura a novidades sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 5,
      "organizacao": 8,
      "energia_social": 5,
      "sensibilidade_emocional": 5,
      "autonomia": 5,
      "busca_seguranca": 7,
      "busca_reconhecimento": 5,
      "cuidado_outros": 5,
      "assertividade": 5,
      "tolerancia_conflito": 5,
      "pragmatismo": 7,
      "criatividade": 5,
      "estabilidade_emocional": 8,
      "ambicao": 4,
      "cooperacao": 5,
      "busca_controle": 6,
      "flexibilidade": 5,
      "introspeccao": 5,
      "idealismo": 5,
      "execucao": 8
    },
    "shadowDimensions": [
      "estabilidade_emocional",
      "organizacao"
    ],
    "growthDimensions": [
      "abertura_novidades",
      "ambicao"
    ]
  },
  {
    "id": "ORG06",
    "name": "A Administradora Prática",
    "family": "Organizadores",
    "summary": "Perfil que resolve o que precisa ser resolvido.",
    "description": "Tem senso de realidade, sabe priorizar e tende a preferir soluções simples e funcionais.",
    "centralDesire": "criar ordem suficiente para que a vida funcione com menos desperdício; em especial, eficiência útil.",
    "centralFear": "ver energia, tempo ou responsabilidade se perderem por falta de clareza; em especial, gastar energia com complicação evitável.",
    "traits": [
      "Execução",
      "Pragmatismo"
    ],
    "strengths": [
      "Usa pragmatismo como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver abertura a novidades sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 5,
      "organizacao": 7,
      "energia_social": 5,
      "sensibilidade_emocional": 5,
      "autonomia": 5,
      "busca_seguranca": 7,
      "busca_reconhecimento": 5,
      "cuidado_outros": 5,
      "assertividade": 5,
      "tolerancia_conflito": 5,
      "pragmatismo": 9,
      "criatividade": 4,
      "estabilidade_emocional": 5,
      "ambicao": 5,
      "cooperacao": 5,
      "busca_controle": 6,
      "flexibilidade": 5,
      "introspeccao": 5,
      "idealismo": 5,
      "execucao": 8
    },
    "shadowDimensions": [
      "execucao",
      "pragmatismo"
    ],
    "growthDimensions": [
      "abertura_novidades",
      "criatividade"
    ]
  },
  {
    "id": "ORG07",
    "name": "O Coordenador Silencioso",
    "family": "Organizadores",
    "summary": "Perfil que organiza sem precisar ocupar o centro.",
    "description": "Contribui pela estrutura, pela observação e por decisões discretas, porém consistentes.",
    "centralDesire": "criar ordem suficiente para que a vida funcione com menos desperdício; em especial, funcionar bem sem exposição excessiva.",
    "centralFear": "ver energia, tempo ou responsabilidade se perderem por falta de clareza; em especial, ser forçado a se promover para ser reconhecido.",
    "traits": [
      "Introspecção",
      "Organização"
    ],
    "strengths": [
      "Usa introspecção como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver energia social sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 5,
      "organizacao": 8,
      "energia_social": 3,
      "sensibilidade_emocional": 5,
      "autonomia": 5,
      "busca_seguranca": 7,
      "busca_reconhecimento": 5,
      "cuidado_outros": 5,
      "assertividade": 5,
      "tolerancia_conflito": 5,
      "pragmatismo": 7,
      "criatividade": 5,
      "estabilidade_emocional": 5,
      "ambicao": 5,
      "cooperacao": 5,
      "busca_controle": 6,
      "flexibilidade": 5,
      "introspeccao": 7,
      "idealismo": 5,
      "execucao": 7
    },
    "shadowDimensions": [
      "introspeccao",
      "organizacao"
    ],
    "growthDimensions": [
      "busca_reconhecimento",
      "energia_social"
    ]
  },
  {
    "id": "ORG08",
    "name": "A Construtora Constante",
    "family": "Organizadores",
    "summary": "Perfil que cresce por continuidade e paciência.",
    "description": "Prefere avanços sustentáveis a grandes impulsos e valoriza construção de longo prazo.",
    "centralDesire": "criar ordem suficiente para que a vida funcione com menos desperdício; em especial, progresso sólido.",
    "centralFear": "ver energia, tempo ou responsabilidade se perderem por falta de clareza; em especial, perder tudo por pressa ou desorganização.",
    "traits": [
      "Execução",
      "Organização"
    ],
    "strengths": [
      "Usa organização como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver abertura a novidades sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 5,
      "organizacao": 8,
      "energia_social": 5,
      "sensibilidade_emocional": 5,
      "autonomia": 5,
      "busca_seguranca": 7,
      "busca_reconhecimento": 5,
      "cuidado_outros": 5,
      "assertividade": 5,
      "tolerancia_conflito": 5,
      "pragmatismo": 7,
      "criatividade": 5,
      "estabilidade_emocional": 5,
      "ambicao": 6,
      "cooperacao": 5,
      "busca_controle": 6,
      "flexibilidade": 4,
      "introspeccao": 5,
      "idealismo": 5,
      "execucao": 9
    },
    "shadowDimensions": [
      "execucao",
      "organizacao"
    ],
    "growthDimensions": [
      "abertura_novidades",
      "flexibilidade"
    ]
  },
  {
    "id": "ORG09",
    "name": "O Realista de Agenda",
    "family": "Organizadores",
    "summary": "Perfil que protege tempo, prioridade e limite.",
    "description": "Tem boa leitura de recursos, prazos e capacidade real, evitando promessas vagas.",
    "centralDesire": "criar ordem suficiente para que a vida funcione com menos desperdício; em especial, usar bem o próprio tempo.",
    "centralFear": "ver energia, tempo ou responsabilidade se perderem por falta de clareza; em especial, ser arrastado por demandas sem prioridade.",
    "traits": [
      "Organização",
      "Pragmatismo"
    ],
    "strengths": [
      "Usa pragmatismo como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver cooperação sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 5,
      "organizacao": 8,
      "energia_social": 5,
      "sensibilidade_emocional": 5,
      "autonomia": 5,
      "busca_seguranca": 7,
      "busca_reconhecimento": 5,
      "cuidado_outros": 5,
      "assertividade": 6,
      "tolerancia_conflito": 5,
      "pragmatismo": 8,
      "criatividade": 5,
      "estabilidade_emocional": 5,
      "ambicao": 5,
      "cooperacao": 4,
      "busca_controle": 6,
      "flexibilidade": 5,
      "introspeccao": 5,
      "idealismo": 5,
      "execucao": 8
    },
    "shadowDimensions": [
      "organizacao",
      "pragmatismo"
    ],
    "growthDimensions": [
      "cooperacao",
      "cuidado_outros"
    ]
  },
  {
    "id": "ORG10",
    "name": "A Curadora de Detalhes",
    "family": "Organizadores",
    "summary": "Perfil que percebe pequenas falhas antes que virem problemas.",
    "description": "Cuida de acabamento, consistência e qualidade, especialmente quando detalhes importam.",
    "centralDesire": "criar ordem suficiente para que a vida funcione com menos desperdício; em especial, precisão e acabamento.",
    "centralFear": "ver energia, tempo ou responsabilidade se perderem por falta de clareza; em especial, ver descuido comprometer o todo.",
    "traits": [
      "Organização",
      "Sensibilidade emocional"
    ],
    "strengths": [
      "Usa sensibilidade emocional como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver tolerância ao conflito sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 5,
      "organizacao": 9,
      "energia_social": 5,
      "sensibilidade_emocional": 6,
      "autonomia": 5,
      "busca_seguranca": 7,
      "busca_reconhecimento": 5,
      "cuidado_outros": 5,
      "assertividade": 5,
      "tolerancia_conflito": 4,
      "pragmatismo": 7,
      "criatividade": 5,
      "estabilidade_emocional": 5,
      "ambicao": 5,
      "cooperacao": 5,
      "busca_controle": 7,
      "flexibilidade": 5,
      "introspeccao": 5,
      "idealismo": 5,
      "execucao": 8
    },
    "shadowDimensions": [
      "organizacao",
      "sensibilidade_emocional"
    ],
    "growthDimensions": [
      "flexibilidade",
      "tolerancia_conflito"
    ]
  },
  {
    "id": "EXP01",
    "name": "O Explorador Adaptável",
    "family": "Exploradores",
    "summary": "Perfil que muda de rota sem perder movimento.",
    "description": "Tolera novidade e aprende enquanto caminha, preferindo testar a esperar garantias.",
    "centralDesire": "manter liberdade de movimento, escolha e descoberta; em especial, liberdade com aprendizado.",
    "centralFear": "ficar preso a rotinas ou papéis que reduzam possibilidades; em especial, ficar imobilizado por excesso de regra.",
    "traits": [
      "Abertura a novidades",
      "Flexibilidade"
    ],
    "strengths": [
      "Usa abertura a novidades como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver execução sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 9,
      "organizacao": 4,
      "energia_social": 5,
      "sensibilidade_emocional": 5,
      "autonomia": 7,
      "busca_seguranca": 3,
      "busca_reconhecimento": 5,
      "cuidado_outros": 5,
      "assertividade": 5,
      "tolerancia_conflito": 5,
      "pragmatismo": 5,
      "criatividade": 6,
      "estabilidade_emocional": 5,
      "ambicao": 5,
      "cooperacao": 5,
      "busca_controle": 5,
      "flexibilidade": 9,
      "introspeccao": 5,
      "idealismo": 5,
      "execucao": 5
    },
    "shadowDimensions": [
      "abertura_novidades",
      "flexibilidade"
    ],
    "growthDimensions": [
      "execucao",
      "organizacao"
    ]
  },
  {
    "id": "EXP02",
    "name": "A Viajante Prática",
    "family": "Exploradores",
    "summary": "Perfil que busca novidade com senso de realidade.",
    "description": "Gosta de explorar possibilidades, mas procura caminhos viáveis e úteis.",
    "centralDesire": "manter liberdade de movimento, escolha e descoberta; em especial, descobrir sem se perder.",
    "centralFear": "ficar preso a rotinas ou papéis que reduzam possibilidades; em especial, virar refém de rotina estreita.",
    "traits": [
      "Abertura a novidades",
      "Pragmatismo"
    ],
    "strengths": [
      "Usa abertura a novidades como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver busca de segurança sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 8,
      "organizacao": 5,
      "energia_social": 5,
      "sensibilidade_emocional": 5,
      "autonomia": 8,
      "busca_seguranca": 4,
      "busca_reconhecimento": 5,
      "cuidado_outros": 5,
      "assertividade": 5,
      "tolerancia_conflito": 5,
      "pragmatismo": 7,
      "criatividade": 6,
      "estabilidade_emocional": 5,
      "ambicao": 5,
      "cooperacao": 5,
      "busca_controle": 5,
      "flexibilidade": 8,
      "introspeccao": 5,
      "idealismo": 5,
      "execucao": 5
    },
    "shadowDimensions": [
      "abertura_novidades",
      "pragmatismo"
    ],
    "growthDimensions": [
      "busca_seguranca",
      "organizacao"
    ]
  },
  {
    "id": "EXP03",
    "name": "O Independente Livre",
    "family": "Exploradores",
    "summary": "Perfil que protege espaço próprio e escolha pessoal.",
    "description": "Valoriza autonomia e tende a se orientar por decisões próprias, não por expectativa externa.",
    "centralDesire": "manter liberdade de movimento, escolha e descoberta; em especial, autodireção.",
    "centralFear": "ficar preso a rotinas ou papéis que reduzam possibilidades; em especial, perder liberdade por dependência excessiva.",
    "traits": [
      "Assertividade",
      "Autonomia"
    ],
    "strengths": [
      "Usa assertividade como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver cooperação sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 8,
      "organizacao": 5,
      "energia_social": 5,
      "sensibilidade_emocional": 5,
      "autonomia": 9,
      "busca_seguranca": 3,
      "busca_reconhecimento": 5,
      "cuidado_outros": 5,
      "assertividade": 6,
      "tolerancia_conflito": 5,
      "pragmatismo": 5,
      "criatividade": 6,
      "estabilidade_emocional": 5,
      "ambicao": 5,
      "cooperacao": 4,
      "busca_controle": 5,
      "flexibilidade": 7,
      "introspeccao": 5,
      "idealismo": 5,
      "execucao": 5
    },
    "shadowDimensions": [
      "assertividade",
      "autonomia"
    ],
    "growthDimensions": [
      "cooperacao",
      "cuidado_outros"
    ]
  },
  {
    "id": "EXP04",
    "name": "A Experimentadora Curiosa",
    "family": "Exploradores",
    "summary": "Perfil que aprende testando caminhos novos.",
    "description": "Sente energia ao experimentar, comparar possibilidades e descobrir pelo uso.",
    "centralDesire": "manter liberdade de movimento, escolha e descoberta; em especial, variedade e aprendizado.",
    "centralFear": "ficar preso a rotinas ou papéis que reduzam possibilidades; em especial, ser limitada por respostas prontas.",
    "traits": [
      "Abertura a novidades",
      "Criatividade"
    ],
    "strengths": [
      "Usa abertura a novidades como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver busca de segurança sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 9,
      "organizacao": 5,
      "energia_social": 5,
      "sensibilidade_emocional": 5,
      "autonomia": 8,
      "busca_seguranca": 3,
      "busca_reconhecimento": 5,
      "cuidado_outros": 5,
      "assertividade": 5,
      "tolerancia_conflito": 5,
      "pragmatismo": 5,
      "criatividade": 8,
      "estabilidade_emocional": 5,
      "ambicao": 5,
      "cooperacao": 5,
      "busca_controle": 5,
      "flexibilidade": 7,
      "introspeccao": 5,
      "idealismo": 5,
      "execucao": 5
    },
    "shadowDimensions": [
      "abertura_novidades",
      "criatividade"
    ],
    "growthDimensions": [
      "busca_seguranca",
      "execucao"
    ]
  },
  {
    "id": "EXP05",
    "name": "O Improvisador Calmo",
    "family": "Exploradores",
    "summary": "Perfil que funciona bem sem plano perfeito.",
    "description": "Consegue agir em contextos abertos, mantendo flexibilidade e presença.",
    "centralDesire": "manter liberdade de movimento, escolha e descoberta; em especial, liberdade de ajuste.",
    "centralFear": "ficar preso a rotinas ou papéis que reduzam possibilidades; em especial, ser pressionado por controle excessivo.",
    "traits": [
      "Estabilidade emocional",
      "Flexibilidade"
    ],
    "strengths": [
      "Usa estabilidade emocional como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver busca de controle sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 8,
      "organizacao": 5,
      "energia_social": 5,
      "sensibilidade_emocional": 5,
      "autonomia": 6,
      "busca_seguranca": 3,
      "busca_reconhecimento": 5,
      "cuidado_outros": 5,
      "assertividade": 5,
      "tolerancia_conflito": 5,
      "pragmatismo": 5,
      "criatividade": 6,
      "estabilidade_emocional": 7,
      "ambicao": 5,
      "cooperacao": 5,
      "busca_controle": 3,
      "flexibilidade": 9,
      "introspeccao": 5,
      "idealismo": 5,
      "execucao": 5
    },
    "shadowDimensions": [
      "estabilidade_emocional",
      "flexibilidade"
    ],
    "growthDimensions": [
      "busca_controle",
      "organizacao"
    ]
  },
  {
    "id": "EXP06",
    "name": "A Buscadora de Horizontes",
    "family": "Exploradores",
    "summary": "Perfil que precisa sentir que ainda existe caminho.",
    "description": "Move-se por possibilidades, crescimento e ampliação de repertório.",
    "centralDesire": "manter liberdade de movimento, escolha e descoberta; em especial, horizonte aberto.",
    "centralFear": "ficar preso a rotinas ou papéis que reduzam possibilidades; em especial, sentir que a vida encolheu.",
    "traits": [
      "Abertura a novidades",
      "Autonomia"
    ],
    "strengths": [
      "Usa abertura a novidades como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver busca de segurança sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 8,
      "organizacao": 5,
      "energia_social": 5,
      "sensibilidade_emocional": 5,
      "autonomia": 8,
      "busca_seguranca": 4,
      "busca_reconhecimento": 5,
      "cuidado_outros": 5,
      "assertividade": 5,
      "tolerancia_conflito": 5,
      "pragmatismo": 5,
      "criatividade": 6,
      "estabilidade_emocional": 5,
      "ambicao": 6,
      "cooperacao": 5,
      "busca_controle": 5,
      "flexibilidade": 8,
      "introspeccao": 5,
      "idealismo": 5,
      "execucao": 5
    },
    "shadowDimensions": [
      "abertura_novidades",
      "autonomia"
    ],
    "growthDimensions": [
      "busca_seguranca",
      "cooperacao"
    ]
  },
  {
    "id": "EXP07",
    "name": "O Nômade Social",
    "family": "Exploradores",
    "summary": "Perfil que explora por meio de pessoas e ambientes.",
    "description": "Gosta de circular, conhecer gente e se adaptar ao clima de grupos variados.",
    "centralDesire": "manter liberdade de movimento, escolha e descoberta; em especial, experiências vivas.",
    "centralFear": "ficar preso a rotinas ou papéis que reduzam possibilidades; em especial, ficar preso a círculos estreitos.",
    "traits": [
      "Energia social",
      "Flexibilidade"
    ],
    "strengths": [
      "Usa energia social como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver introspecção sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 7,
      "organizacao": 5,
      "energia_social": 8,
      "sensibilidade_emocional": 5,
      "autonomia": 8,
      "busca_seguranca": 3,
      "busca_reconhecimento": 5,
      "cuidado_outros": 5,
      "assertividade": 5,
      "tolerancia_conflito": 5,
      "pragmatismo": 5,
      "criatividade": 6,
      "estabilidade_emocional": 5,
      "ambicao": 5,
      "cooperacao": 5,
      "busca_controle": 5,
      "flexibilidade": 8,
      "introspeccao": 4,
      "idealismo": 5,
      "execucao": 5
    },
    "shadowDimensions": [
      "energia_social",
      "flexibilidade"
    ],
    "growthDimensions": [
      "introspeccao",
      "organizacao"
    ]
  },
  {
    "id": "EXP08",
    "name": "A Pioneira Cautelosa",
    "family": "Exploradores",
    "summary": "Perfil que abre caminhos, mas observa riscos.",
    "description": "Tem interesse pelo novo, porém não abandona completamente prudência e proteção.",
    "centralDesire": "manter liberdade de movimento, escolha e descoberta; em especial, experimentar com cuidado.",
    "centralFear": "ficar preso a rotinas ou papéis que reduzam possibilidades; em especial, ser imprudente ou ficar estagnada.",
    "traits": [
      "Abertura a novidades",
      "Busca de segurança"
    ],
    "strengths": [
      "Usa busca de segurança como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver assertividade sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 8,
      "organizacao": 5,
      "energia_social": 5,
      "sensibilidade_emocional": 5,
      "autonomia": 8,
      "busca_seguranca": 6,
      "busca_reconhecimento": 5,
      "cuidado_outros": 5,
      "assertividade": 4,
      "tolerancia_conflito": 5,
      "pragmatismo": 5,
      "criatividade": 6,
      "estabilidade_emocional": 5,
      "ambicao": 5,
      "cooperacao": 5,
      "busca_controle": 5,
      "flexibilidade": 7,
      "introspeccao": 5,
      "idealismo": 5,
      "execucao": 5
    },
    "shadowDimensions": [
      "abertura_novidades",
      "busca_seguranca"
    ],
    "growthDimensions": [
      "assertividade",
      "execucao"
    ]
  },
  {
    "id": "EXP09",
    "name": "O Desbravador de Soluções",
    "family": "Exploradores",
    "summary": "Perfil que encontra alternativas onde outros veem bloqueio.",
    "description": "Usa criatividade e adaptação para resolver problemas em cenários incertos.",
    "centralDesire": "manter liberdade de movimento, escolha e descoberta; em especial, saída possível.",
    "centralFear": "ficar preso a rotinas ou papéis que reduzam possibilidades; em especial, aceitar limites cedo demais.",
    "traits": [
      "Criatividade",
      "Flexibilidade"
    ],
    "strengths": [
      "Usa criatividade como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver busca de controle sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 8,
      "organizacao": 4,
      "energia_social": 5,
      "sensibilidade_emocional": 5,
      "autonomia": 8,
      "busca_seguranca": 3,
      "busca_reconhecimento": 5,
      "cuidado_outros": 5,
      "assertividade": 5,
      "tolerancia_conflito": 5,
      "pragmatismo": 7,
      "criatividade": 8,
      "estabilidade_emocional": 5,
      "ambicao": 5,
      "cooperacao": 5,
      "busca_controle": 5,
      "flexibilidade": 8,
      "introspeccao": 5,
      "idealismo": 5,
      "execucao": 5
    },
    "shadowDimensions": [
      "criatividade",
      "flexibilidade"
    ],
    "growthDimensions": [
      "busca_controle",
      "organizacao"
    ]
  },
  {
    "id": "EXP10",
    "name": "A Libertária Responsável",
    "family": "Exploradores",
    "summary": "Perfil que quer autonomia sem abandonar consequência.",
    "description": "Busca liberdade, mas entende que escolhas criam impacto e responsabilidade.",
    "centralDesire": "manter liberdade de movimento, escolha e descoberta; em especial, liberdade madura.",
    "centralFear": "ficar preso a rotinas ou papéis que reduzam possibilidades; em especial, ser controlada ou irresponsável.",
    "traits": [
      "Autonomia",
      "Idealismo"
    ],
    "strengths": [
      "Usa idealismo como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver busca de segurança sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 8,
      "organizacao": 5,
      "energia_social": 5,
      "sensibilidade_emocional": 5,
      "autonomia": 8,
      "busca_seguranca": 3,
      "busca_reconhecimento": 3,
      "cuidado_outros": 5,
      "assertividade": 5,
      "tolerancia_conflito": 5,
      "pragmatismo": 5,
      "criatividade": 6,
      "estabilidade_emocional": 5,
      "ambicao": 5,
      "cooperacao": 5,
      "busca_controle": 5,
      "flexibilidade": 8,
      "introspeccao": 5,
      "idealismo": 6,
      "execucao": 6
    },
    "shadowDimensions": [
      "autonomia",
      "idealismo"
    ],
    "growthDimensions": [
      "busca_seguranca",
      "cooperacao"
    ]
  },
  {
    "id": "CUI01",
    "name": "A Cuidadora Prática",
    "family": "Cuidadores",
    "summary": "Perfil que ajuda com presença e solução concreta.",
    "description": "Percebe necessidades e tende a oferecer ajuda útil, não apenas intenção.",
    "centralDesire": "proteger pessoas, vínculos e necessidades humanas importantes; em especial, ser útil a quem precisa.",
    "centralFear": "falhar com quem precisa ou parecer indiferente diante de necessidades reais; em especial, não perceber uma necessidade importante.",
    "traits": [
      "Cuidado com os outros",
      "Pragmatismo"
    ],
    "strengths": [
      "Usa pragmatismo como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver assertividade sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 5,
      "organizacao": 5,
      "energia_social": 5,
      "sensibilidade_emocional": 7,
      "autonomia": 4,
      "busca_seguranca": 6,
      "busca_reconhecimento": 5,
      "cuidado_outros": 9,
      "assertividade": 5,
      "tolerancia_conflito": 5,
      "pragmatismo": 7,
      "criatividade": 5,
      "estabilidade_emocional": 5,
      "ambicao": 5,
      "cooperacao": 7,
      "busca_controle": 5,
      "flexibilidade": 5,
      "introspeccao": 5,
      "idealismo": 5,
      "execucao": 5
    },
    "shadowDimensions": [
      "cuidado_outros",
      "pragmatismo"
    ],
    "growthDimensions": [
      "assertividade",
      "autonomia"
    ]
  },
  {
    "id": "CUI02",
    "name": "O Protetor Reservado",
    "family": "Cuidadores",
    "summary": "Perfil que cuida sem precisar aparecer.",
    "description": "Mostra cuidado por ações consistentes, presença discreta e proteção silenciosa.",
    "centralDesire": "proteger pessoas, vínculos e necessidades humanas importantes; em especial, proteger com discrição.",
    "centralFear": "falhar com quem precisa ou parecer indiferente diante de necessidades reais; em especial, ser visto como distante quando está cuidando.",
    "traits": [
      "Busca de segurança",
      "Cuidado com os outros"
    ],
    "strengths": [
      "Usa busca de segurança como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver assertividade sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 5,
      "organizacao": 5,
      "energia_social": 3,
      "sensibilidade_emocional": 7,
      "autonomia": 5,
      "busca_seguranca": 7,
      "busca_reconhecimento": 5,
      "cuidado_outros": 8,
      "assertividade": 5,
      "tolerancia_conflito": 5,
      "pragmatismo": 5,
      "criatividade": 5,
      "estabilidade_emocional": 5,
      "ambicao": 5,
      "cooperacao": 7,
      "busca_controle": 5,
      "flexibilidade": 5,
      "introspeccao": 7,
      "idealismo": 5,
      "execucao": 5
    },
    "shadowDimensions": [
      "busca_seguranca",
      "cuidado_outros"
    ],
    "growthDimensions": [
      "assertividade",
      "energia_social"
    ]
  },
  {
    "id": "CUI03",
    "name": "A Conselheira Atenta",
    "family": "Cuidadores",
    "summary": "Perfil que escuta antes de orientar.",
    "description": "Tem sensibilidade para contexto humano e tende a apoiar pela escuta e pelo cuidado com palavras.",
    "centralDesire": "proteger pessoas, vínculos e necessidades humanas importantes; em especial, compreender para ajudar.",
    "centralFear": "falhar com quem precisa ou parecer indiferente diante de necessidades reais; em especial, dar conselho errado por ouvir pouco.",
    "traits": [
      "Cuidado com os outros",
      "Sensibilidade emocional"
    ],
    "strengths": [
      "Usa sensibilidade emocional como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver assertividade sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 5,
      "organizacao": 5,
      "energia_social": 5,
      "sensibilidade_emocional": 9,
      "autonomia": 5,
      "busca_seguranca": 6,
      "busca_reconhecimento": 5,
      "cuidado_outros": 8,
      "assertividade": 5,
      "tolerancia_conflito": 5,
      "pragmatismo": 5,
      "criatividade": 5,
      "estabilidade_emocional": 5,
      "ambicao": 5,
      "cooperacao": 7,
      "busca_controle": 5,
      "flexibilidade": 5,
      "introspeccao": 5,
      "idealismo": 5,
      "execucao": 4
    },
    "shadowDimensions": [
      "cuidado_outros",
      "sensibilidade_emocional"
    ],
    "growthDimensions": [
      "assertividade",
      "execucao"
    ]
  },
  {
    "id": "CUI04",
    "name": "O Apoiador Leal",
    "family": "Cuidadores",
    "summary": "Perfil que sustenta vínculos com presença constante.",
    "description": "Valoriza confiança, continuidade e cuidado ao longo do tempo.",
    "centralDesire": "proteger pessoas, vínculos e necessidades humanas importantes; em especial, ser presença confiável.",
    "centralFear": "falhar com quem precisa ou parecer indiferente diante de necessidades reais; em especial, ser trocado apesar da dedicação.",
    "traits": [
      "Cooperação",
      "Cuidado com os outros"
    ],
    "strengths": [
      "Usa cooperação como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver assertividade sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 5,
      "organizacao": 5,
      "energia_social": 5,
      "sensibilidade_emocional": 7,
      "autonomia": 3,
      "busca_seguranca": 7,
      "busca_reconhecimento": 5,
      "cuidado_outros": 8,
      "assertividade": 5,
      "tolerancia_conflito": 5,
      "pragmatismo": 5,
      "criatividade": 5,
      "estabilidade_emocional": 5,
      "ambicao": 5,
      "cooperacao": 8,
      "busca_controle": 5,
      "flexibilidade": 5,
      "introspeccao": 5,
      "idealismo": 5,
      "execucao": 5
    },
    "shadowDimensions": [
      "cooperacao",
      "cuidado_outros"
    ],
    "growthDimensions": [
      "assertividade",
      "autonomia"
    ]
  },
  {
    "id": "CUI05",
    "name": "A Mediadora Afetiva",
    "family": "Cuidadores",
    "summary": "Perfil que cuida da relação enquanto busca solução.",
    "description": "Tenta reduzir ruídos e preservar respeito sem ignorar o problema prático.",
    "centralDesire": "proteger pessoas, vínculos e necessidades humanas importantes; em especial, reparar sem ferir.",
    "centralFear": "falhar com quem precisa ou parecer indiferente diante de necessidades reais; em especial, ver conflitos destruírem vínculos.",
    "traits": [
      "Cooperação",
      "Cuidado com os outros"
    ],
    "strengths": [
      "Usa cooperação como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver assertividade sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 5,
      "organizacao": 5,
      "energia_social": 5,
      "sensibilidade_emocional": 7,
      "autonomia": 5,
      "busca_seguranca": 6,
      "busca_reconhecimento": 5,
      "cuidado_outros": 8,
      "assertividade": 4,
      "tolerancia_conflito": 6,
      "pragmatismo": 5,
      "criatividade": 5,
      "estabilidade_emocional": 5,
      "ambicao": 5,
      "cooperacao": 8,
      "busca_controle": 5,
      "flexibilidade": 5,
      "introspeccao": 5,
      "idealismo": 5,
      "execucao": 5
    },
    "shadowDimensions": [
      "cooperacao",
      "cuidado_outros"
    ],
    "growthDimensions": [
      "assertividade",
      "busca_controle"
    ]
  },
  {
    "id": "CUI06",
    "name": "O Guardião Familiar",
    "family": "Cuidadores",
    "summary": "Perfil que valoriza pertencimento e proteção cotidiana.",
    "description": "Tem foco em laços, estabilidade e responsabilidade com quem considera seu círculo.",
    "centralDesire": "proteger pessoas, vínculos e necessidades humanas importantes; em especial, segurança relacional.",
    "centralFear": "falhar com quem precisa ou parecer indiferente diante de necessidades reais; em especial, falhar com pessoas próximas.",
    "traits": [
      "Busca de segurança",
      "Cuidado com os outros"
    ],
    "strengths": [
      "Usa busca de segurança como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver abertura a novidades sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 4,
      "organizacao": 5,
      "energia_social": 5,
      "sensibilidade_emocional": 7,
      "autonomia": 5,
      "busca_seguranca": 8,
      "busca_reconhecimento": 5,
      "cuidado_outros": 8,
      "assertividade": 5,
      "tolerancia_conflito": 5,
      "pragmatismo": 5,
      "criatividade": 5,
      "estabilidade_emocional": 5,
      "ambicao": 5,
      "cooperacao": 7,
      "busca_controle": 5,
      "flexibilidade": 5,
      "introspeccao": 5,
      "idealismo": 6,
      "execucao": 5
    },
    "shadowDimensions": [
      "busca_seguranca",
      "cuidado_outros"
    ],
    "growthDimensions": [
      "abertura_novidades",
      "flexibilidade"
    ]
  },
  {
    "id": "CUI07",
    "name": "A Facilitadora de Apoio",
    "family": "Cuidadores",
    "summary": "Perfil que ajuda pessoas a funcionarem melhor juntas.",
    "description": "Percebe necessidades do grupo e age para tornar colaboração mais leve.",
    "centralDesire": "proteger pessoas, vínculos e necessidades humanas importantes; em especial, cooperação saudável.",
    "centralFear": "falhar com quem precisa ou parecer indiferente diante de necessidades reais; em especial, ser usada como suporte sem reciprocidade.",
    "traits": [
      "Cooperação",
      "Cuidado com os outros"
    ],
    "strengths": [
      "Usa cooperação como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver assertividade sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 5,
      "organizacao": 5,
      "energia_social": 6,
      "sensibilidade_emocional": 7,
      "autonomia": 5,
      "busca_seguranca": 6,
      "busca_reconhecimento": 5,
      "cuidado_outros": 7,
      "assertividade": 4,
      "tolerancia_conflito": 5,
      "pragmatismo": 5,
      "criatividade": 5,
      "estabilidade_emocional": 5,
      "ambicao": 5,
      "cooperacao": 9,
      "busca_controle": 5,
      "flexibilidade": 5,
      "introspeccao": 5,
      "idealismo": 5,
      "execucao": 5
    },
    "shadowDimensions": [
      "cooperacao",
      "cuidado_outros"
    ],
    "growthDimensions": [
      "assertividade",
      "autonomia"
    ]
  },
  {
    "id": "CUI08",
    "name": "O Cuidador de Limites",
    "family": "Cuidadores",
    "summary": "Perfil que protege sem se abandonar.",
    "description": "Une atenção ao outro com capacidade de dizer não e organizar responsabilidades.",
    "centralDesire": "proteger pessoas, vínculos e necessidades humanas importantes; em especial, cuidar com equilíbrio.",
    "centralFear": "falhar com quem precisa ou parecer indiferente diante de necessidades reais; em especial, confundir cuidado com obrigação ilimitada.",
    "traits": [
      "Assertividade",
      "Cuidado com os outros"
    ],
    "strengths": [
      "Usa assertividade como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver sensibilidade emocional sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 5,
      "organizacao": 6,
      "energia_social": 5,
      "sensibilidade_emocional": 4,
      "autonomia": 5,
      "busca_seguranca": 6,
      "busca_reconhecimento": 5,
      "cuidado_outros": 8,
      "assertividade": 7,
      "tolerancia_conflito": 5,
      "pragmatismo": 5,
      "criatividade": 5,
      "estabilidade_emocional": 5,
      "ambicao": 5,
      "cooperacao": 7,
      "busca_controle": 5,
      "flexibilidade": 5,
      "introspeccao": 5,
      "idealismo": 5,
      "execucao": 5
    },
    "shadowDimensions": [
      "assertividade",
      "cuidado_outros"
    ],
    "growthDimensions": [
      "cooperacao",
      "sensibilidade_emocional"
    ]
  },
  {
    "id": "CUI09",
    "name": "A Presença Sensível",
    "family": "Cuidadores",
    "summary": "Perfil que capta o que não foi dito.",
    "description": "Tem leitura emocional fina e pode oferecer acolhimento antes que pedidos sejam formulados.",
    "centralDesire": "proteger pessoas, vínculos e necessidades humanas importantes; em especial, acolher com precisão.",
    "centralFear": "falhar com quem precisa ou parecer indiferente diante de necessidades reais; em especial, absorver peso emocional alheio.",
    "traits": [
      "Cuidado com os outros",
      "Sensibilidade emocional"
    ],
    "strengths": [
      "Usa sensibilidade emocional como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver assertividade sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 5,
      "organizacao": 5,
      "energia_social": 5,
      "sensibilidade_emocional": 9,
      "autonomia": 5,
      "busca_seguranca": 6,
      "busca_reconhecimento": 5,
      "cuidado_outros": 8,
      "assertividade": 5,
      "tolerancia_conflito": 5,
      "pragmatismo": 5,
      "criatividade": 5,
      "estabilidade_emocional": 4,
      "ambicao": 5,
      "cooperacao": 7,
      "busca_controle": 5,
      "flexibilidade": 5,
      "introspeccao": 6,
      "idealismo": 5,
      "execucao": 5
    },
    "shadowDimensions": [
      "cuidado_outros",
      "sensibilidade_emocional"
    ],
    "growthDimensions": [
      "assertividade",
      "estabilidade_emocional"
    ]
  },
  {
    "id": "CUI10",
    "name": "O Servidor Consciente",
    "family": "Cuidadores",
    "summary": "Perfil que contribui sem perder senso de propósito.",
    "description": "Ajuda porque vê sentido em contribuir, mas precisa de limites e reciprocidade.",
    "centralDesire": "proteger pessoas, vínculos e necessidades humanas importantes; em especial, contribuição significativa.",
    "centralFear": "falhar com quem precisa ou parecer indiferente diante de necessidades reais; em especial, servir até se esgotar.",
    "traits": [
      "Cuidado com os outros",
      "Idealismo"
    ],
    "strengths": [
      "Usa idealismo como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver estabilidade emocional sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 5,
      "organizacao": 5,
      "energia_social": 5,
      "sensibilidade_emocional": 7,
      "autonomia": 4,
      "busca_seguranca": 6,
      "busca_reconhecimento": 5,
      "cuidado_outros": 8,
      "assertividade": 5,
      "tolerancia_conflito": 5,
      "pragmatismo": 5,
      "criatividade": 5,
      "estabilidade_emocional": 5,
      "ambicao": 5,
      "cooperacao": 7,
      "busca_controle": 5,
      "flexibilidade": 5,
      "introspeccao": 5,
      "idealismo": 8,
      "execucao": 6
    },
    "shadowDimensions": [
      "cuidado_outros",
      "idealismo"
    ],
    "growthDimensions": [
      "autonomia",
      "estabilidade_emocional"
    ]
  },
  {
    "id": "ANA01",
    "name": "O Analista Cauteloso",
    "family": "Analistas",
    "summary": "Perfil que prefere entender riscos antes de decidir.",
    "description": "Observa, compara e busca informação suficiente para agir com mais segurança.",
    "centralDesire": "entender bem antes de decidir e reduzir erro por análise cuidadosa; em especial, decisão bem fundamentada.",
    "centralFear": "agir sem informação suficiente ou depender de impressões frágeis; em especial, errar por precipitação.",
    "traits": [
      "Introspecção",
      "Pragmatismo"
    ],
    "strengths": [
      "Usa pragmatismo como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver flexibilidade sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 5,
      "organizacao": 6,
      "energia_social": 5,
      "sensibilidade_emocional": 5,
      "autonomia": 5,
      "busca_seguranca": 7,
      "busca_reconhecimento": 5,
      "cuidado_outros": 5,
      "assertividade": 5,
      "tolerancia_conflito": 5,
      "pragmatismo": 7,
      "criatividade": 5,
      "estabilidade_emocional": 6,
      "ambicao": 5,
      "cooperacao": 5,
      "busca_controle": 6,
      "flexibilidade": 4,
      "introspeccao": 9,
      "idealismo": 5,
      "execucao": 5
    },
    "shadowDimensions": [
      "introspeccao",
      "pragmatismo"
    ],
    "growthDimensions": [
      "execucao",
      "flexibilidade"
    ]
  },
  {
    "id": "ANA02",
    "name": "A Observadora Silenciosa",
    "family": "Analistas",
    "summary": "Perfil que lê o ambiente antes de se expor.",
    "description": "Capta detalhes, padrões e dinâmicas antes de participar ativamente.",
    "centralDesire": "entender bem antes de decidir e reduzir erro por análise cuidadosa; em especial, compreensão antes da exposição.",
    "centralFear": "agir sem informação suficiente ou depender de impressões frágeis; em especial, ser forçada a reagir sem tempo.",
    "traits": [
      "Introspecção",
      "Sensibilidade emocional"
    ],
    "strengths": [
      "Usa introspecção como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver assertividade sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 5,
      "organizacao": 6,
      "energia_social": 3,
      "sensibilidade_emocional": 7,
      "autonomia": 6,
      "busca_seguranca": 5,
      "busca_reconhecimento": 5,
      "cuidado_outros": 5,
      "assertividade": 5,
      "tolerancia_conflito": 5,
      "pragmatismo": 7,
      "criatividade": 5,
      "estabilidade_emocional": 6,
      "ambicao": 5,
      "cooperacao": 5,
      "busca_controle": 6,
      "flexibilidade": 5,
      "introspeccao": 9,
      "idealismo": 5,
      "execucao": 5
    },
    "shadowDimensions": [
      "introspeccao",
      "sensibilidade_emocional"
    ],
    "growthDimensions": [
      "assertividade",
      "energia_social"
    ]
  },
  {
    "id": "ANA03",
    "name": "O Mapeador de Sistemas",
    "family": "Analistas",
    "summary": "Perfil que enxerga relações entre partes.",
    "description": "Organiza informações e identifica como elementos se influenciam.",
    "centralDesire": "entender bem antes de decidir e reduzir erro por análise cuidadosa; em especial, modelo claro da realidade.",
    "centralFear": "agir sem informação suficiente ou depender de impressões frágeis; em especial, decidir com visão incompleta.",
    "traits": [
      "Introspecção",
      "Pragmatismo"
    ],
    "strengths": [
      "Usa pragmatismo como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver criatividade sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 5,
      "organizacao": 7,
      "energia_social": 5,
      "sensibilidade_emocional": 5,
      "autonomia": 5,
      "busca_seguranca": 5,
      "busca_reconhecimento": 5,
      "cuidado_outros": 5,
      "assertividade": 5,
      "tolerancia_conflito": 5,
      "pragmatismo": 8,
      "criatividade": 4,
      "estabilidade_emocional": 6,
      "ambicao": 5,
      "cooperacao": 5,
      "busca_controle": 6,
      "flexibilidade": 5,
      "introspeccao": 8,
      "idealismo": 5,
      "execucao": 5
    },
    "shadowDimensions": [
      "introspeccao",
      "pragmatismo"
    ],
    "growthDimensions": [
      "criatividade",
      "flexibilidade"
    ]
  },
  {
    "id": "ANA04",
    "name": "A Investigadora Prática",
    "family": "Analistas",
    "summary": "Perfil que faz perguntas para chegar a uma solução.",
    "description": "Une curiosidade, análise e consequência prática sem se perder em teoria vazia.",
    "centralDesire": "entender bem antes de decidir e reduzir erro por análise cuidadosa; em especial, entender para resolver.",
    "centralFear": "agir sem informação suficiente ou depender de impressões frágeis; em especial, perder tempo com suposições frágeis.",
    "traits": [
      "Introspecção",
      "Pragmatismo"
    ],
    "strengths": [
      "Usa introspecção como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver energia social sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 7,
      "organizacao": 6,
      "energia_social": 5,
      "sensibilidade_emocional": 5,
      "autonomia": 5,
      "busca_seguranca": 5,
      "busca_reconhecimento": 3,
      "cuidado_outros": 5,
      "assertividade": 5,
      "tolerancia_conflito": 5,
      "pragmatismo": 8,
      "criatividade": 5,
      "estabilidade_emocional": 6,
      "ambicao": 5,
      "cooperacao": 5,
      "busca_controle": 6,
      "flexibilidade": 5,
      "introspeccao": 8,
      "idealismo": 5,
      "execucao": 5
    },
    "shadowDimensions": [
      "introspeccao",
      "pragmatismo"
    ],
    "growthDimensions": [
      "busca_reconhecimento",
      "energia_social"
    ]
  },
  {
    "id": "ANA05",
    "name": "O Cético Construtivo",
    "family": "Analistas",
    "summary": "Perfil que questiona para melhorar, não para travar.",
    "description": "Tende a testar argumentos, buscar evidência e evitar entusiasmo sem base.",
    "centralDesire": "entender bem antes de decidir e reduzir erro por análise cuidadosa; em especial, solidez.",
    "centralFear": "agir sem informação suficiente ou depender de impressões frágeis; em especial, comprar uma ideia fraca por pressão do grupo.",
    "traits": [
      "Introspecção",
      "Pragmatismo"
    ],
    "strengths": [
      "Usa introspecção como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver sensibilidade emocional sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 5,
      "organizacao": 6,
      "energia_social": 5,
      "sensibilidade_emocional": 5,
      "autonomia": 5,
      "busca_seguranca": 5,
      "busca_reconhecimento": 5,
      "cuidado_outros": 5,
      "assertividade": 5,
      "tolerancia_conflito": 5,
      "pragmatismo": 8,
      "criatividade": 5,
      "estabilidade_emocional": 6,
      "ambicao": 5,
      "cooperacao": 4,
      "busca_controle": 6,
      "flexibilidade": 5,
      "introspeccao": 8,
      "idealismo": 6,
      "execucao": 5
    },
    "shadowDimensions": [
      "introspeccao",
      "pragmatismo"
    ],
    "growthDimensions": [
      "cooperacao",
      "sensibilidade_emocional"
    ]
  },
  {
    "id": "ANA06",
    "name": "A Estrategista Fria",
    "family": "Analistas",
    "summary": "Perfil que mantém clareza em contextos carregados.",
    "description": "Consegue separar emoção, prioridade e consequência quando precisa decidir.",
    "centralDesire": "entender bem antes de decidir e reduzir erro por análise cuidadosa; em especial, lucidez sob pressão.",
    "centralFear": "agir sem informação suficiente ou depender de impressões frágeis; em especial, ser dominada por ruído emocional.",
    "traits": [
      "Estabilidade emocional",
      "Pragmatismo"
    ],
    "strengths": [
      "Usa estabilidade emocional como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver sensibilidade emocional sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 5,
      "organizacao": 6,
      "energia_social": 5,
      "sensibilidade_emocional": 5,
      "autonomia": 5,
      "busca_seguranca": 5,
      "busca_reconhecimento": 5,
      "cuidado_outros": 4,
      "assertividade": 5,
      "tolerancia_conflito": 5,
      "pragmatismo": 8,
      "criatividade": 5,
      "estabilidade_emocional": 8,
      "ambicao": 5,
      "cooperacao": 5,
      "busca_controle": 7,
      "flexibilidade": 5,
      "introspeccao": 8,
      "idealismo": 5,
      "execucao": 5
    },
    "shadowDimensions": [
      "estabilidade_emocional",
      "pragmatismo"
    ],
    "growthDimensions": [
      "cuidado_outros",
      "sensibilidade_emocional"
    ]
  },
  {
    "id": "ANA07",
    "name": "O Perfeccionista Técnico",
    "family": "Analistas",
    "summary": "Perfil que valoriza precisão e acabamento.",
    "description": "Busca qualidade, revisão e consistência antes de considerar algo pronto.",
    "centralDesire": "entender bem antes de decidir e reduzir erro por análise cuidadosa; em especial, excelência verificável.",
    "centralFear": "agir sem informação suficiente ou depender de impressões frágeis; em especial, entregar algo falho por pressa.",
    "traits": [
      "Busca de controle",
      "Organização"
    ],
    "strengths": [
      "Usa busca de controle como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver tolerância ao conflito sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 5,
      "organizacao": 8,
      "energia_social": 5,
      "sensibilidade_emocional": 5,
      "autonomia": 5,
      "busca_seguranca": 5,
      "busca_reconhecimento": 5,
      "cuidado_outros": 5,
      "assertividade": 5,
      "tolerancia_conflito": 5,
      "pragmatismo": 7,
      "criatividade": 5,
      "estabilidade_emocional": 6,
      "ambicao": 5,
      "cooperacao": 5,
      "busca_controle": 8,
      "flexibilidade": 3,
      "introspeccao": 8,
      "idealismo": 5,
      "execucao": 7
    },
    "shadowDimensions": [
      "busca_controle",
      "organizacao"
    ],
    "growthDimensions": [
      "flexibilidade",
      "tolerancia_conflito"
    ]
  },
  {
    "id": "ANA08",
    "name": "A Leitora de Contexto",
    "family": "Analistas",
    "summary": "Perfil que percebe padrões humanos e práticos.",
    "description": "Une observação emocional, leitura social e análise de consequência.",
    "centralDesire": "entender bem antes de decidir e reduzir erro por análise cuidadosa; em especial, entender o cenário completo.",
    "centralFear": "agir sem informação suficiente ou depender de impressões frágeis; em especial, agir com leitura superficial.",
    "traits": [
      "Introspecção",
      "Sensibilidade emocional"
    ],
    "strengths": [
      "Usa introspecção como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver assertividade sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 5,
      "organizacao": 6,
      "energia_social": 5,
      "sensibilidade_emocional": 8,
      "autonomia": 5,
      "busca_seguranca": 5,
      "busca_reconhecimento": 5,
      "cuidado_outros": 5,
      "assertividade": 4,
      "tolerancia_conflito": 5,
      "pragmatismo": 6,
      "criatividade": 5,
      "estabilidade_emocional": 6,
      "ambicao": 5,
      "cooperacao": 5,
      "busca_controle": 6,
      "flexibilidade": 5,
      "introspeccao": 8,
      "idealismo": 5,
      "execucao": 5
    },
    "shadowDimensions": [
      "introspeccao",
      "sensibilidade_emocional"
    ],
    "growthDimensions": [
      "assertividade",
      "execucao"
    ]
  },
  {
    "id": "ANA09",
    "name": "O Arquiteto de Critérios",
    "family": "Analistas",
    "summary": "Perfil que decide por princípios claros de comparação.",
    "description": "Cria critérios, pesos e prioridades para reduzir arbitrariedade.",
    "centralDesire": "entender bem antes de decidir e reduzir erro por análise cuidadosa; em especial, decisão justa e consistente.",
    "centralFear": "agir sem informação suficiente ou depender de impressões frágeis; em especial, decidir por impulso ou favoritismo.",
    "traits": [
      "Idealismo",
      "Pragmatismo"
    ],
    "strengths": [
      "Usa idealismo como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver energia social sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 5,
      "organizacao": 7,
      "energia_social": 5,
      "sensibilidade_emocional": 5,
      "autonomia": 5,
      "busca_seguranca": 5,
      "busca_reconhecimento": 5,
      "cuidado_outros": 5,
      "assertividade": 5,
      "tolerancia_conflito": 5,
      "pragmatismo": 8,
      "criatividade": 5,
      "estabilidade_emocional": 6,
      "ambicao": 5,
      "cooperacao": 5,
      "busca_controle": 6,
      "flexibilidade": 4,
      "introspeccao": 8,
      "idealismo": 7,
      "execucao": 5
    },
    "shadowDimensions": [
      "idealismo",
      "pragmatismo"
    ],
    "growthDimensions": [
      "energia_social",
      "flexibilidade"
    ]
  },
  {
    "id": "ANA10",
    "name": "A Planejadora de Risco",
    "family": "Analistas",
    "summary": "Perfil que antecipa problemas sem paralisar.",
    "description": "Busca proteger decisões por análise de risco, contingência e alternativas.",
    "centralDesire": "entender bem antes de decidir e reduzir erro por análise cuidadosa; em especial, prevenção inteligente.",
    "centralFear": "agir sem informação suficiente ou depender de impressões frágeis; em especial, ser surpreendida por falha previsível.",
    "traits": [
      "Busca de segurança",
      "Pragmatismo"
    ],
    "strengths": [
      "Usa busca de segurança como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver abertura a novidades sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 4,
      "organizacao": 6,
      "energia_social": 5,
      "sensibilidade_emocional": 5,
      "autonomia": 5,
      "busca_seguranca": 8,
      "busca_reconhecimento": 5,
      "cuidado_outros": 5,
      "assertividade": 5,
      "tolerancia_conflito": 5,
      "pragmatismo": 8,
      "criatividade": 5,
      "estabilidade_emocional": 6,
      "ambicao": 5,
      "cooperacao": 5,
      "busca_controle": 7,
      "flexibilidade": 5,
      "introspeccao": 8,
      "idealismo": 5,
      "execucao": 5
    },
    "shadowDimensions": [
      "busca_seguranca",
      "pragmatismo"
    ],
    "growthDimensions": [
      "abertura_novidades",
      "flexibilidade"
    ]
  },
  {
    "id": "COM01",
    "name": "O Comunicador Solar",
    "family": "Comunicadores",
    "summary": "Perfil que ganha força em troca e presença.",
    "description": "Cria conexão por energia, fala clara e disposição para circular entre pessoas.",
    "centralDesire": "criar troca, presença, circulação e entendimento entre pessoas; em especial, ser ouvido e gerar troca.",
    "centralFear": "ser ignorado, mal compreendido ou perder espaço de expressão; em especial, perder relevância ou conexão.",
    "traits": [
      "Assertividade",
      "Energia social"
    ],
    "strengths": [
      "Usa assertividade como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver estabilidade emocional sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 5,
      "organizacao": 5,
      "energia_social": 9,
      "sensibilidade_emocional": 5,
      "autonomia": 5,
      "busca_seguranca": 5,
      "busca_reconhecimento": 6,
      "cuidado_outros": 5,
      "assertividade": 7,
      "tolerancia_conflito": 5,
      "pragmatismo": 5,
      "criatividade": 5,
      "estabilidade_emocional": 5,
      "ambicao": 5,
      "cooperacao": 7,
      "busca_controle": 5,
      "flexibilidade": 5,
      "introspeccao": 4,
      "idealismo": 5,
      "execucao": 5
    },
    "shadowDimensions": [
      "assertividade",
      "energia_social"
    ],
    "growthDimensions": [
      "estabilidade_emocional",
      "introspeccao"
    ]
  },
  {
    "id": "COM02",
    "name": "A Mediadora Atenta",
    "family": "Comunicadores",
    "summary": "Perfil que traduz lados diferentes com cuidado.",
    "description": "Escuta, organiza falas e tenta construir entendimento entre pessoas.",
    "centralDesire": "criar troca, presença, circulação e entendimento entre pessoas; em especial, entendimento compartilhado.",
    "centralFear": "ser ignorado, mal compreendido ou perder espaço de expressão; em especial, ver ruído virar ruptura.",
    "traits": [
      "Cooperação",
      "Sensibilidade emocional"
    ],
    "strengths": [
      "Usa sensibilidade emocional como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver assertividade sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 5,
      "organizacao": 5,
      "energia_social": 6,
      "sensibilidade_emocional": 7,
      "autonomia": 5,
      "busca_seguranca": 5,
      "busca_reconhecimento": 6,
      "cuidado_outros": 5,
      "assertividade": 4,
      "tolerancia_conflito": 5,
      "pragmatismo": 5,
      "criatividade": 5,
      "estabilidade_emocional": 5,
      "ambicao": 5,
      "cooperacao": 8,
      "busca_controle": 5,
      "flexibilidade": 5,
      "introspeccao": 5,
      "idealismo": 5,
      "execucao": 5
    },
    "shadowDimensions": [
      "cooperacao",
      "sensibilidade_emocional"
    ],
    "growthDimensions": [
      "assertividade",
      "execucao"
    ]
  },
  {
    "id": "COM03",
    "name": "O Narrador Prático",
    "family": "Comunicadores",
    "summary": "Perfil que explica ideias de forma útil.",
    "description": "Consegue transformar informação em linguagem acessível e orientar ação.",
    "centralDesire": "criar troca, presença, circulação e entendimento entre pessoas; em especial, clareza que ajuda.",
    "centralFear": "ser ignorado, mal compreendido ou perder espaço de expressão; em especial, ser mal interpretado.",
    "traits": [
      "Energia social",
      "Pragmatismo"
    ],
    "strengths": [
      "Usa energia social como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver busca de segurança sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 5,
      "organizacao": 5,
      "energia_social": 7,
      "sensibilidade_emocional": 5,
      "autonomia": 5,
      "busca_seguranca": 4,
      "busca_reconhecimento": 6,
      "cuidado_outros": 5,
      "assertividade": 6,
      "tolerancia_conflito": 5,
      "pragmatismo": 7,
      "criatividade": 6,
      "estabilidade_emocional": 5,
      "ambicao": 5,
      "cooperacao": 7,
      "busca_controle": 5,
      "flexibilidade": 5,
      "introspeccao": 5,
      "idealismo": 5,
      "execucao": 5
    },
    "shadowDimensions": [
      "energia_social",
      "pragmatismo"
    ],
    "growthDimensions": [
      "busca_seguranca",
      "organizacao"
    ]
  },
  {
    "id": "COM04",
    "name": "A Articuladora Social",
    "family": "Comunicadores",
    "summary": "Perfil que conecta pessoas e oportunidades.",
    "description": "Circula bem, percebe pontos de contato e cria aproximações entre interesses.",
    "centralDesire": "criar troca, presença, circulação e entendimento entre pessoas; em especial, rede viva.",
    "centralFear": "ser ignorado, mal compreendido ou perder espaço de expressão; em especial, ficar isolada de trocas.",
    "traits": [
      "Cooperação",
      "Energia social"
    ],
    "strengths": [
      "Usa energia social como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver introspecção sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 6,
      "organizacao": 5,
      "energia_social": 9,
      "sensibilidade_emocional": 5,
      "autonomia": 5,
      "busca_seguranca": 5,
      "busca_reconhecimento": 6,
      "cuidado_outros": 5,
      "assertividade": 6,
      "tolerancia_conflito": 5,
      "pragmatismo": 5,
      "criatividade": 5,
      "estabilidade_emocional": 5,
      "ambicao": 5,
      "cooperacao": 7,
      "busca_controle": 5,
      "flexibilidade": 5,
      "introspeccao": 3,
      "idealismo": 5,
      "execucao": 5
    },
    "shadowDimensions": [
      "cooperacao",
      "energia_social"
    ],
    "growthDimensions": [
      "introspeccao",
      "organizacao"
    ]
  },
  {
    "id": "COM05",
    "name": "O Diplomata Expressivo",
    "family": "Comunicadores",
    "summary": "Perfil que fala com firmeza sem perder tato.",
    "description": "Une comunicação, cuidado e posicionamento para conduzir conversas difíceis.",
    "centralDesire": "criar troca, presença, circulação e entendimento entre pessoas; em especial, clareza com respeito.",
    "centralFear": "ser ignorado, mal compreendido ou perder espaço de expressão; em especial, ser duro demais ou omisso demais.",
    "traits": [
      "Assertividade",
      "Cooperação"
    ],
    "strengths": [
      "Usa assertividade como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver estabilidade emocional sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 5,
      "organizacao": 5,
      "energia_social": 7,
      "sensibilidade_emocional": 5,
      "autonomia": 5,
      "busca_seguranca": 5,
      "busca_reconhecimento": 6,
      "cuidado_outros": 5,
      "assertividade": 7,
      "tolerancia_conflito": 5,
      "pragmatismo": 5,
      "criatividade": 5,
      "estabilidade_emocional": 5,
      "ambicao": 5,
      "cooperacao": 7,
      "busca_controle": 4,
      "flexibilidade": 5,
      "introspeccao": 5,
      "idealismo": 5,
      "execucao": 5
    },
    "shadowDimensions": [
      "assertividade",
      "cooperacao"
    ],
    "growthDimensions": [
      "busca_controle",
      "estabilidade_emocional"
    ]
  },
  {
    "id": "COM06",
    "name": "A Mobilizadora Entusiasmada",
    "family": "Comunicadores",
    "summary": "Perfil que faz pessoas se moverem por uma ideia.",
    "description": "Transmite energia, convoca participação e ajuda grupos a saírem da inércia.",
    "centralDesire": "criar troca, presença, circulação e entendimento entre pessoas; em especial, movimento coletivo.",
    "centralFear": "ser ignorado, mal compreendido ou perder espaço de expressão; em especial, falar para um ambiente apático.",
    "traits": [
      "Ambição",
      "Energia social"
    ],
    "strengths": [
      "Usa energia social como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver busca de segurança sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 5,
      "organizacao": 5,
      "energia_social": 8,
      "sensibilidade_emocional": 5,
      "autonomia": 5,
      "busca_seguranca": 4,
      "busca_reconhecimento": 6,
      "cuidado_outros": 5,
      "assertividade": 6,
      "tolerancia_conflito": 5,
      "pragmatismo": 5,
      "criatividade": 5,
      "estabilidade_emocional": 5,
      "ambicao": 7,
      "cooperacao": 7,
      "busca_controle": 5,
      "flexibilidade": 5,
      "introspeccao": 5,
      "idealismo": 5,
      "execucao": 5
    },
    "shadowDimensions": [
      "ambicao",
      "energia_social"
    ],
    "growthDimensions": [
      "busca_seguranca",
      "introspeccao"
    ]
  },
  {
    "id": "COM07",
    "name": "O Escutador Estratégico",
    "family": "Comunicadores",
    "summary": "Perfil que ouve para orientar melhor.",
    "description": "Usa escuta, leitura de contexto e perguntas para ajudar decisões coletivas.",
    "centralDesire": "criar troca, presença, circulação e entendimento entre pessoas; em especial, escuta com direção.",
    "centralFear": "ser ignorado, mal compreendido ou perder espaço de expressão; em especial, ser visto só como apoio e não como voz própria.",
    "traits": [
      "Cooperação",
      "Introspecção"
    ],
    "strengths": [
      "Usa introspecção como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver assertividade sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 5,
      "organizacao": 5,
      "energia_social": 8,
      "sensibilidade_emocional": 7,
      "autonomia": 5,
      "busca_seguranca": 5,
      "busca_reconhecimento": 6,
      "cuidado_outros": 5,
      "assertividade": 4,
      "tolerancia_conflito": 5,
      "pragmatismo": 5,
      "criatividade": 5,
      "estabilidade_emocional": 5,
      "ambicao": 5,
      "cooperacao": 8,
      "busca_controle": 5,
      "flexibilidade": 5,
      "introspeccao": 7,
      "idealismo": 5,
      "execucao": 5
    },
    "shadowDimensions": [
      "cooperacao",
      "introspeccao"
    ],
    "growthDimensions": [
      "assertividade",
      "busca_reconhecimento"
    ]
  },
  {
    "id": "COM08",
    "name": "A Presença Agregadora",
    "family": "Comunicadores",
    "summary": "Perfil que faz grupos se sentirem incluídos.",
    "description": "Cria ambiente de participação, acolhimento e pertencimento sem perder objetivo.",
    "centralDesire": "criar troca, presença, circulação e entendimento entre pessoas; em especial, inclusão funcional.",
    "centralFear": "ser ignorado, mal compreendido ou perder espaço de expressão; em especial, ver pessoas ficarem à margem.",
    "traits": [
      "Cooperação",
      "Energia social"
    ],
    "strengths": [
      "Usa energia social como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver assertividade sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 5,
      "organizacao": 5,
      "energia_social": 8,
      "sensibilidade_emocional": 5,
      "autonomia": 5,
      "busca_seguranca": 5,
      "busca_reconhecimento": 6,
      "cuidado_outros": 7,
      "assertividade": 6,
      "tolerancia_conflito": 5,
      "pragmatismo": 4,
      "criatividade": 5,
      "estabilidade_emocional": 5,
      "ambicao": 5,
      "cooperacao": 8,
      "busca_controle": 5,
      "flexibilidade": 5,
      "introspeccao": 5,
      "idealismo": 5,
      "execucao": 5
    },
    "shadowDimensions": [
      "cooperacao",
      "energia_social"
    ],
    "growthDimensions": [
      "assertividade",
      "pragmatismo"
    ]
  },
  {
    "id": "COM09",
    "name": "O Defensor Verbal",
    "family": "Comunicadores",
    "summary": "Perfil que usa fala para sustentar posição.",
    "description": "Argumenta, defende limites e dá nome ao que precisa ser enfrentado.",
    "centralDesire": "criar troca, presença, circulação e entendimento entre pessoas; em especial, voz ativa.",
    "centralFear": "ser ignorado, mal compreendido ou perder espaço de expressão; em especial, se calar quando precisa se posicionar.",
    "traits": [
      "Assertividade",
      "Idealismo"
    ],
    "strengths": [
      "Usa assertividade como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver tolerância ao conflito sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 5,
      "organizacao": 5,
      "energia_social": 7,
      "sensibilidade_emocional": 5,
      "autonomia": 5,
      "busca_seguranca": 5,
      "busca_reconhecimento": 6,
      "cuidado_outros": 5,
      "assertividade": 8,
      "tolerancia_conflito": 4,
      "pragmatismo": 5,
      "criatividade": 5,
      "estabilidade_emocional": 5,
      "ambicao": 5,
      "cooperacao": 7,
      "busca_controle": 5,
      "flexibilidade": 5,
      "introspeccao": 5,
      "idealismo": 6,
      "execucao": 5
    },
    "shadowDimensions": [
      "assertividade",
      "idealismo"
    ],
    "growthDimensions": [
      "sensibilidade_emocional",
      "tolerancia_conflito"
    ]
  },
  {
    "id": "COM10",
    "name": "A Conectora Flexível",
    "family": "Comunicadores",
    "summary": "Perfil que adapta linguagem ao público.",
    "description": "Consegue circular entre pessoas diferentes ajustando tom, exemplo e abordagem.",
    "centralDesire": "criar troca, presença, circulação e entendimento entre pessoas; em especial, comunicação que chega.",
    "centralFear": "ser ignorado, mal compreendido ou perder espaço de expressão; em especial, ficar presa a uma única forma de falar.",
    "traits": [
      "Energia social",
      "Flexibilidade"
    ],
    "strengths": [
      "Usa energia social como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver busca de controle sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 5,
      "organizacao": 4,
      "energia_social": 8,
      "sensibilidade_emocional": 5,
      "autonomia": 5,
      "busca_seguranca": 5,
      "busca_reconhecimento": 6,
      "cuidado_outros": 5,
      "assertividade": 6,
      "tolerancia_conflito": 5,
      "pragmatismo": 5,
      "criatividade": 5,
      "estabilidade_emocional": 5,
      "ambicao": 5,
      "cooperacao": 6,
      "busca_controle": 5,
      "flexibilidade": 8,
      "introspeccao": 5,
      "idealismo": 5,
      "execucao": 5
    },
    "shadowDimensions": [
      "energia_social",
      "flexibilidade"
    ],
    "growthDimensions": [
      "busca_controle",
      "organizacao"
    ]
  },
  {
    "id": "LID01",
    "name": "O Líder Pragmático",
    "family": "Líderes",
    "summary": "Perfil que conduz pessoas para solução concreta.",
    "description": "Assume direção quando há tarefa, pressão ou decisão, com foco em resultado viável.",
    "centralDesire": "conduzir situações, produzir impacto e transformar decisão em movimento; em especial, resolver com direção.",
    "centralFear": "ficar impotente diante da desordem, da demora ou da falta de direção; em especial, ficar parado por indecisão coletiva.",
    "traits": [
      "Assertividade",
      "Execução"
    ],
    "strengths": [
      "Usa assertividade como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver sensibilidade emocional sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 5,
      "organizacao": 5,
      "energia_social": 5,
      "sensibilidade_emocional": 4,
      "autonomia": 5,
      "busca_seguranca": 5,
      "busca_reconhecimento": 6,
      "cuidado_outros": 5,
      "assertividade": 8,
      "tolerancia_conflito": 5,
      "pragmatismo": 8,
      "criatividade": 5,
      "estabilidade_emocional": 5,
      "ambicao": 8,
      "cooperacao": 5,
      "busca_controle": 6,
      "flexibilidade": 5,
      "introspeccao": 5,
      "idealismo": 5,
      "execucao": 8
    },
    "shadowDimensions": [
      "assertividade",
      "execucao"
    ],
    "growthDimensions": [
      "cooperacao",
      "sensibilidade_emocional"
    ]
  },
  {
    "id": "LID02",
    "name": "A Coordenadora Firme",
    "family": "Líderes",
    "summary": "Perfil que organiza responsabilidades e cobra clareza.",
    "description": "Define papéis, acompanha entregas e prefere acordos explícitos.",
    "centralDesire": "conduzir situações, produzir impacto e transformar decisão em movimento; em especial, responsabilidade compartilhada.",
    "centralFear": "ficar impotente diante da desordem, da demora ou da falta de direção; em especial, carregar sozinha o que era coletivo.",
    "traits": [
      "Assertividade",
      "Organização"
    ],
    "strengths": [
      "Usa assertividade como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver flexibilidade sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 5,
      "organizacao": 8,
      "energia_social": 5,
      "sensibilidade_emocional": 5,
      "autonomia": 5,
      "busca_seguranca": 5,
      "busca_reconhecimento": 6,
      "cuidado_outros": 5,
      "assertividade": 8,
      "tolerancia_conflito": 5,
      "pragmatismo": 5,
      "criatividade": 5,
      "estabilidade_emocional": 5,
      "ambicao": 8,
      "cooperacao": 5,
      "busca_controle": 7,
      "flexibilidade": 4,
      "introspeccao": 5,
      "idealismo": 5,
      "execucao": 7
    },
    "shadowDimensions": [
      "assertividade",
      "organizacao"
    ],
    "growthDimensions": [
      "cuidado_outros",
      "flexibilidade"
    ]
  },
  {
    "id": "LID03",
    "name": "O Competidor Estratégico",
    "family": "Líderes",
    "summary": "Perfil que busca avanço com cálculo e foco.",
    "description": "Tem energia de conquista, mas prefere vencer com leitura de contexto e preparação.",
    "centralDesire": "conduzir situações, produzir impacto e transformar decisão em movimento; em especial, crescimento mensurável.",
    "centralFear": "ficar impotente diante da desordem, da demora ou da falta de direção; em especial, ser ultrapassado por falta de ousadia.",
    "traits": [
      "Ambição",
      "Pragmatismo"
    ],
    "strengths": [
      "Usa pragmatismo como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver estabilidade emocional sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 5,
      "organizacao": 5,
      "energia_social": 5,
      "sensibilidade_emocional": 5,
      "autonomia": 5,
      "busca_seguranca": 5,
      "busca_reconhecimento": 7,
      "cuidado_outros": 5,
      "assertividade": 8,
      "tolerancia_conflito": 5,
      "pragmatismo": 7,
      "criatividade": 5,
      "estabilidade_emocional": 5,
      "ambicao": 9,
      "cooperacao": 4,
      "busca_controle": 6,
      "flexibilidade": 5,
      "introspeccao": 5,
      "idealismo": 5,
      "execucao": 7
    },
    "shadowDimensions": [
      "ambicao",
      "pragmatismo"
    ],
    "growthDimensions": [
      "cooperacao",
      "estabilidade_emocional"
    ]
  },
  {
    "id": "LID04",
    "name": "A Diretora de Crise",
    "family": "Líderes",
    "summary": "Perfil que ganha clareza quando há pressão.",
    "description": "Assume comando em situações tensas e prioriza decisão funcional.",
    "centralDesire": "conduzir situações, produzir impacto e transformar decisão em movimento; em especial, controle sob pressão.",
    "centralFear": "ficar impotente diante da desordem, da demora ou da falta de direção; em especial, ver pânico tomar o lugar da ação.",
    "traits": [
      "Assertividade",
      "Busca de controle"
    ],
    "strengths": [
      "Usa assertividade como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver flexibilidade sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 5,
      "organizacao": 5,
      "energia_social": 5,
      "sensibilidade_emocional": 5,
      "autonomia": 5,
      "busca_seguranca": 5,
      "busca_reconhecimento": 6,
      "cuidado_outros": 4,
      "assertividade": 8,
      "tolerancia_conflito": 5,
      "pragmatismo": 5,
      "criatividade": 5,
      "estabilidade_emocional": 7,
      "ambicao": 8,
      "cooperacao": 5,
      "busca_controle": 8,
      "flexibilidade": 5,
      "introspeccao": 5,
      "idealismo": 5,
      "execucao": 7
    },
    "shadowDimensions": [
      "assertividade",
      "busca_controle"
    ],
    "growthDimensions": [
      "cuidado_outros",
      "flexibilidade"
    ]
  },
  {
    "id": "LID05",
    "name": "O Condutor Inspirador",
    "family": "Líderes",
    "summary": "Perfil que mobiliza por objetivo e energia.",
    "description": "Consegue apontar direção e engajar pessoas com visão de avanço.",
    "centralDesire": "conduzir situações, produzir impacto e transformar decisão em movimento; em especial, direção compartilhada.",
    "centralFear": "ficar impotente diante da desordem, da demora ou da falta de direção; em especial, liderar sem adesão real.",
    "traits": [
      "Ambição",
      "Energia social"
    ],
    "strengths": [
      "Usa energia social como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver introspecção sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 5,
      "organizacao": 5,
      "energia_social": 7,
      "sensibilidade_emocional": 5,
      "autonomia": 5,
      "busca_seguranca": 5,
      "busca_reconhecimento": 6,
      "cuidado_outros": 5,
      "assertividade": 7,
      "tolerancia_conflito": 5,
      "pragmatismo": 5,
      "criatividade": 5,
      "estabilidade_emocional": 5,
      "ambicao": 8,
      "cooperacao": 5,
      "busca_controle": 6,
      "flexibilidade": 5,
      "introspeccao": 4,
      "idealismo": 5,
      "execucao": 7
    },
    "shadowDimensions": [
      "ambicao",
      "energia_social"
    ],
    "growthDimensions": [
      "introspeccao",
      "organizacao"
    ]
  },
  {
    "id": "LID06",
    "name": "A Gestora de Resultados",
    "family": "Líderes",
    "summary": "Perfil que traduz esforço em entrega acompanhável.",
    "description": "Valoriza meta, indicador, prazo e consequência, sem perder foco na viabilidade.",
    "centralDesire": "conduzir situações, produzir impacto e transformar decisão em movimento; em especial, resultado consistente.",
    "centralFear": "ficar impotente diante da desordem, da demora ou da falta de direção; em especial, ver esforço sem entrega.",
    "traits": [
      "Execução",
      "Organização"
    ],
    "strengths": [
      "Usa organização como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver criatividade sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 5,
      "organizacao": 7,
      "energia_social": 5,
      "sensibilidade_emocional": 5,
      "autonomia": 5,
      "busca_seguranca": 5,
      "busca_reconhecimento": 6,
      "cuidado_outros": 5,
      "assertividade": 8,
      "tolerancia_conflito": 5,
      "pragmatismo": 5,
      "criatividade": 4,
      "estabilidade_emocional": 5,
      "ambicao": 7,
      "cooperacao": 5,
      "busca_controle": 6,
      "flexibilidade": 5,
      "introspeccao": 5,
      "idealismo": 5,
      "execucao": 9
    },
    "shadowDimensions": [
      "execucao",
      "organizacao"
    ],
    "growthDimensions": [
      "criatividade",
      "sensibilidade_emocional"
    ]
  },
  {
    "id": "LID07",
    "name": "O Líder Protetor",
    "family": "Líderes",
    "summary": "Perfil que conduz para proteger o grupo.",
    "description": "Assume direção quando percebe risco para pessoas, valores ou estabilidade.",
    "centralDesire": "conduzir situações, produzir impacto e transformar decisão em movimento; em especial, segurança coletiva.",
    "centralFear": "ficar impotente diante da desordem, da demora ou da falta de direção; em especial, falhar ao proteger quem depende dele.",
    "traits": [
      "Assertividade",
      "Cuidado com os outros"
    ],
    "strengths": [
      "Usa assertividade como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver abertura a novidades sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 4,
      "organizacao": 5,
      "energia_social": 5,
      "sensibilidade_emocional": 5,
      "autonomia": 5,
      "busca_seguranca": 7,
      "busca_reconhecimento": 6,
      "cuidado_outros": 7,
      "assertividade": 7,
      "tolerancia_conflito": 5,
      "pragmatismo": 5,
      "criatividade": 5,
      "estabilidade_emocional": 5,
      "ambicao": 8,
      "cooperacao": 5,
      "busca_controle": 6,
      "flexibilidade": 5,
      "introspeccao": 5,
      "idealismo": 5,
      "execucao": 7
    },
    "shadowDimensions": [
      "assertividade",
      "cuidado_outros"
    ],
    "growthDimensions": [
      "abertura_novidades",
      "flexibilidade"
    ]
  },
  {
    "id": "LID08",
    "name": "A Empreendedora Realista",
    "family": "Líderes",
    "summary": "Perfil que transforma oportunidade em movimento.",
    "description": "Percebe chances, calcula risco e age antes que a janela feche.",
    "centralDesire": "conduzir situações, produzir impacto e transformar decisão em movimento; em especial, oportunidade viável.",
    "centralFear": "ficar impotente diante da desordem, da demora ou da falta de direção; em especial, perder tempo por excesso de cautela.",
    "traits": [
      "Ambição",
      "Execução"
    ],
    "strengths": [
      "Usa ambição como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver busca de segurança sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 6,
      "organizacao": 5,
      "energia_social": 5,
      "sensibilidade_emocional": 5,
      "autonomia": 5,
      "busca_seguranca": 4,
      "busca_reconhecimento": 6,
      "cuidado_outros": 5,
      "assertividade": 8,
      "tolerancia_conflito": 5,
      "pragmatismo": 5,
      "criatividade": 5,
      "estabilidade_emocional": 5,
      "ambicao": 8,
      "cooperacao": 5,
      "busca_controle": 6,
      "flexibilidade": 5,
      "introspeccao": 5,
      "idealismo": 5,
      "execucao": 8
    },
    "shadowDimensions": [
      "ambicao",
      "execucao"
    ],
    "growthDimensions": [
      "busca_seguranca",
      "cooperacao"
    ]
  },
  {
    "id": "LID09",
    "name": "O Tomador de Decisão",
    "family": "Líderes",
    "summary": "Perfil que aceita o peso de escolher.",
    "description": "Quando há dúvida, prefere assumir uma decisão revisável a permanecer parado.",
    "centralDesire": "conduzir situações, produzir impacto e transformar decisão em movimento; em especial, decisão responsável.",
    "centralFear": "ficar impotente diante da desordem, da demora ou da falta de direção; em especial, ficar preso em análise sem ação.",
    "traits": [
      "Assertividade",
      "Execução"
    ],
    "strengths": [
      "Usa assertividade como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver introspecção sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 5,
      "organizacao": 5,
      "energia_social": 5,
      "sensibilidade_emocional": 5,
      "autonomia": 5,
      "busca_seguranca": 5,
      "busca_reconhecimento": 6,
      "cuidado_outros": 5,
      "assertividade": 9,
      "tolerancia_conflito": 5,
      "pragmatismo": 5,
      "criatividade": 5,
      "estabilidade_emocional": 6,
      "ambicao": 8,
      "cooperacao": 5,
      "busca_controle": 6,
      "flexibilidade": 5,
      "introspeccao": 4,
      "idealismo": 5,
      "execucao": 7
    },
    "shadowDimensions": [
      "assertividade",
      "execucao"
    ],
    "growthDimensions": [
      "cooperacao",
      "introspeccao"
    ]
  },
  {
    "id": "LID10",
    "name": "A Líder Diplomática",
    "family": "Líderes",
    "summary": "Perfil que conduz sem quebrar pontes.",
    "description": "Une firmeza, escuta e senso de direção para evitar que liderança vire imposição.",
    "centralDesire": "conduzir situações, produzir impacto e transformar decisão em movimento; em especial, direção com legitimidade.",
    "centralFear": "ficar impotente diante da desordem, da demora ou da falta de direção; em especial, virar apenas mediadora sem decisão.",
    "traits": [
      "Assertividade",
      "Cooperação"
    ],
    "strengths": [
      "Usa assertividade como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver busca de controle sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 5,
      "organizacao": 5,
      "energia_social": 5,
      "sensibilidade_emocional": 5,
      "autonomia": 5,
      "busca_seguranca": 5,
      "busca_reconhecimento": 6,
      "cuidado_outros": 5,
      "assertividade": 7,
      "tolerancia_conflito": 7,
      "pragmatismo": 5,
      "criatividade": 5,
      "estabilidade_emocional": 5,
      "ambicao": 8,
      "cooperacao": 7,
      "busca_controle": 4,
      "flexibilidade": 5,
      "introspeccao": 5,
      "idealismo": 5,
      "execucao": 7
    },
    "shadowDimensions": [
      "assertividade",
      "cooperacao"
    ],
    "growthDimensions": [
      "autonomia",
      "busca_controle"
    ]
  },
  {
    "id": "CRI01",
    "name": "O Criador Experimental",
    "family": "Criadores",
    "summary": "Perfil que testa possibilidades para descobrir forma.",
    "description": "Aprende criando, prototipando e comparando alternativas.",
    "centralDesire": "dar forma a possibilidades novas, úteis ou expressivas; em especial, dar forma ao novo.",
    "centralFear": "ficar preso a repetição sem espaço para inventar ou adaptar; em especial, ficar preso a uma única solução.",
    "traits": [
      "Abertura a novidades",
      "Criatividade"
    ],
    "strengths": [
      "Usa abertura a novidades como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver execução sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 8,
      "organizacao": 4,
      "energia_social": 5,
      "sensibilidade_emocional": 5,
      "autonomia": 6,
      "busca_seguranca": 5,
      "busca_reconhecimento": 5,
      "cuidado_outros": 5,
      "assertividade": 5,
      "tolerancia_conflito": 5,
      "pragmatismo": 5,
      "criatividade": 9,
      "estabilidade_emocional": 5,
      "ambicao": 5,
      "cooperacao": 5,
      "busca_controle": 5,
      "flexibilidade": 7,
      "introspeccao": 5,
      "idealismo": 5,
      "execucao": 5
    },
    "shadowDimensions": [
      "abertura_novidades",
      "criatividade"
    ],
    "growthDimensions": [
      "execucao",
      "organizacao"
    ]
  },
  {
    "id": "CRI02",
    "name": "A Inventora Cotidiana",
    "family": "Criadores",
    "summary": "Perfil que melhora o comum com soluções simples.",
    "description": "Vê oportunidades de ajuste em situações diárias e transforma improviso em solução.",
    "centralDesire": "dar forma a possibilidades novas, úteis ou expressivas; em especial, melhorar o uso real das coisas.",
    "centralFear": "ficar preso a repetição sem espaço para inventar ou adaptar; em especial, aceitar ineficiência por hábito.",
    "traits": [
      "Criatividade",
      "Pragmatismo"
    ],
    "strengths": [
      "Usa pragmatismo como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver busca de reconhecimento sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 7,
      "organizacao": 5,
      "energia_social": 5,
      "sensibilidade_emocional": 5,
      "autonomia": 6,
      "busca_seguranca": 5,
      "busca_reconhecimento": 3,
      "cuidado_outros": 5,
      "assertividade": 5,
      "tolerancia_conflito": 5,
      "pragmatismo": 7,
      "criatividade": 8,
      "estabilidade_emocional": 5,
      "ambicao": 5,
      "cooperacao": 5,
      "busca_controle": 5,
      "flexibilidade": 7,
      "introspeccao": 5,
      "idealismo": 5,
      "execucao": 5
    },
    "shadowDimensions": [
      "criatividade",
      "pragmatismo"
    ],
    "growthDimensions": [
      "busca_reconhecimento",
      "organizacao"
    ]
  },
  {
    "id": "CRI03",
    "name": "O Designer de Caminhos",
    "family": "Criadores",
    "summary": "Perfil que organiza possibilidades em experiência útil.",
    "description": "Cria formatos, rotas e maneiras melhores de navegar uma situação.",
    "centralDesire": "dar forma a possibilidades novas, úteis ou expressivas; em especial, solução elegante e usável.",
    "centralFear": "ficar preso a repetição sem espaço para inventar ou adaptar; em especial, ver boa ideia virar confusão.",
    "traits": [
      "Criatividade",
      "Pragmatismo"
    ],
    "strengths": [
      "Usa pragmatismo como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver tolerância ao conflito sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 7,
      "organizacao": 6,
      "energia_social": 5,
      "sensibilidade_emocional": 5,
      "autonomia": 6,
      "busca_seguranca": 5,
      "busca_reconhecimento": 5,
      "cuidado_outros": 5,
      "assertividade": 5,
      "tolerancia_conflito": 4,
      "pragmatismo": 7,
      "criatividade": 8,
      "estabilidade_emocional": 5,
      "ambicao": 5,
      "cooperacao": 5,
      "busca_controle": 5,
      "flexibilidade": 7,
      "introspeccao": 5,
      "idealismo": 5,
      "execucao": 5
    },
    "shadowDimensions": [
      "criatividade",
      "pragmatismo"
    ],
    "growthDimensions": [
      "execucao",
      "tolerancia_conflito"
    ]
  },
  {
    "id": "CRI04",
    "name": "A Improvisadora Criativa",
    "family": "Criadores",
    "summary": "Perfil que usa restrição como material.",
    "description": "Consegue produzir alternativas quando recursos, tempo ou informação são limitados.",
    "centralDesire": "dar forma a possibilidades novas, úteis ou expressivas; em especial, liberdade dentro do limite.",
    "centralFear": "ficar preso a repetição sem espaço para inventar ou adaptar; em especial, depender de cenário perfeito para criar.",
    "traits": [
      "Criatividade",
      "Flexibilidade"
    ],
    "strengths": [
      "Usa criatividade como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver busca de segurança sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 7,
      "organizacao": 5,
      "energia_social": 5,
      "sensibilidade_emocional": 5,
      "autonomia": 6,
      "busca_seguranca": 3,
      "busca_reconhecimento": 5,
      "cuidado_outros": 5,
      "assertividade": 5,
      "tolerancia_conflito": 5,
      "pragmatismo": 5,
      "criatividade": 8,
      "estabilidade_emocional": 6,
      "ambicao": 5,
      "cooperacao": 5,
      "busca_controle": 5,
      "flexibilidade": 9,
      "introspeccao": 5,
      "idealismo": 5,
      "execucao": 5
    },
    "shadowDimensions": [
      "criatividade",
      "flexibilidade"
    ],
    "growthDimensions": [
      "busca_seguranca",
      "organizacao"
    ]
  },
  {
    "id": "CRI05",
    "name": "O Criador Reservado",
    "family": "Criadores",
    "summary": "Perfil que cria melhor em espaço próprio.",
    "description": "Precisa de autonomia e concentração para transformar ideias em algo consistente.",
    "centralDesire": "dar forma a possibilidades novas, úteis ou expressivas; em especial, espaço para elaborar.",
    "centralFear": "ficar preso a repetição sem espaço para inventar ou adaptar; em especial, ser interrompido antes da forma amadurecer.",
    "traits": [
      "Autonomia",
      "Criatividade"
    ],
    "strengths": [
      "Usa criatividade como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver energia social sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 7,
      "organizacao": 5,
      "energia_social": 3,
      "sensibilidade_emocional": 5,
      "autonomia": 8,
      "busca_seguranca": 5,
      "busca_reconhecimento": 5,
      "cuidado_outros": 5,
      "assertividade": 5,
      "tolerancia_conflito": 5,
      "pragmatismo": 5,
      "criatividade": 8,
      "estabilidade_emocional": 5,
      "ambicao": 5,
      "cooperacao": 5,
      "busca_controle": 5,
      "flexibilidade": 7,
      "introspeccao": 7,
      "idealismo": 5,
      "execucao": 5
    },
    "shadowDimensions": [
      "autonomia",
      "criatividade"
    ],
    "growthDimensions": [
      "cooperacao",
      "energia_social"
    ]
  },
  {
    "id": "CRI06",
    "name": "A Curiosa Aplicada",
    "family": "Criadores",
    "summary": "Perfil que aprende para transformar em uso.",
    "description": "Não busca novidade só por novidade; quer testar o que pode melhorar algo concreto.",
    "centralDesire": "dar forma a possibilidades novas, úteis ou expressivas; em especial, aprendizado aplicável.",
    "centralFear": "ficar preso a repetição sem espaço para inventar ou adaptar; em especial, acumular informação sem uso.",
    "traits": [
      "Abertura a novidades",
      "Pragmatismo"
    ],
    "strengths": [
      "Usa abertura a novidades como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver organização sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 8,
      "organizacao": 5,
      "energia_social": 5,
      "sensibilidade_emocional": 5,
      "autonomia": 6,
      "busca_seguranca": 5,
      "busca_reconhecimento": 5,
      "cuidado_outros": 5,
      "assertividade": 5,
      "tolerancia_conflito": 5,
      "pragmatismo": 7,
      "criatividade": 7,
      "estabilidade_emocional": 5,
      "ambicao": 5,
      "cooperacao": 5,
      "busca_controle": 5,
      "flexibilidade": 7,
      "introspeccao": 5,
      "idealismo": 5,
      "execucao": 4
    },
    "shadowDimensions": [
      "abertura_novidades",
      "pragmatismo"
    ],
    "growthDimensions": [
      "execucao",
      "organizacao"
    ]
  },
  {
    "id": "CRI07",
    "name": "O Reformulador Flexível",
    "family": "Criadores",
    "summary": "Perfil que muda a forma sem perder objetivo.",
    "description": "Reconfigura planos, métodos e soluções quando percebe um caminho melhor.",
    "centralDesire": "dar forma a possibilidades novas, úteis ou expressivas; em especial, melhor versão possível.",
    "centralFear": "ficar preso a repetição sem espaço para inventar ou adaptar; em especial, ficar preso ao plano inicial por orgulho.",
    "traits": [
      "Criatividade",
      "Flexibilidade"
    ],
    "strengths": [
      "Usa criatividade como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver busca de segurança sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 7,
      "organizacao": 5,
      "energia_social": 5,
      "sensibilidade_emocional": 5,
      "autonomia": 6,
      "busca_seguranca": 5,
      "busca_reconhecimento": 5,
      "cuidado_outros": 5,
      "assertividade": 5,
      "tolerancia_conflito": 5,
      "pragmatismo": 5,
      "criatividade": 8,
      "estabilidade_emocional": 5,
      "ambicao": 5,
      "cooperacao": 5,
      "busca_controle": 4,
      "flexibilidade": 8,
      "introspeccao": 5,
      "idealismo": 5,
      "execucao": 6
    },
    "shadowDimensions": [
      "criatividade",
      "flexibilidade"
    ],
    "growthDimensions": [
      "busca_controle",
      "busca_seguranca"
    ]
  },
  {
    "id": "CRI08",
    "name": "A Criadora Colaborativa",
    "family": "Criadores",
    "summary": "Perfil que gera ideias em troca com pessoas.",
    "description": "Cria melhor quando conversa, testa e recebe estímulos de ambientes vivos.",
    "centralDesire": "dar forma a possibilidades novas, úteis ou expressivas; em especial, criação compartilhada.",
    "centralFear": "ficar preso a repetição sem espaço para inventar ou adaptar; em especial, isolamento criativo prolongado.",
    "traits": [
      "Cooperação",
      "Criatividade"
    ],
    "strengths": [
      "Usa criatividade como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver introspecção sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 7,
      "organizacao": 5,
      "energia_social": 7,
      "sensibilidade_emocional": 5,
      "autonomia": 6,
      "busca_seguranca": 5,
      "busca_reconhecimento": 5,
      "cuidado_outros": 5,
      "assertividade": 5,
      "tolerancia_conflito": 5,
      "pragmatismo": 5,
      "criatividade": 8,
      "estabilidade_emocional": 5,
      "ambicao": 5,
      "cooperacao": 7,
      "busca_controle": 5,
      "flexibilidade": 7,
      "introspeccao": 4,
      "idealismo": 5,
      "execucao": 5
    },
    "shadowDimensions": [
      "cooperacao",
      "criatividade"
    ],
    "growthDimensions": [
      "introspeccao",
      "organizacao"
    ]
  },
  {
    "id": "CRI09",
    "name": "O Imaginador Prático",
    "family": "Criadores",
    "summary": "Perfil que une possibilidade e consequência.",
    "description": "Tem imaginação, mas procura transformar alternativa em algo que funcione.",
    "centralDesire": "dar forma a possibilidades novas, úteis ou expressivas; em especial, possibilidade útil.",
    "centralFear": "ficar preso a repetição sem espaço para inventar ou adaptar; em especial, sonhar sem construir.",
    "traits": [
      "Criatividade",
      "Pragmatismo"
    ],
    "strengths": [
      "Usa pragmatismo como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver busca de segurança sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 7,
      "organizacao": 5,
      "energia_social": 5,
      "sensibilidade_emocional": 5,
      "autonomia": 6,
      "busca_seguranca": 4,
      "busca_reconhecimento": 5,
      "cuidado_outros": 5,
      "assertividade": 5,
      "tolerancia_conflito": 5,
      "pragmatismo": 7,
      "criatividade": 8,
      "estabilidade_emocional": 5,
      "ambicao": 5,
      "cooperacao": 5,
      "busca_controle": 5,
      "flexibilidade": 7,
      "introspeccao": 5,
      "idealismo": 5,
      "execucao": 6
    },
    "shadowDimensions": [
      "criatividade",
      "pragmatismo"
    ],
    "growthDimensions": [
      "busca_seguranca",
      "organizacao"
    ]
  },
  {
    "id": "CRI10",
    "name": "A Artesã de Soluções",
    "family": "Criadores",
    "summary": "Perfil que valoriza acabamento e adaptação.",
    "description": "Gosta de aperfeiçoar, ajustar detalhes e entregar algo funcional com identidade.",
    "centralDesire": "dar forma a possibilidades novas, úteis ou expressivas; em especial, acabamento com utilidade.",
    "centralFear": "ficar preso a repetição sem espaço para inventar ou adaptar; em especial, perder frescor por excesso de ajuste.",
    "traits": [
      "Criatividade",
      "Execução"
    ],
    "strengths": [
      "Usa criatividade como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver abertura a novidades sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 4,
      "organizacao": 7,
      "energia_social": 5,
      "sensibilidade_emocional": 5,
      "autonomia": 6,
      "busca_seguranca": 5,
      "busca_reconhecimento": 5,
      "cuidado_outros": 5,
      "assertividade": 5,
      "tolerancia_conflito": 5,
      "pragmatismo": 5,
      "criatividade": 7,
      "estabilidade_emocional": 5,
      "ambicao": 5,
      "cooperacao": 5,
      "busca_controle": 5,
      "flexibilidade": 7,
      "introspeccao": 5,
      "idealismo": 5,
      "execucao": 7
    },
    "shadowDimensions": [
      "criatividade",
      "execucao"
    ],
    "growthDimensions": [
      "abertura_novidades",
      "flexibilidade"
    ]
  },
  {
    "id": "GUA01",
    "name": "O Guardião de Valores",
    "family": "Guardiões",
    "summary": "Perfil que protege princípios em decisões práticas.",
    "description": "Procura coerência, respeito e responsabilidade quando escolhas afetam pessoas.",
    "centralDesire": "preservar aquilo que é confiável, justo, seguro ou valioso; em especial, coerência ética.",
    "centralFear": "ver pessoas, valores ou estruturas se desgastarem por descuido; em especial, normalizar o que considera errado.",
    "traits": [
      "Busca de segurança",
      "Idealismo"
    ],
    "strengths": [
      "Usa idealismo como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver tolerância ao conflito sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 5,
      "organizacao": 7,
      "energia_social": 5,
      "sensibilidade_emocional": 5,
      "autonomia": 5,
      "busca_seguranca": 7,
      "busca_reconhecimento": 5,
      "cuidado_outros": 7,
      "assertividade": 6,
      "tolerancia_conflito": 5,
      "pragmatismo": 5,
      "criatividade": 5,
      "estabilidade_emocional": 5,
      "ambicao": 5,
      "cooperacao": 5,
      "busca_controle": 6,
      "flexibilidade": 4,
      "introspeccao": 5,
      "idealismo": 8,
      "execucao": 5
    },
    "shadowDimensions": [
      "busca_seguranca",
      "idealismo"
    ],
    "growthDimensions": [
      "flexibilidade",
      "tolerancia_conflito"
    ]
  },
  {
    "id": "GUA02",
    "name": "A Protetora de Rotina",
    "family": "Guardiões",
    "summary": "Perfil que faz da estabilidade uma forma de cuidado.",
    "description": "Entende que previsibilidade, rotina e constância protegem pessoas e resultados.",
    "centralDesire": "preservar aquilo que é confiável, justo, seguro ou valioso; em especial, segurança cotidiana.",
    "centralFear": "ver pessoas, valores ou estruturas se desgastarem por descuido; em especial, ver cuidado virar improviso instável.",
    "traits": [
      "Busca de segurança",
      "Organização"
    ],
    "strengths": [
      "Usa busca de segurança como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver abertura a novidades sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 3,
      "organizacao": 8,
      "energia_social": 5,
      "sensibilidade_emocional": 5,
      "autonomia": 5,
      "busca_seguranca": 9,
      "busca_reconhecimento": 5,
      "cuidado_outros": 7,
      "assertividade": 5,
      "tolerancia_conflito": 5,
      "pragmatismo": 5,
      "criatividade": 5,
      "estabilidade_emocional": 5,
      "ambicao": 5,
      "cooperacao": 5,
      "busca_controle": 6,
      "flexibilidade": 5,
      "introspeccao": 5,
      "idealismo": 6,
      "execucao": 5
    },
    "shadowDimensions": [
      "busca_seguranca",
      "organizacao"
    ],
    "growthDimensions": [
      "abertura_novidades",
      "flexibilidade"
    ]
  },
  {
    "id": "GUA03",
    "name": "O Zelador de Acordos",
    "family": "Guardiões",
    "summary": "Perfil que leva combinados a sério.",
    "description": "Acredita que confiança depende de palavra, clareza e responsabilidade cumprida.",
    "centralDesire": "preservar aquilo que é confiável, justo, seguro ou valioso; em especial, confiança preservada.",
    "centralFear": "ver pessoas, valores ou estruturas se desgastarem por descuido; em especial, ser cercado por promessas frágeis.",
    "traits": [
      "Idealismo",
      "Organização"
    ],
    "strengths": [
      "Usa idealismo como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver tolerância ao conflito sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 5,
      "organizacao": 7,
      "energia_social": 4,
      "sensibilidade_emocional": 5,
      "autonomia": 5,
      "busca_seguranca": 8,
      "busca_reconhecimento": 5,
      "cuidado_outros": 7,
      "assertividade": 5,
      "tolerancia_conflito": 5,
      "pragmatismo": 5,
      "criatividade": 5,
      "estabilidade_emocional": 5,
      "ambicao": 5,
      "cooperacao": 5,
      "busca_controle": 6,
      "flexibilidade": 5,
      "introspeccao": 5,
      "idealismo": 7,
      "execucao": 5
    },
    "shadowDimensions": [
      "idealismo",
      "organizacao"
    ],
    "growthDimensions": [
      "energia_social",
      "tolerancia_conflito"
    ]
  },
  {
    "id": "GUA04",
    "name": "A Guardiã Comunitária",
    "family": "Guardiões",
    "summary": "Perfil que protege pertencimento e continuidade.",
    "description": "Valoriza grupo, tradição, memória e redes de apoio estáveis.",
    "centralDesire": "preservar aquilo que é confiável, justo, seguro ou valioso; em especial, pertencimento seguro.",
    "centralFear": "ver pessoas, valores ou estruturas se desgastarem por descuido; em especial, perder laços por descuido.",
    "traits": [
      "Busca de segurança",
      "Cooperação"
    ],
    "strengths": [
      "Usa busca de segurança como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver assertividade sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 5,
      "organizacao": 7,
      "energia_social": 5,
      "sensibilidade_emocional": 5,
      "autonomia": 4,
      "busca_seguranca": 8,
      "busca_reconhecimento": 5,
      "cuidado_outros": 7,
      "assertividade": 5,
      "tolerancia_conflito": 5,
      "pragmatismo": 5,
      "criatividade": 5,
      "estabilidade_emocional": 5,
      "ambicao": 5,
      "cooperacao": 8,
      "busca_controle": 6,
      "flexibilidade": 5,
      "introspeccao": 5,
      "idealismo": 6,
      "execucao": 5
    },
    "shadowDimensions": [
      "busca_seguranca",
      "cooperacao"
    ],
    "growthDimensions": [
      "assertividade",
      "autonomia"
    ]
  },
  {
    "id": "GUA05",
    "name": "O Fiscal Construtivo",
    "family": "Guardiões",
    "summary": "Perfil que aponta falhas para evitar dano maior.",
    "description": "Percebe risco, cobra correção e prefere desconforto preventivo a problema futuro.",
    "centralDesire": "preservar aquilo que é confiável, justo, seguro ou valioso; em especial, prevenção responsável.",
    "centralFear": "ver pessoas, valores ou estruturas se desgastarem por descuido; em especial, ser ignorado antes do problema aparecer.",
    "traits": [
      "Busca de controle",
      "Organização"
    ],
    "strengths": [
      "Usa busca de controle como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver sensibilidade emocional sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 5,
      "organizacao": 7,
      "energia_social": 5,
      "sensibilidade_emocional": 4,
      "autonomia": 5,
      "busca_seguranca": 8,
      "busca_reconhecimento": 5,
      "cuidado_outros": 7,
      "assertividade": 6,
      "tolerancia_conflito": 5,
      "pragmatismo": 5,
      "criatividade": 5,
      "estabilidade_emocional": 5,
      "ambicao": 5,
      "cooperacao": 5,
      "busca_controle": 8,
      "flexibilidade": 5,
      "introspeccao": 5,
      "idealismo": 6,
      "execucao": 5
    },
    "shadowDimensions": [
      "busca_controle",
      "organizacao"
    ],
    "growthDimensions": [
      "cooperacao",
      "sensibilidade_emocional"
    ]
  },
  {
    "id": "GUA06",
    "name": "A Conservadora Flexível",
    "family": "Guardiões",
    "summary": "Perfil que preserva o que funciona e ajusta o necessário.",
    "description": "Não rejeita mudança, mas pede motivo, cuidado e transição responsável.",
    "centralDesire": "preservar aquilo que é confiável, justo, seguro ou valioso; em especial, mudança segura.",
    "centralFear": "ver pessoas, valores ou estruturas se desgastarem por descuido; em especial, trocar estabilidade por moda passageira.",
    "traits": [
      "Busca de segurança",
      "Pragmatismo"
    ],
    "strengths": [
      "Usa busca de segurança como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver abertura a novidades sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 4,
      "organizacao": 7,
      "energia_social": 5,
      "sensibilidade_emocional": 5,
      "autonomia": 5,
      "busca_seguranca": 8,
      "busca_reconhecimento": 5,
      "cuidado_outros": 7,
      "assertividade": 5,
      "tolerancia_conflito": 5,
      "pragmatismo": 7,
      "criatividade": 5,
      "estabilidade_emocional": 5,
      "ambicao": 5,
      "cooperacao": 5,
      "busca_controle": 6,
      "flexibilidade": 6,
      "introspeccao": 5,
      "idealismo": 6,
      "execucao": 5
    },
    "shadowDimensions": [
      "busca_seguranca",
      "pragmatismo"
    ],
    "growthDimensions": [
      "abertura_novidades",
      "criatividade"
    ]
  },
  {
    "id": "GUA07",
    "name": "O Guardião Silencioso",
    "family": "Guardiões",
    "summary": "Perfil que protege sem espetáculo.",
    "description": "Age nos bastidores, evita exposição e sustenta estabilidade com presença discreta.",
    "centralDesire": "preservar aquilo que é confiável, justo, seguro ou valioso; em especial, proteção discreta.",
    "centralFear": "ver pessoas, valores ou estruturas se desgastarem por descuido; em especial, só ser notado quando algo falha.",
    "traits": [
      "Busca de segurança",
      "Cuidado com os outros"
    ],
    "strengths": [
      "Usa busca de segurança como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver energia social sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 5,
      "organizacao": 7,
      "energia_social": 5,
      "sensibilidade_emocional": 5,
      "autonomia": 5,
      "busca_seguranca": 8,
      "busca_reconhecimento": 3,
      "cuidado_outros": 7,
      "assertividade": 5,
      "tolerancia_conflito": 5,
      "pragmatismo": 5,
      "criatividade": 5,
      "estabilidade_emocional": 5,
      "ambicao": 5,
      "cooperacao": 5,
      "busca_controle": 6,
      "flexibilidade": 5,
      "introspeccao": 7,
      "idealismo": 6,
      "execucao": 5
    },
    "shadowDimensions": [
      "busca_seguranca",
      "cuidado_outros"
    ],
    "growthDimensions": [
      "busca_reconhecimento",
      "energia_social"
    ]
  },
  {
    "id": "GUA08",
    "name": "A Responsável Firme",
    "family": "Guardiões",
    "summary": "Perfil que assume deveres com seriedade.",
    "description": "Tende a cumprir o que prometeu e espera o mesmo dos outros.",
    "centralDesire": "preservar aquilo que é confiável, justo, seguro ou valioso; em especial, responsabilidade recíproca.",
    "centralFear": "ver pessoas, valores ou estruturas se desgastarem por descuido; em especial, carregar peso por pessoas irresponsáveis.",
    "traits": [
      "Execução",
      "Idealismo"
    ],
    "strengths": [
      "Usa idealismo como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver flexibilidade sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 5,
      "organizacao": 7,
      "energia_social": 5,
      "sensibilidade_emocional": 5,
      "autonomia": 5,
      "busca_seguranca": 8,
      "busca_reconhecimento": 5,
      "cuidado_outros": 7,
      "assertividade": 5,
      "tolerancia_conflito": 5,
      "pragmatismo": 5,
      "criatividade": 5,
      "estabilidade_emocional": 5,
      "ambicao": 5,
      "cooperacao": 5,
      "busca_controle": 6,
      "flexibilidade": 4,
      "introspeccao": 5,
      "idealismo": 7,
      "execucao": 8
    },
    "shadowDimensions": [
      "execucao",
      "idealismo"
    ],
    "growthDimensions": [
      "cuidado_outros",
      "flexibilidade"
    ]
  },
  {
    "id": "GUA09",
    "name": "O Protetor Estratégico",
    "family": "Guardiões",
    "summary": "Perfil que antecipa risco para proteger pessoas e projetos.",
    "description": "Pensa em contingência, segurança e consequências antes de agir.",
    "centralDesire": "preservar aquilo que é confiável, justo, seguro ou valioso; em especial, proteção inteligente.",
    "centralFear": "ver pessoas, valores ou estruturas se desgastarem por descuido; em especial, ser chamado de exagerado antes do risco aparecer.",
    "traits": [
      "Busca de segurança",
      "Pragmatismo"
    ],
    "strengths": [
      "Usa busca de segurança como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver abertura a novidades sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 4,
      "organizacao": 7,
      "energia_social": 5,
      "sensibilidade_emocional": 5,
      "autonomia": 5,
      "busca_seguranca": 8,
      "busca_reconhecimento": 5,
      "cuidado_outros": 7,
      "assertividade": 5,
      "tolerancia_conflito": 5,
      "pragmatismo": 8,
      "criatividade": 5,
      "estabilidade_emocional": 5,
      "ambicao": 5,
      "cooperacao": 5,
      "busca_controle": 7,
      "flexibilidade": 5,
      "introspeccao": 5,
      "idealismo": 6,
      "execucao": 5
    },
    "shadowDimensions": [
      "busca_seguranca",
      "pragmatismo"
    ],
    "growthDimensions": [
      "abertura_novidades",
      "cooperacao"
    ]
  },
  {
    "id": "GUA10",
    "name": "A Guardiã de Confiança",
    "family": "Guardiões",
    "summary": "Perfil que constrói segurança por consistência relacional.",
    "description": "Valoriza presença, previsibilidade e cuidado no modo como as pessoas se tratam.",
    "centralDesire": "preservar aquilo que é confiável, justo, seguro ou valioso; em especial, confiança estável.",
    "centralFear": "ver pessoas, valores ou estruturas se desgastarem por descuido; em especial, vínculo sem reciprocidade.",
    "traits": [
      "Cooperação",
      "Cuidado com os outros"
    ],
    "strengths": [
      "Usa cooperação como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver assertividade sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 5,
      "organizacao": 7,
      "energia_social": 5,
      "sensibilidade_emocional": 5,
      "autonomia": 5,
      "busca_seguranca": 7,
      "busca_reconhecimento": 5,
      "cuidado_outros": 8,
      "assertividade": 4,
      "tolerancia_conflito": 5,
      "pragmatismo": 5,
      "criatividade": 5,
      "estabilidade_emocional": 5,
      "ambicao": 5,
      "cooperacao": 7,
      "busca_controle": 6,
      "flexibilidade": 5,
      "introspeccao": 5,
      "idealismo": 6,
      "execucao": 5
    },
    "shadowDimensions": [
      "cooperacao",
      "cuidado_outros"
    ],
    "growthDimensions": [
      "assertividade",
      "autonomia"
    ]
  },
  {
    "id": "PAC01",
    "name": "O Pacificador Realista",
    "family": "Pacificadores",
    "summary": "Perfil que reduz conflito sem negar problema.",
    "description": "Busca convivência possível, mas entende que solução exige clareza prática.",
    "centralDesire": "criar convivência possível, reduzir ruídos e sustentar pontes; em especial, paz funcional.",
    "centralFear": "viver em tensão constante ou perder relações por conflitos mal cuidados; em especial, ver tensão virar desgaste permanente.",
    "traits": [
      "Cooperação",
      "Tolerância ao conflito"
    ],
    "strengths": [
      "Usa tolerância ao conflito como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver assertividade sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 5,
      "organizacao": 5,
      "energia_social": 5,
      "sensibilidade_emocional": 6,
      "autonomia": 5,
      "busca_seguranca": 5,
      "busca_reconhecimento": 5,
      "cuidado_outros": 7,
      "assertividade": 4,
      "tolerancia_conflito": 8,
      "pragmatismo": 7,
      "criatividade": 5,
      "estabilidade_emocional": 6,
      "ambicao": 5,
      "cooperacao": 8,
      "busca_controle": 5,
      "flexibilidade": 5,
      "introspeccao": 5,
      "idealismo": 5,
      "execucao": 5
    },
    "shadowDimensions": [
      "cooperacao",
      "tolerancia_conflito"
    ],
    "growthDimensions": [
      "assertividade",
      "execucao"
    ]
  },
  {
    "id": "PAC02",
    "name": "A Diplomata Firme",
    "family": "Pacificadores",
    "summary": "Perfil que une tato e posicionamento.",
    "description": "Consegue falar de temas difíceis com respeito e sustentação de limites.",
    "centralDesire": "criar convivência possível, reduzir ruídos e sustentar pontes; em especial, acordo justo.",
    "centralFear": "viver em tensão constante ou perder relações por conflitos mal cuidados; em especial, confundir paz com omissão.",
    "traits": [
      "Assertividade",
      "Tolerância ao conflito"
    ],
    "strengths": [
      "Usa tolerância ao conflito como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver busca de controle sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 5,
      "organizacao": 5,
      "energia_social": 5,
      "sensibilidade_emocional": 6,
      "autonomia": 5,
      "busca_seguranca": 5,
      "busca_reconhecimento": 5,
      "cuidado_outros": 7,
      "assertividade": 7,
      "tolerancia_conflito": 8,
      "pragmatismo": 5,
      "criatividade": 5,
      "estabilidade_emocional": 6,
      "ambicao": 5,
      "cooperacao": 7,
      "busca_controle": 4,
      "flexibilidade": 5,
      "introspeccao": 5,
      "idealismo": 5,
      "execucao": 5
    },
    "shadowDimensions": [
      "assertividade",
      "tolerancia_conflito"
    ],
    "growthDimensions": [
      "autonomia",
      "busca_controle"
    ]
  },
  {
    "id": "PAC03",
    "name": "O Conciliador Paciente",
    "family": "Pacificadores",
    "summary": "Perfil que dá tempo para pessoas se reorganizarem.",
    "description": "Tolera ritmos diferentes e prefere construir entendimento antes de decidir.",
    "centralDesire": "criar convivência possível, reduzir ruídos e sustentar pontes; em especial, tempo para reparar.",
    "centralFear": "viver em tensão constante ou perder relações por conflitos mal cuidados; em especial, forçar conclusão antes da escuta.",
    "traits": [
      "Cooperação",
      "Estabilidade emocional"
    ],
    "strengths": [
      "Usa estabilidade emocional como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver assertividade sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 5,
      "organizacao": 5,
      "energia_social": 5,
      "sensibilidade_emocional": 6,
      "autonomia": 5,
      "busca_seguranca": 5,
      "busca_reconhecimento": 5,
      "cuidado_outros": 7,
      "assertividade": 5,
      "tolerancia_conflito": 7,
      "pragmatismo": 5,
      "criatividade": 5,
      "estabilidade_emocional": 7,
      "ambicao": 4,
      "cooperacao": 8,
      "busca_controle": 5,
      "flexibilidade": 5,
      "introspeccao": 5,
      "idealismo": 5,
      "execucao": 5
    },
    "shadowDimensions": [
      "cooperacao",
      "estabilidade_emocional"
    ],
    "growthDimensions": [
      "ambicao",
      "assertividade"
    ]
  },
  {
    "id": "PAC04",
    "name": "A Negociadora Serena",
    "family": "Pacificadores",
    "summary": "Perfil que mantém calma para criar saída.",
    "description": "Em tensão, busca alternativas e reduz reatividade para manter diálogo.",
    "centralDesire": "criar convivência possível, reduzir ruídos e sustentar pontes; em especial, saída negociada.",
    "centralFear": "viver em tensão constante ou perder relações por conflitos mal cuidados; em especial, ser arrastada por emoção coletiva.",
    "traits": [
      "Estabilidade emocional",
      "Tolerância ao conflito"
    ],
    "strengths": [
      "Usa tolerância ao conflito como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver assertividade sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 5,
      "organizacao": 5,
      "energia_social": 5,
      "sensibilidade_emocional": 4,
      "autonomia": 5,
      "busca_seguranca": 5,
      "busca_reconhecimento": 5,
      "cuidado_outros": 7,
      "assertividade": 5,
      "tolerancia_conflito": 8,
      "pragmatismo": 6,
      "criatividade": 5,
      "estabilidade_emocional": 8,
      "ambicao": 5,
      "cooperacao": 8,
      "busca_controle": 5,
      "flexibilidade": 5,
      "introspeccao": 5,
      "idealismo": 5,
      "execucao": 5
    },
    "shadowDimensions": [
      "estabilidade_emocional",
      "tolerancia_conflito"
    ],
    "growthDimensions": [
      "assertividade",
      "sensibilidade_emocional"
    ]
  },
  {
    "id": "PAC05",
    "name": "O Harmonizador Social",
    "family": "Pacificadores",
    "summary": "Perfil que cuida do clima do grupo.",
    "description": "Percebe desconfortos e tenta preservar participação, respeito e pertencimento.",
    "centralDesire": "criar convivência possível, reduzir ruídos e sustentar pontes; em especial, ambiente seguro.",
    "centralFear": "viver em tensão constante ou perder relações por conflitos mal cuidados; em especial, ver pessoas se afastarem por ruído acumulado.",
    "traits": [
      "Cooperação",
      "Cuidado com os outros"
    ],
    "strengths": [
      "Usa cooperação como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver busca de controle sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 5,
      "organizacao": 5,
      "energia_social": 7,
      "sensibilidade_emocional": 6,
      "autonomia": 5,
      "busca_seguranca": 5,
      "busca_reconhecimento": 5,
      "cuidado_outros": 7,
      "assertividade": 5,
      "tolerancia_conflito": 7,
      "pragmatismo": 5,
      "criatividade": 5,
      "estabilidade_emocional": 6,
      "ambicao": 5,
      "cooperacao": 8,
      "busca_controle": 4,
      "flexibilidade": 5,
      "introspeccao": 5,
      "idealismo": 5,
      "execucao": 5
    },
    "shadowDimensions": [
      "cooperacao",
      "cuidado_outros"
    ],
    "growthDimensions": [
      "busca_controle",
      "organizacao"
    ]
  },
  {
    "id": "PAC06",
    "name": "A Ponte entre Diferenças",
    "family": "Pacificadores",
    "summary": "Perfil que aproxima perspectivas sem apagar diferenças.",
    "description": "Consegue traduzir lados diversos e sustentar diversidade de opinião.",
    "centralDesire": "criar convivência possível, reduzir ruídos e sustentar pontes; em especial, ponte real.",
    "centralFear": "viver em tensão constante ou perder relações por conflitos mal cuidados; em especial, ser pressionada a escolher lados cedo demais.",
    "traits": [
      "Cooperação",
      "Tolerância ao conflito"
    ],
    "strengths": [
      "Usa tolerância ao conflito como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver assertividade sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 5,
      "organizacao": 5,
      "energia_social": 5,
      "sensibilidade_emocional": 6,
      "autonomia": 5,
      "busca_seguranca": 4,
      "busca_reconhecimento": 5,
      "cuidado_outros": 7,
      "assertividade": 5,
      "tolerancia_conflito": 8,
      "pragmatismo": 5,
      "criatividade": 5,
      "estabilidade_emocional": 6,
      "ambicao": 5,
      "cooperacao": 8,
      "busca_controle": 5,
      "flexibilidade": 7,
      "introspeccao": 5,
      "idealismo": 5,
      "execucao": 5
    },
    "shadowDimensions": [
      "cooperacao",
      "tolerancia_conflito"
    ],
    "growthDimensions": [
      "assertividade",
      "busca_seguranca"
    ]
  },
  {
    "id": "PAC07",
    "name": "O Reparador de Ruídos",
    "family": "Pacificadores",
    "summary": "Perfil que detecta mal-entendidos e ajusta comunicação.",
    "description": "Prefere corrigir pequenos ruídos antes que virem conflito grande.",
    "centralDesire": "criar convivência possível, reduzir ruídos e sustentar pontes; em especial, reparo precoce.",
    "centralFear": "viver em tensão constante ou perder relações por conflitos mal cuidados; em especial, deixar ruído pequeno virar ruptura.",
    "traits": [
      "Cooperação",
      "Sensibilidade emocional"
    ],
    "strengths": [
      "Usa sensibilidade emocional como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver assertividade sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 5,
      "organizacao": 5,
      "energia_social": 5,
      "sensibilidade_emocional": 7,
      "autonomia": 4,
      "busca_seguranca": 5,
      "busca_reconhecimento": 5,
      "cuidado_outros": 7,
      "assertividade": 5,
      "tolerancia_conflito": 7,
      "pragmatismo": 6,
      "criatividade": 5,
      "estabilidade_emocional": 6,
      "ambicao": 5,
      "cooperacao": 8,
      "busca_controle": 5,
      "flexibilidade": 5,
      "introspeccao": 5,
      "idealismo": 5,
      "execucao": 5
    },
    "shadowDimensions": [
      "cooperacao",
      "sensibilidade_emocional"
    ],
    "growthDimensions": [
      "assertividade",
      "autonomia"
    ]
  },
  {
    "id": "PAC08",
    "name": "A Moderadora Justa",
    "family": "Pacificadores",
    "summary": "Perfil que distribui voz e responsabilidade.",
    "description": "Busca equilíbrio entre escuta, regra e consequência em decisões coletivas.",
    "centralDesire": "criar convivência possível, reduzir ruídos e sustentar pontes; em especial, justiça relacional.",
    "centralFear": "viver em tensão constante ou perder relações por conflitos mal cuidados; em especial, ser vista como parcial.",
    "traits": [
      "Cooperação",
      "Idealismo"
    ],
    "strengths": [
      "Usa idealismo como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver busca de reconhecimento sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 5,
      "organizacao": 5,
      "energia_social": 5,
      "sensibilidade_emocional": 6,
      "autonomia": 5,
      "busca_seguranca": 5,
      "busca_reconhecimento": 3,
      "cuidado_outros": 7,
      "assertividade": 5,
      "tolerancia_conflito": 7,
      "pragmatismo": 5,
      "criatividade": 5,
      "estabilidade_emocional": 6,
      "ambicao": 5,
      "cooperacao": 8,
      "busca_controle": 5,
      "flexibilidade": 5,
      "introspeccao": 5,
      "idealismo": 7,
      "execucao": 5
    },
    "shadowDimensions": [
      "cooperacao",
      "idealismo"
    ],
    "growthDimensions": [
      "busca_reconhecimento",
      "execucao"
    ]
  },
  {
    "id": "PAC09",
    "name": "O Calmo em Crise",
    "family": "Pacificadores",
    "summary": "Perfil que mantém presença quando todos aceleram.",
    "description": "Ajuda a reduzir pânico, organizar diálogo e encontrar próximo passo.",
    "centralDesire": "criar convivência possível, reduzir ruídos e sustentar pontes; em especial, estabilidade coletiva.",
    "centralFear": "viver em tensão constante ou perder relações por conflitos mal cuidados; em especial, perder função em ambientes caóticos demais.",
    "traits": [
      "Estabilidade emocional",
      "Tolerância ao conflito"
    ],
    "strengths": [
      "Usa tolerância ao conflito como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver assertividade sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 5,
      "organizacao": 5,
      "energia_social": 5,
      "sensibilidade_emocional": 6,
      "autonomia": 5,
      "busca_seguranca": 5,
      "busca_reconhecimento": 5,
      "cuidado_outros": 7,
      "assertividade": 5,
      "tolerancia_conflito": 7,
      "pragmatismo": 6,
      "criatividade": 5,
      "estabilidade_emocional": 9,
      "ambicao": 4,
      "cooperacao": 8,
      "busca_controle": 5,
      "flexibilidade": 5,
      "introspeccao": 5,
      "idealismo": 5,
      "execucao": 5
    },
    "shadowDimensions": [
      "estabilidade_emocional",
      "tolerancia_conflito"
    ],
    "growthDimensions": [
      "ambicao",
      "assertividade"
    ]
  },
  {
    "id": "PAC10",
    "name": "A Pacificadora de Limites",
    "family": "Pacificadores",
    "summary": "Perfil que protege paz sem se anular.",
    "description": "Entende que convivência boa exige respeito, limite e responsabilidade mútua.",
    "centralDesire": "criar convivência possível, reduzir ruídos e sustentar pontes; em especial, paz com respeito.",
    "centralFear": "viver em tensão constante ou perder relações por conflitos mal cuidados; em especial, ceder demais para evitar tensão.",
    "traits": [
      "Assertividade",
      "Cooperação"
    ],
    "strengths": [
      "Usa assertividade como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver busca de segurança sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 5,
      "organizacao": 5,
      "energia_social": 5,
      "sensibilidade_emocional": 6,
      "autonomia": 5,
      "busca_seguranca": 4,
      "busca_reconhecimento": 5,
      "cuidado_outros": 6,
      "assertividade": 7,
      "tolerancia_conflito": 7,
      "pragmatismo": 5,
      "criatividade": 5,
      "estabilidade_emocional": 6,
      "ambicao": 5,
      "cooperacao": 8,
      "busca_controle": 5,
      "flexibilidade": 5,
      "introspeccao": 5,
      "idealismo": 5,
      "execucao": 5
    },
    "shadowDimensions": [
      "assertividade",
      "cooperacao"
    ],
    "growthDimensions": [
      "autonomia",
      "busca_seguranca"
    ]
  },
  {
    "id": "IDE01",
    "name": "O Idealista Concreto",
    "family": "Idealistas",
    "summary": "Perfil que transforma valor em prática possível.",
    "description": "Procura agir com coerência, mas busca caminhos aplicáveis e sustentáveis.",
    "centralDesire": "agir com coerência entre valores, escolhas e impacto; em especial, valor em ação.",
    "centralFear": "trair princípios importantes ou normalizar o que considera injusto; em especial, ficar apenas na intenção.",
    "traits": [
      "Idealismo",
      "Pragmatismo"
    ],
    "strengths": [
      "Usa idealismo como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver estabilidade emocional sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 5,
      "organizacao": 5,
      "energia_social": 5,
      "sensibilidade_emocional": 5,
      "autonomia": 5,
      "busca_seguranca": 5,
      "busca_reconhecimento": 5,
      "cuidado_outros": 6,
      "assertividade": 6,
      "tolerancia_conflito": 5,
      "pragmatismo": 7,
      "criatividade": 5,
      "estabilidade_emocional": 5,
      "ambicao": 5,
      "cooperacao": 5,
      "busca_controle": 5,
      "flexibilidade": 4,
      "introspeccao": 6,
      "idealismo": 9,
      "execucao": 6
    },
    "shadowDimensions": [
      "idealismo",
      "pragmatismo"
    ],
    "growthDimensions": [
      "estabilidade_emocional",
      "flexibilidade"
    ]
  },
  {
    "id": "IDE02",
    "name": "A Reformadora Ética",
    "family": "Idealistas",
    "summary": "Perfil que questiona estruturas quando percebe injustiça.",
    "description": "Tem sensibilidade para incoerência e coragem para defender mudanças necessárias.",
    "centralDesire": "agir com coerência entre valores, escolhas e impacto; em especial, melhorar o que está errado.",
    "centralFear": "trair princípios importantes ou normalizar o que considera injusto; em especial, normalizar injustiça por conveniência.",
    "traits": [
      "Assertividade",
      "Idealismo"
    ],
    "strengths": [
      "Usa assertividade como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver tolerância ao conflito sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 5,
      "organizacao": 5,
      "energia_social": 5,
      "sensibilidade_emocional": 5,
      "autonomia": 5,
      "busca_seguranca": 5,
      "busca_reconhecimento": 5,
      "cuidado_outros": 6,
      "assertividade": 7,
      "tolerancia_conflito": 4,
      "pragmatismo": 5,
      "criatividade": 5,
      "estabilidade_emocional": 5,
      "ambicao": 6,
      "cooperacao": 5,
      "busca_controle": 5,
      "flexibilidade": 5,
      "introspeccao": 6,
      "idealismo": 9,
      "execucao": 5
    },
    "shadowDimensions": [
      "assertividade",
      "idealismo"
    ],
    "growthDimensions": [
      "pragmatismo",
      "tolerancia_conflito"
    ]
  },
  {
    "id": "IDE03",
    "name": "O Orientado por Propósito",
    "family": "Idealistas",
    "summary": "Perfil que precisa entender o sentido do esforço.",
    "description": "Funciona melhor quando trabalho, relação ou rotina se conectam a algo significativo.",
    "centralDesire": "agir com coerência entre valores, escolhas e impacto; em especial, sentido para persistir.",
    "centralFear": "trair princípios importantes ou normalizar o que considera injusto; em especial, viver em modo automático.",
    "traits": [
      "Idealismo",
      "Introspecção"
    ],
    "strengths": [
      "Usa idealismo como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver pragmatismo sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 5,
      "organizacao": 5,
      "energia_social": 5,
      "sensibilidade_emocional": 5,
      "autonomia": 5,
      "busca_seguranca": 5,
      "busca_reconhecimento": 5,
      "cuidado_outros": 6,
      "assertividade": 6,
      "tolerancia_conflito": 5,
      "pragmatismo": 4,
      "criatividade": 5,
      "estabilidade_emocional": 5,
      "ambicao": 5,
      "cooperacao": 5,
      "busca_controle": 5,
      "flexibilidade": 5,
      "introspeccao": 7,
      "idealismo": 8,
      "execucao": 5
    },
    "shadowDimensions": [
      "idealismo",
      "introspeccao"
    ],
    "growthDimensions": [
      "execucao",
      "pragmatismo"
    ]
  },
  {
    "id": "IDE04",
    "name": "A Defensora Coerente",
    "family": "Idealistas",
    "summary": "Perfil que sustenta valores mesmo sob pressão.",
    "description": "Prefere lidar com desconforto a agir contra princípios importantes.",
    "centralDesire": "agir com coerência entre valores, escolhas e impacto; em especial, coerência pessoal.",
    "centralFear": "trair princípios importantes ou normalizar o que considera injusto; em especial, ceder por medo de desagradar.",
    "traits": [
      "Assertividade",
      "Idealismo"
    ],
    "strengths": [
      "Usa assertividade como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver flexibilidade sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 5,
      "organizacao": 5,
      "energia_social": 5,
      "sensibilidade_emocional": 5,
      "autonomia": 5,
      "busca_seguranca": 5,
      "busca_reconhecimento": 5,
      "cuidado_outros": 6,
      "assertividade": 8,
      "tolerancia_conflito": 5,
      "pragmatismo": 5,
      "criatividade": 5,
      "estabilidade_emocional": 6,
      "ambicao": 5,
      "cooperacao": 4,
      "busca_controle": 5,
      "flexibilidade": 5,
      "introspeccao": 6,
      "idealismo": 8,
      "execucao": 5
    },
    "shadowDimensions": [
      "assertividade",
      "idealismo"
    ],
    "growthDimensions": [
      "cooperacao",
      "flexibilidade"
    ]
  },
  {
    "id": "IDE05",
    "name": "O Humanista Prático",
    "family": "Idealistas",
    "summary": "Perfil que valoriza pessoas sem abandonar realidade.",
    "description": "Procura soluções que considerem impacto humano e viabilidade concreta.",
    "centralDesire": "agir com coerência entre valores, escolhas e impacto; em especial, resultado humano e possível.",
    "centralFear": "trair princípios importantes ou normalizar o que considera injusto; em especial, escolher eficiência que desumaniza.",
    "traits": [
      "Cuidado com os outros",
      "Idealismo"
    ],
    "strengths": [
      "Usa idealismo como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver busca de controle sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 5,
      "organizacao": 5,
      "energia_social": 5,
      "sensibilidade_emocional": 5,
      "autonomia": 5,
      "busca_seguranca": 5,
      "busca_reconhecimento": 5,
      "cuidado_outros": 7,
      "assertividade": 6,
      "tolerancia_conflito": 5,
      "pragmatismo": 7,
      "criatividade": 5,
      "estabilidade_emocional": 5,
      "ambicao": 5,
      "cooperacao": 5,
      "busca_controle": 4,
      "flexibilidade": 5,
      "introspeccao": 6,
      "idealismo": 8,
      "execucao": 5
    },
    "shadowDimensions": [
      "cuidado_outros",
      "idealismo"
    ],
    "growthDimensions": [
      "busca_controle",
      "execucao"
    ]
  },
  {
    "id": "IDE06",
    "name": "A Aprendiz Permanente",
    "family": "Idealistas",
    "summary": "Perfil que vê crescimento como valor de vida.",
    "description": "Busca aprender, revisar pontos de vista e melhorar com experiência.",
    "centralDesire": "agir com coerência entre valores, escolhas e impacto; em especial, evolução contínua.",
    "centralFear": "trair princípios importantes ou normalizar o que considera injusto; em especial, ficar presa a certezas antigas.",
    "traits": [
      "Abertura a novidades",
      "Introspecção"
    ],
    "strengths": [
      "Usa abertura a novidades como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver busca de segurança sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 8,
      "organizacao": 5,
      "energia_social": 5,
      "sensibilidade_emocional": 5,
      "autonomia": 5,
      "busca_seguranca": 4,
      "busca_reconhecimento": 5,
      "cuidado_outros": 6,
      "assertividade": 6,
      "tolerancia_conflito": 5,
      "pragmatismo": 5,
      "criatividade": 5,
      "estabilidade_emocional": 5,
      "ambicao": 5,
      "cooperacao": 5,
      "busca_controle": 5,
      "flexibilidade": 5,
      "introspeccao": 7,
      "idealismo": 7,
      "execucao": 5
    },
    "shadowDimensions": [
      "abertura_novidades",
      "introspeccao"
    ],
    "growthDimensions": [
      "busca_seguranca",
      "execucao"
    ]
  },
  {
    "id": "IDE07",
    "name": "O Integrador Comunitário",
    "family": "Idealistas",
    "summary": "Perfil que quer contribuição com pertencimento.",
    "description": "Acredita que crescimento pessoal e responsabilidade coletiva podem caminhar juntos.",
    "centralDesire": "agir com coerência entre valores, escolhas e impacto; em especial, comunidade com sentido.",
    "centralFear": "trair princípios importantes ou normalizar o que considera injusto; em especial, individualismo sem vínculo.",
    "traits": [
      "Cooperação",
      "Idealismo"
    ],
    "strengths": [
      "Usa idealismo como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver assertividade sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 5,
      "organizacao": 5,
      "energia_social": 5,
      "sensibilidade_emocional": 5,
      "autonomia": 4,
      "busca_seguranca": 5,
      "busca_reconhecimento": 5,
      "cuidado_outros": 7,
      "assertividade": 6,
      "tolerancia_conflito": 5,
      "pragmatismo": 5,
      "criatividade": 5,
      "estabilidade_emocional": 5,
      "ambicao": 5,
      "cooperacao": 8,
      "busca_controle": 5,
      "flexibilidade": 5,
      "introspeccao": 6,
      "idealismo": 8,
      "execucao": 5
    },
    "shadowDimensions": [
      "cooperacao",
      "idealismo"
    ],
    "growthDimensions": [
      "assertividade",
      "autonomia"
    ]
  },
  {
    "id": "IDE08",
    "name": "A Visionária Responsável",
    "family": "Idealistas",
    "summary": "Perfil que imagina futuro, mas respeita consequência.",
    "description": "Consegue pensar mudança sem ignorar custo, transição e impacto real.",
    "centralDesire": "agir com coerência entre valores, escolhas e impacto; em especial, futuro melhor possível.",
    "centralFear": "trair princípios importantes ou normalizar o que considera injusto; em especial, idealizar sem construir.",
    "traits": [
      "Criatividade",
      "Idealismo"
    ],
    "strengths": [
      "Usa idealismo como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver execução sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 5,
      "organizacao": 4,
      "energia_social": 5,
      "sensibilidade_emocional": 5,
      "autonomia": 5,
      "busca_seguranca": 5,
      "busca_reconhecimento": 5,
      "cuidado_outros": 6,
      "assertividade": 6,
      "tolerancia_conflito": 5,
      "pragmatismo": 6,
      "criatividade": 7,
      "estabilidade_emocional": 5,
      "ambicao": 5,
      "cooperacao": 5,
      "busca_controle": 5,
      "flexibilidade": 5,
      "introspeccao": 6,
      "idealismo": 8,
      "execucao": 5
    },
    "shadowDimensions": [
      "criatividade",
      "idealismo"
    ],
    "growthDimensions": [
      "execucao",
      "organizacao"
    ]
  },
  {
    "id": "IDE09",
    "name": "O Corajoso de Princípios",
    "family": "Idealistas",
    "summary": "Perfil que enfrenta tensão por aquilo que considera correto.",
    "description": "Tem disposição para se posicionar quando valores relevantes estão em jogo.",
    "centralDesire": "agir com coerência entre valores, escolhas e impacto; em especial, coragem ética.",
    "centralFear": "trair princípios importantes ou normalizar o que considera injusto; em especial, silenciar por conveniência.",
    "traits": [
      "Assertividade",
      "Idealismo"
    ],
    "strengths": [
      "Usa assertividade como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver sensibilidade emocional sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 5,
      "organizacao": 5,
      "energia_social": 5,
      "sensibilidade_emocional": 4,
      "autonomia": 5,
      "busca_seguranca": 5,
      "busca_reconhecimento": 5,
      "cuidado_outros": 6,
      "assertividade": 8,
      "tolerancia_conflito": 6,
      "pragmatismo": 5,
      "criatividade": 5,
      "estabilidade_emocional": 5,
      "ambicao": 5,
      "cooperacao": 5,
      "busca_controle": 5,
      "flexibilidade": 5,
      "introspeccao": 6,
      "idealismo": 9,
      "execucao": 5
    },
    "shadowDimensions": [
      "assertividade",
      "idealismo"
    ],
    "growthDimensions": [
      "cooperacao",
      "sensibilidade_emocional"
    ]
  },
  {
    "id": "IDE10",
    "name": "A Construtora de Futuro",
    "family": "Idealistas",
    "summary": "Perfil que une propósito, disciplina e continuidade.",
    "description": "Busca construir algo melhor por meio de ação sustentada e escolhas coerentes.",
    "centralDesire": "agir com coerência entre valores, escolhas e impacto; em especial, progresso com sentido.",
    "centralFear": "trair princípios importantes ou normalizar o que considera injusto; em especial, perder direção em tarefas sem propósito.",
    "traits": [
      "Execução",
      "Idealismo"
    ],
    "strengths": [
      "Usa idealismo como recurso central.",
      "Tende a oferecer consistência quando o contexto combina com seu estilo.",
      "Consegue transformar preferências pessoais em contribuição prática quando há bons limites."
    ],
    "development": [
      "Desenvolver estabilidade emocional sem negar suas forças principais.",
      "Evitar transformar preferência em regra universal para todas as pessoas.",
      "Revisar quando a estratégia habitual deixa de funcionar no contexto."
    ],
    "threats": [
      "Ambientes que exigem o oposto do seu estilo sem negociação.",
      "Excesso de pressão, ambiguidade ou expectativa não combinada.",
      "Usar uma força legítima de modo rígido ou automático."
    ],
    "opportunities": [
      "Ambientes onde suas forças sejam úteis e reconhecidas de forma concreta.",
      "Projetos com papéis claros e espaço para amadurecer pontos de crescimento.",
      "Relações com reciprocidade, respeito e comunicação suficiente."
    ],
    "decisionStyle": "Tende a decidir combinando as dimensões mais fortes do perfil com o nível de segurança e autonomia percebido.",
    "relationshipStyle": "Tende a se relacionar melhor quando há respeito ao seu ritmo, clareza de expectativa e espaço para reciprocidade.",
    "pressureStyle": "Sob pressão, pode intensificar suas forças principais antes de buscar estratégias mais equilibradas.",
    "growthPath": "O crescimento passa por usar a força central sem depender dela como única resposta possível.",
    "expected": {
      "abertura_novidades": 5,
      "organizacao": 5,
      "energia_social": 5,
      "sensibilidade_emocional": 5,
      "autonomia": 5,
      "busca_seguranca": 5,
      "busca_reconhecimento": 5,
      "cuidado_outros": 6,
      "assertividade": 6,
      "tolerancia_conflito": 5,
      "pragmatismo": 5,
      "criatividade": 5,
      "estabilidade_emocional": 5,
      "ambicao": 7,
      "cooperacao": 5,
      "busca_controle": 5,
      "flexibilidade": 4,
      "introspeccao": 6,
      "idealismo": 8,
      "execucao": 7
    },
    "shadowDimensions": [
      "execucao",
      "idealismo"
    ],
    "growthDimensions": [
      "estabilidade_emocional",
      "flexibilidade"
    ]
  }
];

const dimensionKeys = dimensions.map((dimension) => dimension.key);

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function getDimensionLabel(key) {
  return dimensions.find((dimension) => dimension.key === key)?.label || key;
}

function calculateDimensionScores(answers) {
  const totals = Object.fromEntries(dimensionKeys.map((key) => [key, 0]));
  const totalWeights = Object.fromEntries(dimensionKeys.map((key) => [key, 0]));

  questions.forEach((question) => {
    const answer = answers[question.id];
    if (answer === undefined || answer === null) return;

    Object.entries(question.weights).forEach(([dimension, weight]) => {
      const absoluteWeight = Math.abs(weight);
      const contribution = weight >= 0 ? answer * absoluteWeight : (10 - answer) * absoluteWeight;
      totals[dimension] += contribution;
      totalWeights[dimension] += absoluteWeight;
    });
  });

  return Object.fromEntries(
    dimensionKeys.map((key) => [
      key,
      totalWeights[key] > 0 ? Number((totals[key] / totalWeights[key]).toFixed(2)) : 5,
    ])
  );
}

function compatibility(profileScores, archetype) {
  const differences = dimensionKeys.map((key) => Math.abs((profileScores[key] ?? 5) - (archetype.expected[key] ?? 5)));
  const averageDistance = differences.reduce((sum, value) => sum + value, 0) / differences.length;
  return Number(clamp(100 - averageDistance * 10, 0, 100).toFixed(1));
}

function rankArchetypes(profileScores) {
  return archetypes
    .map((archetype) => ({ ...archetype, compatibility: compatibility(profileScores, archetype) }))
    .sort((a, b) => b.compatibility - a.compatibility);
}

function getRankedDimensions(scores) {
  return [...dimensionKeys].sort((a, b) => scores[b] - scores[a]);
}

function chooseSecondary(ranked, primary) {
  return ranked.find((item) => item.id !== primary.id && item.family !== primary.family) || ranked[1];
}

function chooseShadow(ranked, primary, scores) {
  const high = dimensionKeys.filter((key) => scores[key] >= 7.6);
  const low = dimensionKeys.filter((key) => scores[key] <= 4.2);

  const scored = ranked
    .filter((item) => item.id !== primary.id)
    .map((item) => {
      const shadowMatch = (primary.shadowDimensions || []).reduce((sum, key) => sum + (item.expected[key] || 0), 0);
      const highMatch = high.reduce((sum, key) => sum + (item.expected[key] || 0), 0);
      const lowPenalty = low.reduce((sum, key) => sum + (item.expected[key] || 0), 0);
      return { ...item, shadowScore: shadowMatch + highMatch * 0.4 - lowPenalty * 0.15 };
    })
    .sort((a, b) => b.shadowScore - a.shadowScore || b.compatibility - a.compatibility);

  return scored[0] || ranked[2];
}

function chooseGrowth(ranked, primary, scores) {
  const lowDimensions = [...dimensionKeys].sort((a, b) => scores[a] - scores[b]).slice(0, 4);
  const desiredGrowth = new Set([...(primary.growthDimensions || []), ...lowDimensions]);

  const scored = ranked
    .filter((item) => item.id !== primary.id)
    .map((item) => {
      const growthScore = [...desiredGrowth].reduce((sum, key) => sum + (item.expected[key] || 0), 0);
      return { ...item, growthScore };
    })
    .sort((a, b) => b.growthScore - a.growthScore || b.compatibility - a.compatibility);

  return scored[0] || ranked[ranked.length - 1];
}

function getDecisionPattern(scores) {
  const candidates = [
    ["pragmatismo", "decidir por utilidade, consequência prática e clareza de próximos passos"],
    ["busca_seguranca", "decidir por previsibilidade, redução de risco e estabilidade"],
    ["autonomia", "decidir por independência, espaço de escolha e autodireção"],
    ["busca_reconhecimento", "decidir considerando mérito, visibilidade e validação externa"],
    ["idealismo", "decidir por valores, justiça e coerência interna"],
    ["cooperacao", "decidir por acordo, reciprocidade e impacto no grupo"],
    ["busca_controle", "decidir por domínio de variáveis, acompanhamento e prevenção de erro"],
    ["ambicao", "decidir por crescimento, avanço e ampliação de impacto"],
  ];
  return candidates.sort((a, b) => scores[b[0]] - scores[a[0]])[0][1];
}

function getRelationshipPattern(scores) {
  const top = [
    ["cuidado_outros", "tende a se relacionar por cuidado, apoio e atenção às necessidades dos outros"],
    ["cooperacao", "tende a se relacionar por colaboração, troca e construção conjunta"],
    ["autonomia", "tende a preservar individualidade e espaço próprio nas relações"],
    ["energia_social", "tende a criar vínculo por presença, conversa e circulação social"],
    ["sensibilidade_emocional", "tende a perceber nuances emocionais e responder ao clima do ambiente"],
  ].sort((a, b) => scores[b[0]] - scores[a[0]])[0];
  return top[1];
}

function getPressurePattern(scores) {
  if (scores.busca_controle >= 7.5 && scores.flexibilidade <= 5) {
    return "sob pressão, pode tentar controlar detalhes demais antes de confiar no ajuste gradual";
  }
  if (scores.sensibilidade_emocional >= 7.5 && scores.estabilidade_emocional <= 5.5) {
    return "sob pressão, pode sentir o clima com intensidade e precisar de tempo para recuperar equilíbrio";
  }
  if (scores.assertividade >= 7.5 && scores.tolerancia_conflito >= 6.5) {
    return "sob pressão, tende a enfrentar o problema diretamente e buscar definição";
  }
  if (scores.cooperacao >= 7.5 && scores.assertividade <= 5) {
    return "sob pressão, pode tentar preservar acordo antes de expressar limites com clareza";
  }
  return "sob pressão, tende a intensificar suas dimensões mais fortes antes de buscar alternativas de equilíbrio";
}

function getResult(answers) {
  const scores = calculateDimensionScores(answers);
  const rankedDimensions = getRankedDimensions(scores);
  const rankedArchetypes = rankArchetypes(scores);
  const primary = rankedArchetypes[0];
  const secondary = chooseSecondary(rankedArchetypes, primary);
  const shadow = chooseShadow(rankedArchetypes, primary, scores);
  const growth = chooseGrowth(rankedArchetypes, primary, scores);

  return {
    scores,
    rankedDimensions,
    rankedArchetypes,
    primary,
    secondary,
    shadow,
    growth,
    decisionPattern: getDecisionPattern(scores),
    relationshipPattern: getRelationshipPattern(scores),
    pressurePattern: getPressurePattern(scores),
  };
}

function unansweredByBlock(answers, blockId) {
  return questions.filter((question) => question.block === blockId && answers[question.id] === undefined).length;
}

function answeredCount(answers) {
  return questions.filter((question) => answers[question.id] !== undefined).length;
}

function ScoreBar({ label, value, muted = false }) {
  return (
    <div className="score-bar">
      <div className="score-bar__top">
        <span>{label}</span>
        <strong>{Number(value).toFixed(1)}/10</strong>
      </div>
      <div className="score-bar__track" aria-hidden="true">
        <div className={`score-bar__fill ${muted ? "score-bar__fill--muted" : ""}`} style={{ width: `${clamp(value * 10, 0, 100)}%` }} />
      </div>
    </div>
  );
}

function IntroScreen({ onStart }) {
  return (
    <section className="intro intro-v2">
      <div className="intro-shell">
        <div className="intro-content">
          <div className="eyebrow-row">
            <span className="pill">Teste gratuito</span>
            <span className="soft-pill">Resultado interpretativo</span>
          </div>

          <h1>Descubra seu perfil arquetípico de personalidade</h1>

          <p className="lead">
            Responda 50 perguntas e receba uma leitura comportamental baseada em
            20 dimensões internas e 100 arquétipos contemporâneos. O resultado não
            define quem você é: ele ajuda a enxergar padrões, forças, riscos e
            caminhos de crescimento.
          </p>

          <div className="hero-actions">
            <button className="button button--primary button--large" onClick={onStart}>
              Começar teste
            </button>

            <span>
              Leva cerca de 8 a 12 minutos. Não há resposta certa ou errada.
            </span>
          </div>

          <div className="trust-row" aria-label="Características do teste">
            <div>
              <strong>50</strong>
              <span>perguntas</span>
            </div>
            <div>
              <strong>20</strong>
              <span>dimensões</span>
            </div>
            <div>
              <strong>100</strong>
              <span>arquétipos</span>
            </div>
          </div>

          <div className="notice">
            <strong>Aviso ético:</strong> este teste não é diagnóstico, avaliação
            psicológica, laudo, ferramenta médica nem instrumento de seleção
            profissional. Use como reflexão, não como sentença.
          </div>
        </div>

        <aside className="intro-panel">
          <div className="panel-badge">Seu relatório inclui</div>
          <h2>Uma leitura clara, prática e sem misticismo</h2>

          <ul>
            <li>Arquétipo principal e secundário</li>
            <li>Padrão de sombra sob pressão</li>
            <li>Caminho de crescimento</li>
            <li>Dimensões mais fortes</li>
            <li>Pontos a trabalhar</li>
            <li>Ameaças e oportunidades reais</li>
          </ul>
        </aside>
      </div>
    </section>
  );
}

function QuestionnaireScreen({ answers, setAnswers, onFinish, onReset }) {
  const [currentBlock, setCurrentBlock] = useState(1);
  const current = blocks.find((block) => block.id === currentBlock);
  const currentQuestions = questions.filter((question) => question.block === currentBlock);
  const totalAnswered = answeredCount(answers);
  const missing = questions.length - totalAnswered;
  const missingCurrent = unansweredByBlock(answers, currentBlock);

  function updateAnswer(questionId, value) {
    setAnswers((previous) => ({ ...previous, [questionId]: Number(value) }));
  }

  function goNext() {
    if (currentBlock < blocks.length) {
      setCurrentBlock((value) => value + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function goBack() {
    if (currentBlock > 1) {
      setCurrentBlock((value) => value - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  return (
    <section className="test-layout">
      <aside className="side card">
        <p className="side__label">Progresso</p>
        <strong className="side__progress">{totalAnswered}/50</strong>
        <div className="progress-track"><div style={{ width: `${(totalAnswered / 50) * 100}%` }} /></div>
        <nav className="block-nav" aria-label="Blocos do teste">
          {blocks.map((block) => (
            <button
              key={block.id}
              className={`block-nav__item ${block.id === currentBlock ? "active" : ""}`}
              onClick={() => setCurrentBlock(block.id)}
            >
              <span>Bloco {block.id}</span>
              <strong>{block.title}</strong>
              <small>{10 - unansweredByBlock(answers, block.id)}/10</small>
            </button>
          ))}
        </nav>
        <button className="button button--ghost" onClick={onReset}>Limpar respostas</button>
      </aside>

      <section className="questions card">
        <div className="section-head">
          <div>
            <span>Bloco {current.id} de 5</span>
            <h2>{current.title}</h2>
            <p>{current.description}</p>
          </div>
          <div className="missing-badge">{missingCurrent === 0 ? "Bloco completo" : `${missingCurrent} pendente(s)`}</div>
        </div>

        <div className="question-list">
          {currentQuestions.map((question) => {
            const value = answers[question.id];
            return (
              <article className="question" key={question.id}>
                <div className="question__header">
                  <div>
                    <span>Pergunta {question.id}</span>
                    <h3>{question.text}</h3>
                  </div>
                  <strong className="answer-value">{value === undefined ? "—" : value}</strong>
                </div>

                <input
                  aria-label={`Resposta da pergunta ${question.id}`}
                  type="range"
                  min="0"
                  max="10"
                  step="1"
                  value={value === undefined ? 5 : value}
                  onChange={(event) => updateAnswer(question.id, event.target.value)}
                />
                <div className="scale">
                  <span>0 · discordo totalmente</span>
                  <span>5 · depende</span>
                  <span>10 · concordo totalmente</span>
                </div>
              </article>
            );
          })}
        </div>

        <div className="actions">
          <button className="button button--secondary" onClick={goBack} disabled={currentBlock === 1}>Voltar</button>
          {currentBlock < blocks.length ? (
            <button className="button button--primary" onClick={goNext}>Avançar</button>
          ) : (
            <button className="button button--primary" onClick={onFinish} disabled={missing > 0}>
              {missing > 0 ? `Faltam ${missing} resposta(s)` : "Gerar resultado"}
            </button>
          )}
        </div>
      </section>
    </section>
  );
}

function ArchetypeCard({ title, archetype, emphasis = false }) {
  return (
    <article className={`archetype-card ${emphasis ? "archetype-card--main" : ""}`}>
      <span>{title}</span>
      <h3>{archetype.name}</h3>
      <p>{archetype.summary}</p>
      <small>{archetype.family} · compatibilidade {archetype.compatibility}%</small>
    </article>
  );
}

function ResultScreen({ result, onReset }) {
  const topDimensions = result.rankedDimensions.slice(0, 5);
  const lowDimensions = [...result.rankedDimensions].reverse().slice(0, 5);

  return (
    <section className="result card">
      <div className="result-head">
        <div>
          <span>Relatório interpretativo</span>
          <h1>{result.primary.name}</h1>
          <p>{result.primary.description}</p>
        </div>
        <div className="result-actions">
          <button className="button button--secondary" onClick={onReset}>Refazer</button>
          <button className="button button--primary" onClick={() => window.print()}>Salvar como PDF</button>
        </div>
      </div>

      <div className="ethical-line">
        Leitura experimental: use como reflexão, não como sentença. O resultado depende das respostas dadas neste momento.
      </div>

      <div className="archetype-grid">
        <ArchetypeCard title="Arquétipo principal" archetype={result.primary} emphasis />
        <ArchetypeCard title="Arquétipo secundário" archetype={result.secondary} />
        <ArchetypeCard title="Sombra provável" archetype={result.shadow} />
        <ArchetypeCard title="Crescimento" archetype={result.growth} />
      </div>

      <section className="report-grid">
        <div className="panel">
          <h2>Dimensões dominantes</h2>
          {topDimensions.map((key) => (
            <ScoreBar key={key} label={getDimensionLabel(key)} value={result.scores[key]} />
          ))}
        </div>

        <div className="panel">
          <h2>Dimensões a desenvolver</h2>
          {lowDimensions.map((key) => (
            <ScoreBar key={key} label={getDimensionLabel(key)} value={result.scores[key]} muted />
          ))}
        </div>
      </section>

      <section className="text-section">
        <h2>Síntese geral</h2>
        <p>
          Seu resultado sugere um perfil mais próximo de <strong>{result.primary.name}</strong>, com influência complementar de <strong>{result.secondary.name}</strong>.
          Isso indica um estilo de funcionamento em que {result.primary.summary.toLowerCase()} O arquétipo secundário mostra uma forma adicional de adaptação,
          decisão ou convivência que aparece como apoio ao padrão principal.
        </p>
        <p>
          O desejo central provável é {result.primary.centralDesire} O medo central provável é {result.primary.centralFear}
          Esses elementos não definem sua personalidade, mas ajudam a interpretar quais condições tendem a favorecer ou desgastar seu funcionamento.
        </p>
      </section>

      <section className="report-grid">
        <div className="panel">
          <h2>Padrão de decisão</h2>
          <p>Este perfil tende a {result.decisionPattern}.</p>
        </div>
        <div className="panel">
          <h2>Padrão relacional</h2>
          <p>Nas relações, {result.relationshipPattern}.</p>
        </div>
        <div className="panel">
          <h2>Reação sob pressão</h2>
          <p>{result.pressurePattern}.</p>
        </div>
        <div className="panel">
          <h2>Caminho de crescimento</h2>
          <p>{result.growth.growthPath} Uma direção útil é desenvolver {result.growth.growthDimensions.map(getDimensionLabel).join(", ").toLowerCase()}.</p>
        </div>
      </section>

      <section className="lists-grid">
        <div>
          <h2>Pontos fortes</h2>
          <ul>{result.primary.strengths.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
        <div>
          <h2>Pontos a trabalhar</h2>
          <ul>{result.primary.development.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
        <div>
          <h2>Ameaças reais</h2>
          <ul>{result.primary.threats.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
        <div>
          <h2>Oportunidades reais</h2>
          <ul>{result.primary.opportunities.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
      </section>

      <section className="text-section">
        <h2>Recomendações práticas</h2>
        <ul className="recommendations">
          <li><strong>Vida pessoal:</strong> crie condições que respeitem suas dimensões mais fortes sem depender apenas delas.</li>
          <li><strong>Relações:</strong> pratique clareza de expectativa, reciprocidade e limites antes que tensões acumulem.</li>
          <li><strong>Trabalho ou estudo:</strong> busque ambientes em que suas forças sejam úteis e seus pontos de crescimento possam amadurecer sem punição.</li>
          <li><strong>Tomada de decisão:</strong> antes de escolher, observe se você está decidindo por preferência madura ou por reação automática à pressão.</li>
          <li><strong>Desenvolvimento emocional:</strong> use o resultado como mapa de reflexão e revise-o após feedback de pessoas confiáveis.</li>
        </ul>
      </section>

      <footer className="final-warning">
        Este teste é experimental, não validado cientificamente e não substitui acompanhamento psicológico, psiquiátrico,
        terapêutico, médico ou orientação profissional qualificada. Não use este resultado para contratar, demitir,
        diagnosticar, julgar capacidade, manipular relações ou tomar decisões clínicas, jurídicas ou financeiras.
      </footer>
    </section>
  );
}

export default function App() {
  const [screen, setScreen] = useState("intro");
  const [answers, setAnswers] = useState({});

  const result = useMemo(() => {
    return answeredCount(answers) === questions.length ? getResult(answers) : null;
  }, [answers]);

  function resetAll() {
    setAnswers({});
    setScreen("intro");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function finish() {
    if (answeredCount(answers) === questions.length) {
      setScreen("result");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  return (
    <main className="app">
      <header className="topbar">
        <div>
          <strong>Arquétipos V2</strong>
          <span>Autoconhecimento experimental</span>
        </div>
        <span>{archetypes.length} arquétipos · {dimensions.length} dimensões · {questions.length} perguntas</span>
      </header>

      {screen === "intro" && <IntroScreen onStart={() => setScreen("test")} />}
      {screen === "test" && (
        <QuestionnaireScreen
          answers={answers}
          setAnswers={setAnswers}
          onFinish={finish}
          onReset={resetAll}
        />
      )}
      {screen === "result" && result && <ResultScreen result={result} onReset={resetAll} />}
    </main>
  );
}

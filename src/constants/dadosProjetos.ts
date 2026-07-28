export interface Projeto {
  title: string;
  resumo: string;
  problema?: string;
  funcionalidades: string[];
  diferenciais?: string[];
  resultados: string[];
  aspectosTecnicos?: string[];
  imgSrc: string;
  path: string;
}

export const dadosProjetos: Record<string, Projeto> = {
  beeconomy: {
    title: "BeEconomy — Sistema de Gestão de Fluxo de Caixa para Micro e Pequenas Empresas",
    resumo: "O BeEconomy é um sistema de controle financeiro empresarial prático pensado para micro e pequenas empresas, freelancers e gestores que precisam de automação de fluxo de caixa para empresas em Sorocaba e região. É a solução ideal para empresários que buscam como substituir planilhas financeiras tradicionais por uma plataforma moderna, intuitiva e totalmente integrada.",
    problema: "Muitos microempreendedores ainda utilizam processos manuais e buscam como substituir planilhas financeiras confusas por um controle financeiro empresarial prático. Sem uma ferramenta de automação de fluxo de caixa para empresas em Sorocaba, os negócios acabam sofrendo com erros operacionais, falta de previsibilidade e desorganização de caixa.",
    funcionalidades: [
      "Lançamentos financeiros: cadastro rápido de receitas e despesas com vencimento, pagamento, descrição, centro de custo e forma de pagamento.",
      "Categorias e centros de custo: gestão flexível para classificar e analisar resultados por área ou projeto.",
      "Formas de pagamento personalizadas: flexibilidade para criar métodos de pagamento customizados de acordo com as necessidades do negócio.",
      "Painel de KPIs: saldo atual, total de entradas/saídas, margem líquida e lançamentos vencidos ou a vencer em tempo real.",
      "Relatórios e consolidações: visualização ágil de DRE, fluxo de caixa e relatórios analíticos para rápida tomada de decisão.",
      "Busca e filtros avançados: pesquisa por descrição, filtragem por tipo, categoria e período com exportação simplificada.",
      "Autenticação e segurança: controle de acesso e dados isolados com total segurança e privacidade na nuvem.",
      "Tecnologia de nuvem serverless de carregamento ultra-rápido que reduz custos operacionais e elimina travamentos."
    ],
    diferenciais: [
      "Controle financeiro empresarial prático: Telas e processos desenhados para que qualquer pessoa gerencie o caixa sem precisar de conhecimentos contábeis.",
      "Como substituir planilhas financeiras com segurança: Centralização de dados na nuvem que evita perda de histórico e falhas manuais.",
      "Automação de fluxo de caixa para empresas em Sorocaba: Otimização de processos financeiros focada no crescimento e produtividade da sua empresa local.",
      "Implementação rápida: Configurações simplificadas para começar a operar e gerar relatórios financeiros profissionais desde o primeiro dia.",
      "Flexibilidade e escalabilidade: Sistema leve que acompanha o crescimento e a evolução das necessidades da empresa."
    ],
    resultados: [
      "Visibilidade imediata de caixa: Gestão transparente da saúde financeira da empresa em poucos segundos.",
      "Redução drástica do retrabalho operacional na conciliação e nos lançamentos diários.",
      "Decisões estratégicas mais rápidas baseadas em indicadores reais de faturamento e margem de lucro.",
      "Redução de custos operacionais e de infraestrutura por meio de tecnologias modernas em nuvem."
    ],
    aspectosTecnicos: [
      "Tecnologia de nuvem serverless de carregamento ultra-rápido que reduz custos operacionais e elimina travamentos.",
      "Arquitetura moderna escalável que garante alta disponibilidade sem custos de servidores complexos.",
      "Interface responsiva otimizada para computadores, tablets e smartphones."
    ],
    imgSrc: "/BeEconomy-Portfolio.png",
    path: "/portfolios/beeconomy"
  },
  leadconverter: {
    title: "LeadConverter — Software de CRM e Automação Comercial integrado ao WhatsApp",
    resumo: "O LeadConverter é um centralizador de leads para empresas que desejam centralizar, organizar e otimizar sua gestão de funil de vendas comercial. Desenvolvido para negócios que querem melhorar sua eficiência comercial, ele conecta leads vindos de diversos canais e automatiza o acompanhamento e fechamento de vendas.",
    problema: "Equipes de vendas perdem oportunidades comerciais diariamente por falta de acompanhamento ágil ou por não saberem como automatizar vendas no Instagram e outros canais digitais. O LeadConverter resolve isso atuando como um centralizador de leads para empresas, oferecendo uma gestão de funil de vendas comercial automatizada e de alta performance.",
    funcionalidades: [
      "Dashboard comercial: Métricas em tempo real sobre conversões, tarefas pendentes e faturamento estimado.",
      "Centralizador de leads para empresas: Cadastro, segmentação e histórico unificado de interações com clientes.",
      "Gestão de funil de vendas comercial: Visualização em pipeline com etapas de negociação e probabilidades de conversão.",
      "Controle e automação de tarefas: Alertas e lembretes integrados para evitar que leads fiquem sem atendimento.",
      "Orçamentos ágeis: Criação e envio de propostas comerciais de maneira profissional e rápida.",
      "Integrações estratégicas: Conexão direta com ferramentas de atração e canais de atendimento digital."
    ],
    diferenciais: [
      "Agilidade extrema no atendimento comercial com foco em conversão imediata.",
      "Como automatizar vendas no Instagram e WhatsApp integrando as interações em um único fluxo de trabalho.",
      "Melhoria na produtividade da equipe de vendas através de automação comercial nativa.",
      "Previsibilidade de vendas aprimorada através de relatórios de funil de vendas consolidados."
    ],
    resultados: [
      "🔥 REDUÇÃO DE 40% NO TEMPO de resposta comercial graças ao centralizador de leads para empresas e automação de tarefas.",
      "🚀 AUMENTO DE 25% NA TAXA DE CONVERSÃO de leads por meio de uma gestão de funil de vendas comercial extremamente organizada.",
      "Previsibilidade de faturamento transparente, com projeções financeiras baseadas em negociações reais.",
      "Aumento na produtividade operacional da equipe de vendas, com foco total no fechamento de novos negócios."
    ],
    imgSrc: "/LeadConverter2.png",
    path: "/portfolios/leadconverter"
  },
  "melody-masters": {
    title: "Melody Masters — Criação de Site Institucional e Landing Page para Cursos e Infoprodutos",
    resumo: "Criação de site institucional de alta conversão para a Melody Masters, com foco na captação de clientes e conversão de tráfego digital. O projeto utiliza uma Estrutura de Catálogo Digital Otimizado para Conversão e Páginas de Captura de leads de alta conversão integradas ao WhatsApp para maximizar o retorno das campanhas de marketing.",
    funcionalidades: [
      "Estrutura de Catálogo Digital Otimizado para Conversão: Exibição profissional de serviços e produtos de forma atrativa e persuasiva.",
      "Páginas de Captura de leads de alta conversão integradas ao WhatsApp: Botões de ação direta focados em iniciar conversas de vendas imediatamente.",
      "Apresentação de Serviços: Páginas dedicadas a explicar de forma clara os diferenciais, aulas e serviços prestados.",
      "Depoimentos e Prova Social: Seção de avaliações de clientes para aumentar a autoridade e confiabilidade da marca.",
      "Design Responsivo Premium: Adaptação perfeita para navegação rápida e agradável em qualquer dispositivo móvel ou desktop.",
      "Estrutura de SEO Otimizada: Código limpo e semântico para melhor posicionamento nos mecanismos de busca."
    ],
    resultados: [
      "Presença digital de alta performance com Estrutura de Catálogo Digital Otimizado para Conversão.",
      "Aumento significativo no volume de leads gerados através de Páginas de Captura de leads de alta conversão integradas ao WhatsApp.",
      "Plataforma institucional moderna que gera credibilidade e facilita a prospecção de alunos e clientes."
    ],
    imgSrc: "/Melody-Masters-Portfolio.png",
    path: "/portfolios/melody-masters"
  },
  remec: {
    title: "🔧 REMec Mecânica — Criação de Site Institucional com Foco em SEO Local e Confiança",
    resumo: "Desenvolvimento de site institucional estratégico focado em prospecção de clientes locais via internet em Sorocaba. Projetamos um site pronto para oficina mecânica com alta otimização para buscas locais do Google, focado em transmitir credibilidade e atrair novos clientes na região.",
    funcionalidades: [
      "Página de serviços mecânicos estruturada com foco em SEO Local para Sorocaba e região.",
      "Seção institucional que destaca a confiabilidade, a experiência da oficina e o atendimento de qualidade em Sorocaba.",
      "Formulário de orçamento rápido integrado com WhatsApp de acordo com a LGPD, facilitando a interação sem fricção.",
      "Informações essenciais de contato sempre visíveis: endereço em Sorocaba, horário de atendimento e rotas integradas.",
      "Site pronto para oficina mecânica com layout responsivo e de carregamento super veloz em celulares."
    ],
    resultados: [
      "Fortalecimento da marca e do SEO Local para buscas orgânicas de serviços mecânicos em Sorocaba.",
      "Aumento na prospecção de clientes locais via internet através do formulário integrado ao WhatsApp em conformidade com a LGPD.",
      "Interface profissional e de alta confiança que facilita o contato imediato do cliente que precisa de guincho ou revisão rápida."
    ],
    imgSrc: "/Remec-Portfolio.png",
    path: "/portfolios/remec"
  },
  therafarma: {
    title: "💊 Therafarma — Desenvolvimento de E-commerce e Site para Farmácias e Drogarias",
    resumo: "Criação de plataforma de vendas online para farmácias em conformidade com ANVISA e CRF. A Therafarma oferece uma experiência completa de e-commerce farmacêutico, integrando recursos de busca avançada e checkout moderno para impulsionar as vendas online.",
    funcionalidades: [
      "Plataforma de vendas online para farmácias em conformidade com ANVISA e CRF com total controle regulatório e de segurança.",
      "Busca inteligente de medicamentos com autopreenchimento e sugestões para facilitar a experiência do usuário.",
      "Checkout simplificado com integração Pix e cartões para garantir transações seguras e reduzir abandono de carrinhos.",
      "Atendimento farmacêutico integrado para suporte a receitas médicas via WhatsApp.",
      "Design responsivo otimizado para navegação mobile rápida e compras em poucos cliques."
    ],
    resultados: [
      "Plataforma de vendas online para farmácias em conformidade com ANVISA e CRF robusta, rápida e segura.",
      "Excelente usabilidade na busca inteligente de medicamentos, reduzindo o tempo de compra do cliente.",
      "Taxa de conversão elevada com o checkout simplificado com integração Pix e cartões."
    ],
    imgSrc: "/Therafarma-Portfolio.png",
    path: "/portfolios/therafarma"
  }
};

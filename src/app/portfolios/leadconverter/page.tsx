import Link from "next/link";
import Image from "next/image";
import { Container, Wrapper } from "@/components";

export default function LeadConverter() {
  return (
    <Wrapper className="py-16">
      <Container>
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold">LeadConverter — CRM e Automação Comercial</h1>

          <h2 className="mt-6 text-xl font-semibold">Descrição do Projeto</h2>
          <p className="mt-2 text-muted-foreground">O LeadConverter é uma plataforma web desenvolvida com foco em empresas que desejam centralizar e automatizar seu fluxo comercial. A ferramenta foi projetada para integrar funcionalidades essenciais como gestão de clientes, funil de vendas, tarefas, orçamentos e relatórios, tudo em uma interface intuitiva e responsiva.</p>

          <p className="mt-4 text-muted-foreground">A aplicação permite que equipes comerciais acompanhem cada etapa do processo de negociação, desde o primeiro contato até o fechamento, com indicadores claros de desempenho e previsibilidade de faturamento.</p>

          <h2 className="mt-6 text-xl font-semibold">Funcionalidades Implementadas</h2>
          <div className="mt-2 space-y-2">
            <p>• Dashboard de Visão Geral: Exibe métricas em tempo real sobre clientes, negócios ativos, tarefas pendentes, orçamentos e faturamento.</p>
            <p>• Gestão de Leads e Clientes: Cadastro, segmentação e acompanhamento de histórico de interações.</p>
            <p>• Funil de Vendas Dinâmico: Visualização por etapas com probabilidade de conversão e valores estimados.</p>
            <p>• Controle de Tarefas: Organização por prioridade e data, com alertas para atividades pendentes.</p>
            <p>• Orçamentos Automatizados: Criação, envio e acompanhamento de status (enviado, aceito, pendente).</p>
            <p>• Relatórios Gerenciais: Dados consolidados para tomada de decisão estratégica.</p>
          </div>

          <h2 className="mt-6 text-xl font-semibold">Resultados Obtidos</h2>
          <div className="mt-2 space-y-2 text-muted-foreground">
            <p>• Redução de 40% no tempo de resposta comercial graças à centralização das tarefas e automação de orçamentos.</p>
            <p>• Aumento de 25% na taxa de conversão de leads, com acompanhamento mais preciso do funil de vendas.</p>
            <p>• Melhoria na previsibilidade de faturamento, com projeções baseadas em negociações ativas e probabilidades reais.</p>
            <p>• Maior controle operacional, com histórico completo de interações e decisões registradas por cliente.</p>
          </div>

          <p className="mt-6 text-muted-foreground">Este projeto demonstra a transformação de processos comerciais em soluções digitais eficientes, escaláveis e alinhadas às necessidades reais do cliente. O LeadConverter é mais do que uma ferramenta — é um aliado estratégico para empresas que desejam vender com inteligência.</p>

          <div className="mt-8">
            <Image src="/LeadConverter2.png" alt="LeadConverter" width={1200} height={600} className="rounded-md" />
          </div>
          <div className="mt-6">
            <Link href="/" className="text-primary">← Voltar</Link>
          </div>
        </div>
      </Container>
    </Wrapper>
  )
}

import Link from "next/link";
import Image from "next/image";
import { Container, Wrapper } from "@/components";

export default function BeEconomy() {
  return (
    <Wrapper className="py-16">
      <Container>
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold">BeEconomy — Gestão de fluxo de caixa para micro e pequenas empresas</h1>

          <h2 className="mt-6 text-xl font-semibold">Resumo do projeto</h2>
          <p className="mt-2 text-muted-foreground">BeEconomy é um sistema web completo de gestão de fluxo de caixa pensado para micro e pequenas empresas, freelancers e gestores financeiros que precisam de controle rápido, confiável e visual das finanças. O produto reúne cadastro de lançamentos, categorias, centros de custo, formas de pagamento personalizáveis, relatórios e painéis de indicadores (KPIs) em uma interface moderna e responsiva.</p>

          <h2 className="mt-6 text-xl font-semibold">Problema resolvido</h2>
          <p className="mt-2 text-muted-foreground">Muitos empreendedores ainda usam planilhas ou ferramentas fragmentadas que exigem trabalho manual, levam a erros e não oferecem visão consolidada do caixa. BeEconomy resolve isso com um fluxo integrado: lançamento simples, categorização automática, filtros por período e consolidações contábeis, entregando informações acionáveis sem trabalho extra.</p>

          <h2 className="mt-6 text-xl font-semibold">Principais funcionalidades</h2>
          <div className="mt-2 space-y-2">
            <p>• Lançamentos financeiros: cadastro rápido de receitas e despesas com data de competência, vencimento, pagamento, descrição, observações, centro de custo e forma de pagamento.</p>
            <p>• Categorias e centros de custo: gestão flexível para classificar e analisar resultados por área, projeto ou unidade.</p>
            <p>• Formas de pagamento personalizadas: o usuário pode criar métodos (ex.: Débito Nubank, Crédito PagBank) e utilizá-los em lançamentos.</p>
            <p>• Painel de KPIs: saldo atual, total de entradas/saídas, margem líquida, ticket médio, lançamentos vencidos e a vencer, com filtros por mês/trimestre/ano.</p>
            <p>• Relatórios e consolidações: DRE, consolidação por centro de custo, forma de pagamento, cliente/fornecedor, e análises de aging e break-even.</p>
            <p>• Busca e filtros avançados: pesquisa por descrição, filtragem por tipo, categoria e período, ordenação e exportação.</p>
            <p>• Autenticação e segurança: integração com Firebase Authentication; dados por usuário isolados no Firestore.</p>
            <p>• Arquitetura escalável: Frontend em Next.js (TypeScript), backend serverless com Firebase (Firestore) e hospedagem no Firebase Hosting.</p>
          </div>

          <h2 className="mt-6 text-xl font-semibold">Diferenciais que entregamos ao cliente</h2>
          <div className="mt-2 space-y-2 text-muted-foreground">
            <p>• Implementação “pronta para uso”: configurações e fluxos testados (cadastros, CRUDs, formulários validados) para que o cliente comece a operar no mesmo dia.</p>
            <p>• Foco em produtividade: telas e processos pensados para reduzir o tempo de lançamento e aumentar a acurácia dos dados.</p>
            <p>• Relatórios acionáveis: KPIs prontos para tomada de decisão, com insights sobre categorias que impactam mais o resultado e alertas de vencimento.</p>
            <p>• Visual e usabilidade: design responsivo com tema escuro profissional, ícones claros e elementos de dashboard que priorizam a leitura rápida dos números.</p>
            <p>• Extensibilidade: arquitetura modular que facilita incluir integrações futuras (ex.: conciliação bancária, exportação contábil, integrações com ERPs).</p>
          </div>

          <h2 className="mt-6 text-xl font-semibold">Resultados obtidos</h2>
          <div className="mt-2 text-muted-foreground space-y-2">
            <p>• Visibilidade imediata do caixa: usuários conseguem identificar posição de caixa e riscos (vencimentos e pendências) em segundos.</p>
            <p>• Redução do retrabalho: centralização dos dados reduz duplicidade e retrabalho em lançamentos e conciliações.</p>
            <p>• Decisões mais rápidas e precisas: com KPIs e consolidações, gestores tomam decisões informadas sobre cortes, investimentos e priceamento.</p>
            <p>• Implantação ágil: configuração e deploy automatizados (Firebase Hosting), com build otimizado e export estático para fácil publicação.</p>
          </div>

          <h2 className="mt-6 text-xl font-semibold">Aspectos técnicos relevantes</h2>
          <div className="mt-2 text-muted-foreground space-y-2">
            <p>• Custos operacionais menores: menos horas gastos em lançamentos e conciliações.</p>
            <p>• Maior controle e previsibilidade: visibilidade para planejar pagamentos, priorizar recebíveis e evitar inadimplência.</p>
            <p>• Melhor apresentação para stakeholders: relatórios limpos e gráficos que facilitam o entendimento de sócios e contadores.</p>
            <p>• Base para automação futura: os dados estruturados do sistema permitem integrar automações financeiras e fiscais no futuro.</p>
          </div>

          <h2 className="mt-6 text-xl font-semibold">Demonstração e entrega</h2>
          <p className="mt-2 text-muted-foreground">O projeto já está em produção e pode ser acessado para validação e demonstração das funcionalidades. Entrega inclui código-fonte, instruções de build/deploy e documentação básica para administração e customização.</p>

  

          <p className="mt-2 text-muted-foreground">Se você busca uma solução que organize seu fluxo de caixa, gere relatórios prontos para decisão e reduza retrabalho operacional, podemos agendar uma demonstração personalizada. Na demonstração eu mostro como o sistema resolve seus pontos de dor com dados reais do seu negócio e apresento um plano de implantação adaptado à sua operação.</p>

          <div className="mt-8">
            <Image src="/BeEconomy-Portfolio.png" alt="BeEconomy / BeEconomy" width={1200} height={600} className="rounded-md" />
          </div>

          <div className="mt-6">
            <Link href="/" className="text-primary">← Voltar</Link>
          </div>
        </div>
      </Container>
    </Wrapper>
  )
}

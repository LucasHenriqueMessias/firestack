import Link from "next/link";
import Image from "next/image";
import { Container, Wrapper } from "@/components";
import { dadosProjetos } from "@/constants/dadosProjetos";

export default function BeEconomy() {
  const data = dadosProjetos.beeconomy;

  return (
    <Wrapper className="py-16">
      <Container>
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold">{data.title}</h1>

          <h2 className="mt-6 text-xl font-semibold">Resumo do projeto</h2>
          <p className="mt-2 text-muted-foreground">{data.resumo}</p>

          <h2 className="mt-6 text-xl font-semibold">Problema resolvido</h2>
          <p className="mt-2 text-muted-foreground">{data.problema}</p>

          <h2 className="mt-6 text-xl font-semibold">Principais funcionalidades</h2>
          <div className="mt-2 space-y-2">
            {data.funcionalidades.map((func, i) => (
              <p key={i}>• {func}</p>
            ))}
          </div>

          <h2 className="mt-6 text-xl font-semibold">Diferenciais que entregamos ao cliente</h2>
          <div className="mt-2 space-y-2 text-muted-foreground">
            {data.diferenciais?.map((dif, i) => (
              <p key={i}>• {dif}</p>
            ))}
          </div>

          <h2 className="mt-6 text-xl font-semibold">Resultados obtidos</h2>
          <div className="mt-2 text-muted-foreground space-y-2">
            {data.resultados.map((res, i) => (
              <p key={i}>• {res}</p>
            ))}
          </div>

          <h2 className="mt-6 text-xl font-semibold">Aspectos técnicos relevantes</h2>
          <div className="mt-2 text-muted-foreground space-y-2">
            {data.aspectosTecnicos?.map((tec, i) => (
              <p key={i}>• {tec}</p>
            ))}
          </div>

          <h2 className="mt-6 text-xl font-semibold">Demonstração e entrega</h2>
          <p className="mt-2 text-muted-foreground">O projeto já está em produção e pode ser acessado para validação e demonstração das funcionalidades. Entrega inclui código-fonte, instruções de build/deploy e documentação básica para administração e customização.</p>

          <p className="mt-2 text-muted-foreground">Se você busca uma solução que organize seu fluxo de caixa, gere relatórios prontos para decisão e reduza retrabalho operacional, podemos agendar uma demonstração personalizada. Na demonstração eu mostro como o sistema resolve seus pontos de dor com dados reais do seu negócio e apresento um plano de implantação adaptado à sua operação.</p>

          <div className="mt-8">
            <Image src={data.imgSrc} alt={data.title} width={1200} height={600} className="rounded-md" />
          </div>

          <div className="mt-6">
            <Link href="/" className="text-primary">← Voltar</Link>
          </div>
        </div>
      </Container>
    </Wrapper>
  );
}

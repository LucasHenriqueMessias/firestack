import Link from "next/link";
import Image from "next/image";
import { Container, Wrapper } from "@/components";
import { dadosProjetos } from "@/constants/dadosProjetos";

export default function LeadConverter() {
  const data = dadosProjetos.leadconverter;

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

          <h2 className="mt-6 text-xl font-semibold">Resultados obtidos</h2>
          <div className="mt-2 text-muted-foreground space-y-2">
            {data.resultados.map((res, i) => (
              <p key={i}>• {res}</p>
            ))}
          </div>

          <p className="mt-6 text-muted-foreground">Este projeto demonstra a transformação de processos comerciais em soluções digitais eficientes, escaláveis e alinhadas às necessidades reais do cliente. O LeadConverter é mais do que uma ferramenta — é um aliado estratégico para empresas que desejam vender com inteligência.</p>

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

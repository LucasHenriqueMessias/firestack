import Link from "next/link";
import Image from "next/image";
import { Container, Wrapper } from "@/components";

export default function Remec() {
  return (
    <Wrapper className="py-16">
      <Container>
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold">🔧 REMec Mecânica — Site institucional com cara de confiança</h1>
          <p className="mt-4 text-muted-foreground">
            A REMec precisava de uma presença digital que refletisse a qualidade do serviço que já oferece há anos em Sorocaba. Criamos um site claro, direto e com foco em atrair novos clientes.
          </p>

          <div className="mt-6 space-y-3">
            <p>• Página de serviços com explicações simples e objetivas sobre revisão, freios, suspensão, motor e mais.</p>
            <p>• Seção “Sobre nós” contando a história da oficina, os diferenciais e o compromisso com transparência.</p>
            <p>• Formulário de cotação integrado ao WhatsApp, para o cliente pedir orçamento sem complicação.</p>
            <p>• Informações de contato sempre visíveis: endereço, telefone, horário e botão de WhatsApp.</p>
            <p>• Layout responsivo, que funciona bem em qualquer tela.</p>
            <p>• Consentimento de dados no formulário, alinhado à LGPD.</p>
          </div>

          <h2 className="mt-6 text-xl font-semibold">Resultado final</h2>
          <p className="text-muted-foreground mt-2">Um site leve, funcional e com visual profissional, que transmite confiança e facilita o contato com a oficina.</p>

          <div className="mt-8">
            <Image src="/Remec-Portfolio.png" alt="REMec" width={1200} height={600} className="rounded-md" />
          </div>

          <div className="mt-6">
            <Link href="/" className="text-primary">← Voltar</Link>
          </div>
        </div>
      </Container>
    </Wrapper>
  )
}

import Link from "next/link";
import Image from "next/image";
import { Container, Wrapper } from "@/components";

export default function MelodyMasters() {
  return (
    <Wrapper className="py-16">
      <Container>
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold">Melody Masters — Site institucional e comercial</h1>
          <p className="mt-4 text-muted-foreground">
            Criação de um site institucional e comercial para a Melody Masters, loja especializada em instrumentos musicais e serviços para músicos de todos os níveis. O projeto foi desenvolvido com foco em experiência do usuário, clareza na navegação e conversão de visitantes em clientes.
          </p>

          <div className="mt-6 space-y-3">
            <p>• Catálogo de Produtos: Guitarras, violões, baterias, teclados e acessórios organizados por categoria, com preços e descrições claras.</p>
            <p>• Página de Produtos Detalhada: Informações completas sobre cada item, com botão de compra e destaque para os modelos mais procurados.</p>
            <p>• Serviços Especializados: Seções dedicadas à regulagem de instrumentos, gravação em estúdio e aulas de música.</p>
            <p>• Depoimentos de Clientes: Área com avaliações reais que reforçam a credibilidade da loja.</p>
            <p>• Página “Sobre Nós”: História da empresa, missão e números que comprovam sua relevância no mercado.</p>
            <p>• Design Responsivo: Layout adaptado para celulares, tablets e desktops.</p>
            <p>• Formulário de Contato: Canal direto para dúvidas, orçamentos e agendamentos, com integração ao WhatsApp.</p>
            <p>• Informações de Localização: Endereço, telefone, e horário de funcionamento.</p>
            <p>• Newsletter: Campo para cadastro e recebimento de ofertas exclusivas.</p>
          </div>

          <h2 className="mt-6 text-xl font-semibold">Resultados</h2>
          <p className="text-muted-foreground mt-2">Um site leve, intuitivo e visualmente atrativo, que fortalece a presença digital da Melody Masters e facilita a venda de produtos e serviços.</p>

          <div className="mt-8">
            <Image src="/Melody-Masters-Portfolio.png" alt="Melody Masters" width={1200} height={600} className="rounded-md" />
          </div>

          <div className="mt-6">
            <Link href="/" className="text-primary">← Voltar</Link>
          </div>
        </div>
      </Container>
    </Wrapper>
  )
}

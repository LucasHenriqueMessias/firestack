import Link from "next/link";
import Image from "next/image";
import { Container, Wrapper } from "@/components";

export default function Therafarma() {
  return (
    <Wrapper className="py-16">
      <Container>
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold">💊 Therafarma — E-commerce farmacêutico feito para vender</h1>
          <p className="mt-4 text-muted-foreground">
            Criamos uma plataforma de e-commerce sob medida para farmácias que querem vender online com eficiência e credibilidade. O foco foi entregar uma experiência fluida, segura e pensada para conversão.
          </p>

          <div className="mt-6 space-y-3">
            <p>• Um catálogo completo e organizado: medicamentos, suplementos, cosméticos e itens de higiene divididos por categorias.</p>
            <p>• Atendimento direto com farmacêuticos via WhatsApp, facilitando o suporte ao cliente.</p>
            <p>• Busca inteligente com sugestões automáticas para agilizar a navegação.</p>
            <p>• Área de ofertas e campanhas promocionais para destacar produtos com desconto.</p>
            <p>• Carrinho e checkout simplificados, com cálculo de parcelas e finalização intuitiva.</p>
            <p>• Opção de reserva online com retirada na loja física.</p>
            <p>• Design responsivo, adaptado para celular, tablet e desktop.</p>
            <p>• Seção de conteúdo com dicas de saúde e beleza para engajar o público.</p>
            <p>• Segurança reforçada: certificado SSL, conformidade com ANVISA e CRF, e integração com PIX, boleto e cartões.</p>
          </div>

          <h2 className="mt-6 text-xl font-semibold">Resultado final</h2>
          <p className="text-muted-foreground mt-2">Uma plataforma leve, confiável e pensada para converter — ideal para farmácias que querem crescer no digital sem abrir mão da credibilidade.</p>

          <div className="mt-8">
            <Image src="/Therafarma-Portfolio.png" alt="Therafarma" width={1200} height={600} className="rounded-md" />
          </div>

          <div className="mt-6">
            <Link href="/" className="text-primary">← Voltar</Link>
          </div>
        </div>
      </Container>
    </Wrapper>
  )
}

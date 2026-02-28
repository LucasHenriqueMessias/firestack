import { Container, Icons, Wrapper, AboutUs, PortfolioCarousel, ContactForm } from "@/components";
import { BorderBeam } from "@/components/ui/border-beam";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { LampContainer } from "@/components/ui/lamp";
import Marquee from "@/components/ui/marquee";
import SectionBadge from "@/components/ui/section-badge";
import { features, perks, pricingCards, reviews } from "@/constants";
import { cn } from "@/lib/utils";
import { ArrowRight, ChevronRight, UserIcon, Zap } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { AnalyticsWrapper, PricingButton, HeroButton, SignInButton, NewsletterForm } from "@/components/analytics/AnalyticsWrapper";

const HomePage = () => {
    const firstRow = reviews.slice(0, reviews.length / 2);
    const secondRow = reviews.slice(reviews.length / 2);

    return (
        <section className="w-full relative flex items-center justify-center flex-col px-4 md:px-0 py-8">


            {/* hero */}
            <Wrapper>
                <div className="absolute inset-0 dark:bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[linear-gradient(to_right,#161616_1px,transparent_1px),linear-gradient(to_bottom,#161616_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_110%)] -z-10 h-[150vh]" />

                <Container>
                    <div className="flex flex-col items-center justify-center py-20 h-full">
                        <button className="group relative grid overflow-hidden rounded-full px-4 py-1 shadow-[0_1000px_0_0_hsl(0_0%_20%)_inset] transition-colors duration-200">
                            <span>
                                <span className="spark mask-gradient absolute inset-0 h-[100%] w-[100%] animate-flip overflow-hidden rounded-full [mask:linear-gradient(white,_transparent_50%)] before:absolute before:aspect-square before:w-[200%] before:rotate-[-90deg] before:animate-rotate before:bg-[conic-gradient(from_0deg,transparent_0_340deg,white_360deg)] before:content-[''] before:[inset:0_auto_auto_50%] before:[translate:-50%_-15%]" />
                            </span>
                            <span className="backdrop absolute inset-[1px] rounded-full bg-neutral-950 transition-colors duration-200 group-hover:bg-neutral-900" />
                            <span className="h-full w-full blur-md absolute bottom-0 inset-x-0 bg-gradient-to-tr from-primary/40"></span>
                            <span className="z-10 py-0.5 text-sm text-neutral-100 flex items-center justify-center gap-1.5">
                                <Image src="/icons/sparkles-dark.svg" alt="✨" width={24} height={24} className="w-4 h-4" />
                                Inovação Digital YamiDev
                                <ChevronRight className="w-4 h-4" />
                            </span>
                        </button>

                        <div className="flex flex-col items-center mt-8 max-w-3xl w-11/12 md:w-full">
                            <h1 className="text-4xl md:text-6xl lg:textxl md:!leading-snug font-semibold text-center bg-clip-text bg-gradient-to-b from-gray-50 to-gray-50 text-transparent">
                                Transforme seu negócio com soluções digitais completas
                            </h1>
                            <p className="text-base md:text-lg text-foreground/80 mt-6 text-center">
                                Landing Pages profissionais, CRM inteligente e ferramentas de coleta de leads. 
                                Tudo que você precisa para dominar o mercado digital.
                            </p>
                            <div className="hidden md:flex relative items-center justify-center mt-8 md:mt-12 w-full">
                                <HeroButton 
                                    href="#pricing" 
                                    className="flex items-center justify-center w-max rounded-full border-t border-foreground/30 bg-white/20 backdrop-blur-lg px-2 py-1 md:py-2 gap-2 md:gap-8 shadow-3xl shadow-background/40 cursor-pointer select-none"
                                >
                                    <p className="text-foreground text-sm text-center md:text-base font-medium pl-4 pr-4 lg:pr-0">
                                        🚀 {"  "} Comece sua jornada digital agora!
                                    </p>
                                    <Button size="sm" className="rounded-full hidden lg:flex border border-foreground/20">
                                        Ver Planos
                                        <ArrowRight className="w-4 h-4 ml-1" />
                                    </Button>
                                </HeroButton>
                            </div>
                        </div>

                            <div className="relative flex items-center py-10 md:py-20 w-full">
                            <div className="absolute top-1/2 left-1/2 -z-10 gradient w-3/4 -translate-x-1/2 h-3/4 -translate-y-1/2 inset-0 blur-[10rem]"></div>
                            <div className="-m-2 rounded-xl p-2 ring-1 ring-inset ring-foreground/20 lg:-m-4 lg:rounded-2xl bg-opacity-50 backdrop-blur-3xl">
                                {/* Portfolio carousel replacing static LeadConverter image */}
                                   <div id="portfolio-cta" className="max-w-md mx-auto text-center mb-4 scroll-mt-28 md:scroll-mt-32">
                                       <SectionBadge title="Clique no banner para saber mais" />
                                   </div>
                                  <PortfolioCarousel />

                                <BorderBeam size={250} duration={12} delay={9} />
                            </div>
                            {/* CTA: indicar que o banner é clicável */}
                            {/* CTA moved to the Portfólios section below (to follow the same pattern as other sections) */}
                        </div>
                    </div>
                </Container>
            </Wrapper>

            {/* about us */}
            <AboutUs />

            {/* como funciona */}
            <Wrapper className="flex flex-col items-center justify-center py-12 relative">
                <Container>
                    <div className="max-w-md mx-auto text-start md:text-center">
                        <SectionBadge title="O Processo" />
                        <h2 className="text-3xl lg:text-4xl font-semibold mt-6">
                            Três passos para transformar seu negócio
                        </h2>
                        <p className="text-muted-foreground mt-6">
                            Sua presença digital profissional em apenas 3 etapas simples
                        </p>
                    </div>
                </Container>
                <Container>
                    <div className="flex flex-col items-center justify-center py-10 md:py-20 w-full">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 w-full divide-x-0 md:divide-x divide-y md:divide-y-0 divide-gray-900 first:border-l-2 lg:first:border-none first:border-gray-900">
                            {perks.map((perk) => (
                                <div key={perk.title} className="flex flex-col items-start px-4 md:px-6 lg:px-8 lg:py-6 py-4">
                                    <div className="flex items-center justify-center">
                                        <perk.icon className="w-8 h-8" />
                                    </div>
                                    <h3 className="text-lg font-medium mt-4">
                                        {perk.title}
                                    </h3>
                                    <p className="text-muted-foreground mt-2 text-start lg:text-start">
                                        {perk.info}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </Container>
            </Wrapper>

            {/* recursos */}
            <Wrapper className="flex flex-col items-center justify-center py-12 relative">
                <div className="hidden md:block absolute top-0 -right-1/3 w-72 h-72 bg-primary rounded-full blur-[10rem] -z-10"></div>
                <div className="hidden md:block absolute bottom-0 -left-1/3 w-72 h-72 bg-indigo-600 rounded-full blur-[10rem] -z-10"></div>
                <Container>
                    <div className="max-w-md mx-auto text-start md:text-center">
                        <SectionBadge title="Recursos" />
                        <h2 className="text-3xl lg:text-4xl font-semibold mt-6">
                            Descubra nossos recursos poderosos
                        </h2>
                        <p className="text-muted-foreground mt-6">
                            YamiDev oferece uma gama completa de recursos para acelerar seu crescimento digital
                        </p>
                    </div>
                </Container>
                <Container>
                    <div className="flex items-center justify-center mx-auto mt-8">
                        <Icons.feature className="w-auto h-80" />
                    </div>
                </Container>
                <Container>
                    <div className="flex flex-col items-center justify-center py-10 md:py-20 w-full">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 w-full gap-8">
                            {features.map((feature) => (
                                <div key={feature.title} className="flex flex-col items-start lg:items-start px-0 md:px-0">
                                    <div className="flex items-center justify-center">
                                        <feature.icon className="w-8 h-8" />
                                    </div>
                                    <h3 className="text-lg font-medium mt-4">
                                        {feature.title}
                                    </h3>
                                    <p className="text-muted-foreground mt-2 text-start lg:text-start">
                                        {feature.info}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </Container>
            </Wrapper>

            {/* nossos serviços e planos */}
            <Wrapper className="flex flex-col items-center justify-center py-12 relative">
                <div className="hidden md:block absolute top-0 -right-1/3 w-72 h-72 bg-blue-500 rounded-full blur-[10rem] -z-10"></div>
                <Container>
                    <div id="pricing" className="max-w-md mx-auto text-start md:text-center scroll-mt-28 md:scroll-mt-32">
                        <SectionBadge title="Nossos Serviços e Planos" />
                        <h2 className="text-3xl lg:text-4xl font-semibold mt-6">
                            Soluções completas para seu negócio
                        </h2>
                        <p className="text-muted-foreground mt-6">
                            Oferecemos um ecossistema digital completo com preços justos e transparentes para impulsionar seu crescimento
                        </p>
                    </div>
                </Container>
                <Container className="flex items-center justify-center">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 w-full md:gap-8 py-10 md:py-20 flex-wrap max-w-6xl">
                        {/* Landing Pages */}
                        <Card className="flex flex-col w-full border-neutral-700 border-2 border-primary">
                            <CardHeader className="border-b border-border">
                                    <div className="flex items-center justify-between">
                                        <span className="text-primary font-semibold">MAIS POPULAR</span>
                                        <span className="text-sm font-bold text-red-500">BLACK FRIDAY</span>
                                    </div>
                                    <CardTitle className="text-primary text-2xl">Landing Pages</CardTitle>
                                    <CardDescription>
                                        Páginas profissionais com hospedagem e domínio inclusos
                                    </CardDescription>
                                </CardHeader>
                            <CardContent className="pt-6 space-y-3">
                                <div className="mb-4">
                                    <div className="flex items-baseline gap-3">
                                        <span className="text-sm text-muted-foreground line-through">R$ 400</span>
                                        <span className="text-3xl font-bold text-primary">R$ 250</span>
                                        <span className="text-sm text-muted-foreground">setup inicial</span>
                                    </div>
                                    <div className="text-xl font-semibold mt-1">
                                        <span className="text-sm text-muted-foreground line-through mr-2">R$ 250/mês</span>
                                        <span className="text-xl font-semibold text-primary">R$ 160/mês</span>
                                    </div>
                                    <div className="text-sm text-muted-foreground">Pagamento: 1x ou 12x sem juros</div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Zap className="w-4 h-4 fill-primary text-primary" />
                                    <p>Design responsivo e moderno</p>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Zap className="w-4 h-4 fill-primary text-primary" />
                                    <p>Hospedagem premium incluída</p>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Zap className="w-4 h-4 fill-primary text-primary" />
                                    <p>Primeiro domínio gratuito</p>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Zap className="w-4 h-4 fill-primary text-primary" />
                                    <p>Otimização para conversão</p>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Zap className="w-4 h-4 fill-primary text-primary" />
                                    <p>Suporte técnico incluído</p>
                                </div>
                            </CardContent>
                            <CardFooter className="mt-auto">
                                <PricingButton
                                    planName="Landing Pages"
                                    href="https://wa.me/5515991615085?text=Olá! Tenho interesse no plano Landing Pages"
                                    className="w-full text-center text-primary-foreground bg-primary p-2 rounded-md text-sm font-medium hover:bg-primary/90 transition-colors"
                                >
                                    Começar Agora
                                </PricingButton>
                            </CardFooter>
                        </Card>

                        {/* LeadConverter CRM */}
                        <Card className="flex flex-col w-full border-neutral-700">
                            <CardHeader className="border-b border-border">
                                <span className="text-muted-foreground">CRM ENTERPRISE</span>
                                <CardTitle className="text-muted-foreground text-2xl">LeadConverter</CardTitle>
                                <CardDescription>
                                    Sistema completo de gestão de leads e vendas
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="pt-6 space-y-3">
                                <div className="mb-4">
                                    <div className="text-3xl font-bold">R$ 197/mês</div>
                                    <div className="text-sm text-muted-foreground">ou R$ 1.970/ano</div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Zap className="w-4 h-4 fill-primary text-primary" />
                                    <p>Gestão completa de leads</p>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Zap className="w-4 h-4 fill-primary text-primary" />
                                    <p>Automação de follow-up</p>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Zap className="w-4 h-4 fill-primary text-primary" />
                                    <p>Relatórios detalhados</p>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Zap className="w-4 h-4 fill-primary text-primary" />
                                    <p>Integração com WhatsApp</p>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Zap className="w-4 h-4 fill-primary text-primary" />
                                    <p>Leads ilimitados</p>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Zap className="w-4 h-4 fill-primary text-primary" />
                                    <p>Usuários ilimitados</p>
                                </div>
                            </CardContent>
                            <CardFooter className="mt-auto">
                                <PricingButton
                                    planName="LeadConverter"
                                    href="https://wa.me/5515991615085?text=Olá! Tenho interesse no LeadConverter CRM"
                                    className="w-full text-center text-background bg-foreground p-2 rounded-md text-sm font-medium hover:bg-foreground/90 transition-colors"
                                >
                                    Contratar Agora
                                </PricingButton>
                            </CardFooter>
                        </Card>

                        {/* Ferramenta de Coleta */}
                        <Card className="flex flex-col w-full border-neutral-700">
                            <CardHeader className="border-b border-border">
                                <span className="text-muted-foreground">COLETA ENTERPRISE</span>
                                <CardTitle className="text-muted-foreground text-2xl">Google Maps</CardTitle>
                                <CardDescription>
                                    Ferramenta de coleta via Google Maps por cidade e segmento
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="pt-6 space-y-3">
                                <div className="mb-4">
                                    <div className="text-3xl font-bold">R$ 997/ano</div>
                                    <div className="text-sm text-muted-foreground">API paga pelo usuário</div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Zap className="w-4 h-4 fill-primary text-primary" />
                                    <p>Busca por cidade e segmento</p>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Zap className="w-4 h-4 fill-primary text-primary" />
                                    <p>Dados completos de contato</p>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Zap className="w-4 h-4 fill-primary text-primary" />
                                    <p>Exportação em planilhas</p>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Zap className="w-4 h-4 fill-primary text-primary" />
                                    <p>Consultas ilimitadas</p>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Zap className="w-4 h-4 fill-primary text-primary" />
                                    <p>Suporte prioritário</p>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Zap className="w-4 h-4 fill-primary text-primary" />
                                    <p>Uso ilimitado por 1 ano</p>
                                </div>
                            </CardContent>
                            <CardFooter className="mt-auto">
                                <PricingButton
                                    planName="Google Maps"
                                    href="https://wa.me/5515991615085?text=Olá! Tenho interesse na ferramenta Google Maps"
                                    className="w-full text-center text-background bg-foreground p-2 rounded-md text-sm font-medium hover:bg-foreground/90 transition-colors"
                                >
                                    Contratar Agora
                                </PricingButton>
                            </CardFooter>
                        </Card>
                    </div>
                </Container>
            </Wrapper>

            {/* depoimentos
            <Wrapper className="flex flex-col items-center justify-center py-12 relative">
                <div className="hidden md:block absolute -top-1/4 -left-1/3 w-72 h-72 bg-indigo-500 rounded-full blur-[10rem] -z-10"></div>
                <Container>
                    <div className="max-w-md mx-auto text-start md:text-center">
                        <SectionBadge title="Nossos Clientes" />
                        <h2 className="text-3xl lg:text-4xl font-semibold mt-6">
                            O que nossos clientes dizem
                        </h2>
                        <p className="text-muted-foreground mt-6">
                            Veja como a YamiDev capacita negócios de todos os tamanhos. Aqui está o que pessoas reais estão dizendo
                        </p>
                    </div>
                </Container>
                <Container>
                    <div className="py-10 md:py-20 w-full">
                        <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden py-10">
                            <Marquee pauseOnHover className="[--duration:20s] select-none">
                                {firstRow.map((review) => (
                                    <figure
                                        key={review.name}
                                        className={cn(
                                            "relative w-64 cursor-pointer overflow-hidden rounded-xl border p-4",
                                            "border-zinc-50/[.1] bg-background over:bg-zinc-50/[.15]",
                                        )}
                                    >
                                        <div className="flex flex-row items-center gap-2">
                                            <UserIcon className="w-6 h-6" />
                                            <div className="flex flex-col">
                                                <figcaption className="text-sm font-medium">
                                                    {review.name}
                                                </figcaption>
                                                <p className="text-xs font-medium text-muted-foreground">{review.username}</p>
                                            </div>
                                        </div>
                                        <blockquote className="mt-2 text-sm">{review.body}</blockquote>
                                    </figure>
                                ))}
                            </Marquee>
                            <Marquee reverse pauseOnHover className="[--duration:20s] select-none">
                                {secondRow.map((review) => (
                                    <figure
                                        key={review.name}
                                        className={cn(
                                            "relative w-64 cursor-pointer overflow-hidden rounded-xl border p-4",
                                            "border-zinc-50/[.1] bg-background over:bg-zinc-50/[.15]",
                                        )}
                                    >
                                        <div className="flex flex-row items-center gap-2">
                                            <UserIcon className="w-6 h-6" />
                                            <div className="flex flex-col">
                                                <figcaption className="text-sm font-medium">
                                                    {review.name}
                                                </figcaption>
                                                <p className="text-xs font-medium text-muted-foreground">{review.username}</p>
                                            </div>
                                        </div>
                                        <blockquote className="mt-2 text-sm">{review.body}</blockquote>
                                    </figure>
                                ))}
                            </Marquee>
                            <div className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-background"></div>
                            <div className="pointer-events-none absolute inset-y-0 right-0 w-1/3 bg-gradient-to-l from-background"></div>
                        </div>
                    </div>
                </Container>
            </Wrapper> */}

            {/* newsletter */}
            <Wrapper className="flex flex-col items-center justify-center py-12 relative">
                <Container>
                    <LampContainer>
                        <div className="flex flex-col items-center justify-center relative w-full text-center">
                            <h2 className="text-4xl lg:text-5xl xl:text-6xl lg:!leading-snug font-semibold mt-8">
                                Da Ideia ao Lançamento <br /> Mais Rápido do Que Nunca
                            </h2>
                            <p className="text-muted-foreground mt-6 max-w-md mx-auto">
                                Construa sua presença digital com as soluções inteligentes e completas da YamiDev
                            </p>
                            <Button variant="white" className="mt-6" asChild>
                                <Link href="https://wa.me/5515991615085?text=Olá! Quero começar minha jornada digital">
                                    Começar gratuitamente
                                    <ArrowRight className="w-4 h-4 ml-2" />
                                </Link>
                            </Button>
                        </div>
                    </LampContainer>
                </Container>
                <Container className="relative z-[999999]">
                    <div className="flex items-center justify-center w-full -mt-40">
                        <div className="flex flex-col md:flex-row items-start md:items-center justify-start md:justify-between w-full px-4 md:px-8 rounded-lg lg:rounded-2xl border border-border/80 py-4 md:py-8">
                            <div className="flex flex-col items-start gap-4 w-full">
                                <h4 className="text-xl md:text-2xl font-semibold">
                                    Assine nossa newsletter
                                </h4>
                                <p className="text-base text-muted-foreground">
                                    Mantenha-se atualizado com as últimas novidades sobre marketing digital e tecnologia
                                </p>
                            </div>
                            <div className="flex flex-col items-start gap-2 md:min-w-80 mt-5 md:mt-0 w-full md:w-max">
                                <NewsletterForm />
                                <p className="text-xs text-muted-foreground">
                                    Ao se inscrever, você concorda com nossa{" "}
                                    <Link href="#">
                                        Política de Privacidade
                                    </Link>
                                </p>
                            </div>
                        </div>
                    </div>
                </Container>
            </Wrapper>

            {/* contato */}
            <Wrapper className="flex flex-col items-center justify-center py-12 relative">
                <Container>
                    <div id="contato" className="max-w-md mx-auto text-start md:text-center scroll-mt-28 md:scroll-mt-32">
                        <SectionBadge title="Contato" />
                        <h2 className="text-3xl lg:text-4xl font-semibold mt-6">Fale com a gente</h2>
                        <p className="text-muted-foreground mt-6">Preencha o formulário abaixo e abraremos uma conversa no WhatsApp com seus dados.</p>
                    </div>
                </Container>
                <Container className="flex items-center justify-center">
                    <div className="w-full max-w-3xl py-8 mx-auto">
                        {/* Contact form opens WhatsApp with the collected message */}
                        <ContactForm />
                    </div>
                </Container>
            </Wrapper>

        </section>
    )
};

export default HomePage

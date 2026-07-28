import { Container, Wrapper } from "@/components";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import SectionBadge from "@/components/ui/section-badge";
import { Code, Heart, Users, Zap, Target, Lightbulb } from "lucide-react";

const AboutUs = () => {
    return (
        <Wrapper className="flex flex-col items-center justify-center py-12 relative">
            {/* Background effects */}
            <div className="absolute inset-0 dark:bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[linear-gradient(to_right,#161616_1px,transparent_1px),linear-gradient(to_bottom,#161616_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_110%)] -z-10 h-full" />
            <div className="hidden md:block absolute top-0 -right-1/3 w-72 h-72 bg-primary rounded-full blur-[10rem] -z-10"></div>
            <div className="hidden md:block absolute bottom-0 -left-1/3 w-72 h-72 bg-indigo-600 rounded-full blur-[10rem] -z-10"></div>
            
            <Container>
                <div id="quem-nos-somos" className="max-w-md mx-auto text-start md:text-center scroll-mt-28 md:scroll-mt-32">
                    <SectionBadge title="Quem Nós Somos" />
                    <h2 className="text-3xl lg:text-4xl font-semibold mt-6">
                        Transformamos ideias em realidade digital
                    </h2>
                    <p className="text-muted-foreground mt-6">
                        Somos uma equipe apaixonada por tecnologia, dedicada a criar soluções inovadoras 
                        que impulsionam o crescimento dos negócios no mundo digital.
                    </p>
                </div>
            </Container>

            <Container>
                <div className="flex flex-col items-center justify-center py-10 md:py-20 w-full">
                    {/* Valores da empresa */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 w-full gap-4 md:gap-8 mb-16">
                        <Card className="flex flex-col items-center text-center p-6 border-none shadow-none bg-transparent">
                            <div className="flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
                                <Target className="w-8 h-8 text-primary" />
                            </div>
                            <CardTitle className="text-lg font-semibold mb-2">
                                Nossa Missão
                            </CardTitle>
                            <CardDescription className="text-sm text-muted-foreground">
                                Democratizar o acesso à tecnologia e ajudar negócios a prosperarem no ambiente digital.
                            </CardDescription>
                        </Card>

                        <Card className="flex flex-col items-center text-center p-6 border-none shadow-none bg-transparent">
                            <div className="flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
                                <Lightbulb className="w-8 h-8 text-primary" />
                            </div>
                            <CardTitle className="text-lg font-semibold mb-2">
                                Nossa Visão
                            </CardTitle>
                            <CardDescription className="text-sm text-muted-foreground">
                                Ser referência em soluções web inovadoras e acessíveis para empreendedores.
                            </CardDescription>
                        </Card>

                        <Card className="flex flex-col items-center text-center p-6 border-none shadow-none bg-transparent">
                            <div className="flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
                                <Heart className="w-8 h-8 text-primary" />
                            </div>
                            <CardTitle className="text-lg font-semibold mb-2">
                                Nossos Valores
                            </CardTitle>
                            <CardDescription className="text-sm text-muted-foreground">
                                Transparência, qualidade, inovação e compromisso com o sucesso dos nossos clientes.
                            </CardDescription>
                        </Card>

                        <Card className="flex flex-col items-center text-center p-6 border-none shadow-none bg-transparent">
                            <div className="flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
                                <Code className="w-8 h-8 text-primary" />
                            </div>
                            <CardTitle className="text-lg font-semibold mb-2">
                                Nossa Expertise
                            </CardTitle>
                            <CardDescription className="text-sm text-muted-foreground">
                                Tecnologias modernas, design responsivo e soluções que realmente fazem a diferença.
                            </CardDescription>
                        </Card>
                    </div>

                    {/* Nossa História */}
                    <div className="max-w-4xl mx-auto">
                        <div className="bg-muted/20 rounded-xl p-8 md:p-12 border border-border/50">
                            <h3 className="text-2xl font-semibold mb-8 text-center">
                                Nossa Jornada
                            </h3>
                            <div className="space-y-6 text-muted-foreground leading-relaxed">
                                <p className="text-base">
                                    Tudo começou com uma simples pergunta: &ldquo;Como podemos tornar a tecnologia mais acessível 
                                    para quem realmente precisa?&rdquo; A partir dessa inquietação, nasceu a <strong className="text-foreground">Firestack</strong>, 
                                    um projeto dedicado a criar soluções web modernas e eficientes para quem busca 
                                    profissionalizar seu negócio no mundo digital.
                                </p>
                                <p className="text-base">
                                    Nossa abordagem combina <strong className="text-foreground">criatividade com funcionalidade</strong>, 
                                    sempre focando na experiência do usuário e nos resultados reais. Acreditamos que cada 
                                    projeto é único e merece uma solução personalizada que reflita a essência do seu empreendimento.
                                </p>
                                <p className="text-base">
                                    Mantemo-nos sempre atualizados com as <strong className="text-foreground">tecnologias mais modernas</strong> 
                                    do mercado, garantindo que nossos clientes tenham acesso às melhores soluções disponíveis. 
                                    Nosso diferencial está na capacidade de transformar ideias complexas em interfaces 
                                    intuitivas e funcionais.
                                </p>
                                <p className="text-base">
                                    Nosso objetivo é entregar não apenas código, mas sim <strong className="text-foreground">experiências 
                                    digitais completas</strong> que fazem a diferença na vida das pessoas e no crescimento 
                                    dos negócios. Cada projeto é uma oportunidade de criar algo único e impactante.
                                </p>
                            </div>

                            {/* Estatísticas */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 pt-8 border-t border-border/50">
                                <div className="text-center">
                                    <div className="text-3xl font-bold text-primary mb-2">50+</div>
                                    <div className="text-sm text-muted-foreground">Projetos Entregues</div>
                                </div>
                                <div className="text-center">
                                    <div className="text-3xl font-bold text-primary mb-2">98%</div>
                                    <div className="text-sm text-muted-foreground">Satisfação dos Clientes</div>
                                </div>
                                <div className="text-center">
                                    <div className="text-3xl font-bold text-primary mb-2">2+</div>
                                    <div className="text-sm text-muted-foreground">Anos de Experiência</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </Container>
        </Wrapper>
    );
};

export default AboutUs;

import { Container, Icons } from "@/components";
import { buttonVariants } from "@/components/ui/button";
import { Sheet, SheetTrigger, SheetContent, SheetHeader, SheetFooter } from "@/components/ui/sheet";
import { Menu, X } from "lucide-react";
// import { UserButton, } from "@clerk/nextjs";
// import { currentUser } from "@clerk/nextjs/server";
import Link from "next/link";
import Image from "next/image";

const Navbar = async () => {

    // const user = await currentUser();

    return (
    <header className="px-4 h-16 sticky top-0 inset-x-0 w-full bg-background/40 backdrop-blur-lg border-b border-border z-50">
            <Container reverse>
                <div className="flex items-center justify-between h-full mx-auto md:max-w-screen-xl">
                    <div className="flex items-start">
                        <Link href="/" className="flex items-center gap-3">
                            <Image
                                src="/icons/sem-background.png"
                                alt="YamiDev Símbolo"
                                width={40}
                                height={40}
                                className="w-10 h-10 object-contain -mt-1"
                            />
                            <Image
                                src="/icons/nome.png"
                                alt="YamiDev Nome"
                                width={80}
                                height={80}
                                className="w-20 h-20 object-contain hidden sm:block -mt-1"
                            />
                        </Link>
                    </div>
                    <nav className="hidden md:block absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2">
                        <ul className="flex items-center justify-center gap-8">
                            <Link href="#pricing" className="hover:text-foreground/80 text-sm">Serviços & Planos</Link>
                            <Link href="#quem-nos-somos" className="hover:text-foreground/80 text-sm">Quem Nós Somos</Link>
                            <Link href="#portfolio-cta" className="hover:text-foreground/80 text-sm">Portfólios</Link>
                            <Link href="#contato" className="hover:text-foreground/80 text-sm">Contato</Link>
                        </ul>
                    </nav>
                    <div className="flex items-center gap-4">
                        {/* Mobile hamburger menu */}
                        <div className="md:hidden">
                            <Sheet>
                                <SheetTrigger asChild>
                                    <button aria-label="Abrir menu" className={buttonVariants({ size: "sm", variant: "ghost" })}>
                                        <Menu className="w-5 h-5" />
                                    </button>
                                </SheetTrigger>
                                <SheetContent side="right">
                                    <SheetHeader>
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-3">
                                                <Image src="/icons/simbolo-sem-fundo.png" alt="YamiDev" width={36} height={36} className="w-9 h-9" />
                                                <span className="font-semibold">YamiDev</span>
                                            </div>
                                        </div>
                                    </SheetHeader>
                                    <nav className="mt-6 flex flex-col gap-4">
                                        <Link href="#pricing" className="text-lg">Serviços & Planos</Link>
                                        <Link href="#quem-nos-somos" className="text-lg">Quem Nós Somos</Link>
                                        <Link href="#portfolio-cta" className="text-lg">Portfólios</Link>
                                        <Link href="#contato" className="text-lg">Contato</Link>
                                    </nav>
                                    <SheetFooter className="mt-6">
                                        <div className="flex flex-col gap-3 w-full">
                                            <Link href="https://wa.me/5515991615085?text=Olá! Quero começar minha jornada digital" className={buttonVariants({ size: "default", className: "w-full text-center" })}>
                                                Começar agora
                                            </Link>
                                        </div>
                                    </SheetFooter>
                                </SheetContent>
                            </Sheet>
                        </div>
                        {/* {user ? (
                            <UserButton />
                        ) : (
                            <>
                                <Link href="/sign-in" className={buttonVariants({ size: "sm", variant: "ghost" })}>
                                    Entrar
                                </Link>
                                <Link href="/sign-up" className={buttonVariants({ size: "sm", className: "hidden md:flex" })}>
                                    Começar agora
                                </Link>
                            </>
                        )} */}
                       
                        <Link href="https://wa.me/5515991615085?text=Olá! Quero começar minha jornada digital" className={buttonVariants({ size: "sm", className: "hidden md:flex" })}>
                            Começar agora
                        </Link>
                    </div>
                </div>
            </Container>
        </header>
    )
};

export default Navbar

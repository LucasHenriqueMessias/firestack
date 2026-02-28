"use client";

import { useFirebaseAnalytics } from "@/hooks/useFirebaseAnalytics";
import { Button } from "@/components/ui/button";
import { ArrowRight, Zap } from "lucide-react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import Link from "next/link";

interface AnalyticsWrapperProps {
  children: React.ReactNode;
}

export const AnalyticsWrapper: React.FC<AnalyticsWrapperProps> = ({ children }) => {
  const { trackButtonClick, trackConversion } = useFirebaseAnalytics();

  return (
    <div>
      {children}
    </div>
  );
};

// Componente específico para os botões de pricing
export const PricingButton: React.FC<{
  planName: string;
  href: string;
  children: React.ReactNode;
  className: string;
}> = ({ planName, href, children, className }) => {
  const { trackButtonClick, trackConversion } = useFirebaseAnalytics();

  const handleClick = () => {
    trackButtonClick(`${planName}_cta`, 'pricing_section');
    trackConversion('pricing_interest', 0);
  };

  return (
    <Link href={href} onClick={handleClick} className={className}>
      {children}
    </Link>
  );
};

// Componente para o botão hero
export const HeroButton: React.FC<{
  href: string;
  children: React.ReactNode;
  className: string;
}> = ({ href, children, className }) => {
  const { trackButtonClick } = useFirebaseAnalytics();

  const handleClick = () => {
    trackButtonClick('hero_cta', 'hero_section');
  };

  return (
    <Link href={href} onClick={handleClick} className={className}>
      {children}
    </Link>
  );
};

// Componente para o botão sign-in
export const SignInButton: React.FC<{
  href: string;
  children: React.ReactNode;
  className?: string;
}> = ({ href, children, className }) => {
  const { trackButtonClick } = useFirebaseAnalytics();

  const handleClick = () => {
    trackButtonClick('sign_in_cta', 'lamp_section');
  };

  return (
    <Link href={href} onClick={handleClick} className={className}>
      {children}
    </Link>
  );
};

// Componente para o formulário de newsletter
export const NewsletterForm: React.FC = () => {
  const { trackConversion } = useFirebaseAnalytics();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    trackConversion('newsletter_signup', 1);
  };

  return (
    <form 
      className="flex flex-col md:flex-row items-center gap-2 w-full md:max-w-xs"
      onSubmit={handleSubmit}
    >
      <Input
        required
        type="email"
        placeholder="Digite seu email"
        className="focus-visible:ring-0 focus-visible:ring-transparent focus-visible:border-primary duration-300 w-full"
      />
      <Button type="submit" size="sm" variant="secondary" className="w-full md:w-max">
        Assinar
      </Button>
    </form>
  );
};

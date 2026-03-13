"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
const investorAvatars = [
  { src: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&q=80", fallback: "JD" },
  { src: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&q=80", fallback: "AS" },
  { src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&q=80", fallback: "MR" },
  { src: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&q=80", fallback: "PL" },
];

export function Hero() {
  return (
    <section className="relative w-full overflow-hidden bg-background">
      <div className="relative z-10 mx-auto h-full w-full max-w-full">
        <div className="grid grid-cols-1 md:min-h-screen md:grid-cols-12">
          {/* Image Side */}
          <div className="h-72 w-full md:col-span-6 md:h-full relative">
            <Image
              alt="Vista aérea de Encarnación, Paraguai"
              className="h-full w-full overflow-hidden object-cover object-center"
              fill
              priority
              src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&h=1080&fit=crop&q=80"
            />
            <div className="absolute inset-0 bg-primary/30" />
          </div>

          {/* Content Side */}
          <div className="flex w-full items-center justify-between px-6 pt-10 pb-12 text-left md:col-span-6 md:pt-24 md:pr-8 md:pb-12 md:pl-12">
            <div className="w-full max-w-2xl space-y-6">
              <p className="text-accent text-sm uppercase tracking-[0.25em] font-medium">
                Consultora de Inversiones
              </p>
              
              <h1 className="font-serif text-4xl font-normal tracking-tight text-foreground md:text-5xl lg:text-6xl text-balance leading-[1.1]">
                Invista no Paraguai com Segurança e Rentabilidade
              </h1>

              <p className="max-w-xl font-light text-base text-muted-foreground md:text-lg lg:text-xl leading-relaxed">
                Diversifique seu patrimônio com as melhores opções de imóveis e 
                terrenos em Encarnación. Oportunidades exclusivas para investidores 
                que buscam valorização.
              </p>

              <div className="mt-auto space-y-8 pt-4">
                {/* Investors Avatars */}
                <div className="flex flex-wrap items-center gap-4">
                  <div className="flex -space-x-3">
                    {investorAvatars.map((avatar, i) => (
                      <Avatar
                        className="size-11 border-2 border-background transition-all duration-300 hover:scale-110"
                        key={i}
                      >
                        <AvatarImage src={avatar.src} alt={`Investidor ${i + 1}`} />
                        <AvatarFallback className="bg-secondary text-secondary-foreground text-xs">
                          {avatar.fallback}
                        </AvatarFallback>
                      </Avatar>
                    ))}
                  </div>
                  <div className="flex flex-col text-sm">
                    <span className="text-lg font-semibold text-foreground">50+</span>
                    <span className="text-muted-foreground">Investidores Satisfeitos</span>
                  </div>
                </div>

                {/* CTA Button */}
                <div className="flex w-fit gap-6">
                  <Link href="/imoveis" className="group flex items-center gap-0">
                    <span className="rounded-l-full bg-accent px-6 py-3.5 text-accent-foreground font-medium duration-300 ease-in-out group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      Ver Oportunidades
                    </span>
                    <div className="relative flex h-fit cursor-pointer items-center overflow-hidden rounded-r-full bg-accent p-4 text-accent-foreground duration-300 ease-in-out group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      <ArrowUpRight className="absolute h-5 w-5 -translate-x-1/2 transition-all duration-300 ease-in-out group-hover:translate-x-10" />
                      <ArrowUpRight className="absolute h-5 w-5 -translate-x-10 transition-all duration-300 ease-in-out group-hover:-translate-x-1/2" />
                    </div>
                  </Link>
                </div>
              </div>


            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

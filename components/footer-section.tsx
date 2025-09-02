"use client"

import { Twitter, Github, Linkedin } from "lucide-react"

export function FooterSection() {
  return (
    <footer className="w-full max-w-[1320px] mx-auto px-5 flex flex-col md:flex-row justify-between items-start gap-8 md:gap-0 py-10 md:py-[70px]">
      {/* Left Section: Logo, Description, Social Links */}
      <div className="flex flex-col justify-start items-start gap-8 p-4 md:p-8">
        <div className="flex gap-3 items-stretch justify-center">
          <div className="text-center text-foreground text-xl font-semibold leading-4">YAPAYAZILIM</div>
        </div>
        <p className="text-foreground/90 text-sm font-medium leading-[18px] text-left">Yapay Zeka ile Geleceği Şekillendirin</p>
        <div className="flex justify-start items-start gap-3">
          <a href="#" aria-label="Twitter" className="w-4 h-4 flex items-center justify-center">
            <Twitter className="w-full h-full text-muted-foreground" />
          </a>
          <a href="#" aria-label="GitHub" className="w-4 h-4 flex items-center justify-center">
            <Github className="w-full h-full text-muted-foreground" />
          </a>
          <a href="#" aria-label="LinkedIn" className="w-4 h-4 flex items-center justify-center">
            <Linkedin className="w-full h-full text-muted-foreground" />
          </a>
        </div>
      </div>
      {/* Right Section: Product, Company, Resources */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-12 p-4 md:p-8 w-full md:w-auto">
        <div className="flex flex-col justify-start items-start gap-3">
          <h3 className="text-muted-foreground text-sm font-medium leading-5">Ürün</h3>
          <div className="flex flex-col justify-end items-start gap-2">
            <a href="#features-section" className="text-foreground text-sm font-normal leading-5 hover:underline">
              Çözümler
            </a>
            <a href="#pricing-section" className="text-foreground text-sm font-normal leading-5 hover:underline">
              Fiyatlandırma
            </a>
            <a href="#" className="text-foreground text-sm font-normal leading-5 hover:underline">
              Entegrasyonlar
            </a>
            <a href="#" className="text-foreground text-sm font-normal leading-5 hover:underline">
              Gerçek Zamanlı İzleme
            </a>
            <a href="#" className="text-foreground text-sm font-normal leading-5 hover:underline">
              Çoklu AI Ajanları
            </a>
          </div>
        </div>
        <div className="flex flex-col justify-start items-start gap-3">
          <h3 className="text-muted-foreground text-sm font-medium leading-5">Şirket</h3>
          <div className="flex flex-col justify-center items-start gap-2">
            <a href="#about-section" className="text-foreground text-sm font-normal leading-5 hover:underline">
              Hakkımızda
            </a>
            <a href="#" className="text-foreground text-sm font-normal leading-5 hover:underline">
              Ekibimiz
            </a>
            <a href="#" className="text-foreground text-sm font-normal leading-5 hover:underline">
              Kariyer
            </a>
            <a href="#" className="text-foreground text-sm font-normal leading-5 hover:underline">
              Marka
            </a>
            <a href="#contact" className="text-foreground text-sm font-normal leading-5 hover:underline">
              İletişim
            </a>
          </div>
        </div>
        <div className="flex flex-col justify-start items-start gap-3">
          <h3 className="text-muted-foreground text-sm font-medium leading-5">Kaynaklar</h3>
          <div className="flex flex-col justify-center items-start gap-2">
            <a href="#" className="text-foreground text-sm font-normal leading-5 hover:underline">
              Kullanım Şartları
            </a>
            <a href="#" className="text-foreground text-sm font-normal leading-5 hover:underline">
              API Referansı
            </a>
            <a href="#" className="text-foreground text-sm font-normal leading-5 hover:underline">
              Dokümantasyon
            </a>
            <a href="#" className="text-foreground text-sm font-normal leading-5 hover:underline">
              Topluluk
            </a>
            <a href="#" className="text-foreground text-sm font-normal leading-5 hover:underline">
              Destek
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

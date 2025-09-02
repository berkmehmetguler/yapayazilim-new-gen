import { Button } from "@/components/ui/button"
import Link from "next/link"

export function AboutSection() {
  return (
    <section className="w-full px-5 py-16 md:py-24 overflow-hidden flex flex-col justify-center items-center">
      <div className="max-w-6xl mx-auto text-center">
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
            Hakkımızda
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            YAPAYAZILIM, yapay zeka teknolojilerini kullanarak işletmelerin dijital dönüşümünü hızlandırmayı hedefleyen 
            yenilikçi bir teknoloji şirketidir.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div className="text-left">
            <h3 className="text-2xl font-semibold text-foreground mb-4">Misyonumuz</h3>
            <p className="text-muted-foreground leading-relaxed">
              İşletmelerin yapay zeka teknolojilerini kolayca benimseyebilmeleri için kullanıcı dostu, 
              güvenilir ve ölçeklenebilir çözümler geliştirmek. Her ölçekteki organizasyonun AI'ın 
              gücünden yararlanabilmesini sağlamak.
            </p>
          </div>
          
          <div className="text-left">
            <h3 className="text-2xl font-semibold text-foreground mb-4">Vizyonumuz</h3>
            <p className="text-muted-foreground leading-relaxed">
              Yapay zeka teknolojilerini demokratikleştirerek, her işletmenin dijital dönüşüm yolculuğunda 
              güvenilir bir partner olmak. Türkiye'yi AI teknolojilerinde global bir merkez haline getirmek.
            </p>
          </div>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="text-center p-6 rounded-lg bg-card border border-border">
            <div className="text-3xl font-bold text-primary mb-2">50+</div>
            <div className="text-muted-foreground">Mutlu Müşteri</div>
          </div>
          
          <div className="text-center p-6 rounded-lg bg-card border border-border">
            <div className="text-3xl font-bold text-primary mb-2">99.9%</div>
            <div className="text-muted-foreground">Uptime Garantisi</div>
          </div>
          
          <div className="text-center p-6 rounded-lg bg-card border border-border">
            <div className="text-3xl font-bold text-primary mb-2">24/7</div>
            <div className="text-muted-foreground">Teknik Destek</div>
          </div>
        </div>
        
        <div className="mb-12">
          <h3 className="text-3xl font-semibold text-foreground mb-6">Neden YAPAYAZILIM?</h3>
          <div className="grid md:grid-cols-2 gap-8 text-left">
            <div>
              <h4 className="text-xl font-semibold text-foreground mb-3">Uzman Ekip</h4>
              <p className="text-muted-foreground">
                Yapay zeka, makine öğrenmesi ve yazılım geliştirme alanlarında uzmanlaşmış deneyimli 
                ekibimizle en güncel teknolojileri kullanarak çözümler geliştiriyoruz.
              </p>
            </div>
            
            <div>
              <h4 className="text-xl font-semibold text-foreground mb-3">Güvenlik Odaklı</h4>
              <p className="text-muted-foreground">
                Müşteri verilerinin güvenliği bizim için en önemli önceliktir. En yüksek güvenlik 
                standartlarını kullanarak verilerinizi koruyoruz.
              </p>
            </div>
            
            <div>
              <h4 className="text-xl font-semibold text-foreground mb-3">Özelleştirilebilir</h4>
              <p className="text-muted-foreground">
                Her işletmenin benzersiz ihtiyaçlarına uygun özelleştirilebilir çözümler sunuyoruz. 
                Tek size özel AI modelleri geliştiriyoruz.
              </p>
            </div>
            
            <div>
              <h4 className="text-xl font-semibold text-foreground mb-3">Sürekli İnovasyon</h4>
              <p className="text-muted-foreground">
                Teknoloji dünyasındaki en son gelişmeleri takip ediyor ve ürünlerimizi sürekli 
                olarak geliştiriyoruz.
              </p>
            </div>
          </div>
        </div>
        
        <Link href="#contact">
          <Button className="px-8 py-4 text-lg font-semibold bg-primary text-primary-foreground hover:bg-primary/90 rounded-full">
            Bizimle İletişime Geçin
          </Button>
        </Link>
      </div>
    </section>
  )
}

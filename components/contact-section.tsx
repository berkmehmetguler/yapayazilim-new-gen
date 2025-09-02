"use client"

import { useState } from "react";

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Mail, Phone, MapPin, Send } from "lucide-react"

import { ToastContainer, toast } from 'react-toastify';



export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = () => {
    const { name, email, company, phone, message } = formData;

    if (!name || !email || !company || !phone || !message) {
      toast.error("Lütfen tüm alanları doldurun");
      return;
    }

    // form reset
    setFormData({
      name: "",
      email: "",
      company: "",
      phone: "",
      message: "",
    });

    toast.success("Mesaj gönderildi");
  };

  return (
    <section id="contact" className="w-full px-5 py-16 md:py-24 overflow-hidden flex flex-col justify-center items-center">
      <div className="max-w-6xl mx-auto w-full">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
            İletişime Geçin
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Yapay zeka çözümlerimiz hakkında bilgi almak veya demo talep etmek için bizimle iletişime geçin.
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-foreground mb-6">Mesaj Gönderin</h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Ad Soyad</label>
                <Input placeholder="Adınız ve soyadınız" className="w-full" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">E-posta</label>
                <Input type="email" placeholder="ornek@email.com" className="w-full" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Şirket</label>
              <Input placeholder="Şirket adınız" className="w-full" value={formData.company} onChange={(e) => setFormData({ ...formData, company: e.target.value })} />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Telefon</label>
              <Input placeholder="Telefon numaranız" className="w-full" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Mesaj</label>
              <Textarea 
                placeholder="Mesajınızı buraya yazın..." 
                className="w-full min-h-[120px]" 
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              />
            </div>
            
            <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 py-3 text-lg font-semibold"
            onClick={handleSubmit}
            >
              <Send className="w-5 h-15 mr-2" />
              Mesaj Gönder
            </Button>
            <ToastContainer />
          </div>
          
          {/* Contact Information */}
          <div className="space-y-8">
            <h3 className="text-2xl font-semibold text-foreground mb-6">İletişim Bilgileri</h3>
            
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">E-posta</h4>
                  <p className="text-muted-foreground">info@yapayazilim.com</p>
                  <p className="text-muted-foreground">destek@yapayazilim.com</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Telefon</h4>
                  <p className="text-muted-foreground">+90 (212) 555 0123</p>
                  <p className="text-muted-foreground">+90 (532) 555 0123</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Adres</h4>
                  <p className="text-muted-foreground">
                    Levent Mahallesi, Büyükdere Caddesi<br />
                    No: 123, Şişli/İstanbul<br />
                    Türkiye
                  </p>
                </div>
              </div>
            </div>
            
            <div className="pt-8 border-t border-border">
              <h4 className="font-semibold text-foreground mb-4">Çalışma Saatleri</h4>
              <div className="space-y-2 text-muted-foreground">
                <p>Pazartesi - Cuma: 09:00 - 18:00</p>
                <p>Cumartesi: 10:00 - 14:00</p>
                <p>Pazar: Kapalı</p>
              </div>
            </div>
            
            <div className="pt-8 border-t border-border">
              <h4 className="font-semibold text-foreground mb-4">Acil Durumlar</h4>
              <p className="text-muted-foreground mb-3">
                Teknik destek için 7/24 hizmet veriyoruz.
              </p>
              <Button variant="outline" className="w-full">
                <Phone className="w-4 h-4 mr-2" />
                Acil Destek Hattı
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

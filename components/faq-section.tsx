"use client"

import type React from "react"
import { useState } from "react"
import { ChevronDown } from "lucide-react"

const faqData = [
  {
    question: "YAPAYAZILIM nedir ve kimler için tasarlandı?",
    answer:
      "YAPAYAZILIM, işletmelerin yapay zeka teknolojilerini kullanarak dijital dönüşümünü hızlandırmak için tasarlanmış bir platformdur. Küçük işletmelerden büyük kurumlara kadar her ölçekteki organizasyon için uygun çözümler sunar.",
  },
  {
    question: "YAPAYAZILIM'in AI analiz sistemi nasıl çalışır?",
    answer:
      "AI sistemimiz verilerinizi gerçek zamanlı olarak analiz eder, iyileştirme önerileri sunar, potansiyel sorunları tespit eder ve en iyi uygulamaları sağlar. Kodlama kalıplarınızdan öğrenir ve ekibinizin standartlarına uyum sağlar.",
  },
  {
    question: "Mevcut sistemlerimle entegre edebilir miyim?",
    answer:
      "Evet! YAPAYAZILIM, popüler iş araçları ile tek tıkla entegrasyon sunar. GitHub, GitLab, VS Code, Slack ve daha birçok araç ile uyumludur. MCP bağlantımız sayesinde tüm geliştirme yığınınızda kolayca yönetim sağlayabilirsiniz.",
  },
  {
    question: "Ücretsiz planda neler dahil?",
    answer:
      "Ücretsiz plan, temel AI analiz araçları, 5 AI sorgusu/ay, e-posta desteği, temel raporlama ve mobil uygulama erişimi içerir. Başlangıç yapmak isteyen bireysel kullanıcılar için idealdir.",
  },
  {
    question: "Çoklu AI ajanları nasıl çalışır?",
    answer:
      "Çoklu AI ajanlarımız, kod tabanınızın farklı bölümlerinde aynı anda çalışabilir, karmaşık problemleri geleneksel tek iş parçacıklı yaklaşımlardan daha hızlı çözer. Hata düzeltmeleri, özellik geliştirme ve kod optimizasyonu gibi farklı görevleri eşzamanlı olarak yönetmek için birden fazla ajan başlatabilirsiniz.",
  },
  {
    question: "Verilerim YAPAYAZILIM ile güvenli mi?",
    answer:
      "Kesinlikle. Kurumsal düzeyde güvenlik önlemleri kullanıyoruz: uçtan uca şifreleme, güvenli veri iletimi ve endüstri standartlarına uyumluluk. Verileriniz açık izniniz olmadan güvenli ortamınızdan ayrılmaz ve kurumsal müşteriler için şirket içi dağıtım seçenekleri sunuyoruz.",
  },
]

interface FAQItemProps {
  question: string
  answer: string
  isOpen: boolean
  onToggle: () => void
}

const FAQItem = ({ question, answer, isOpen, onToggle }: FAQItemProps) => {
  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault()
    onToggle()
  }
  return (
    <div
      className={`w-full bg-[rgba(231,236,235,0.08)] shadow-[0px_2px_4px_rgba(0,0,0,0.16)] overflow-hidden rounded-[10px] outline outline-1 outline-border outline-offset-[-1px] transition-all duration-500 ease-out cursor-pointer`}
      onClick={handleClick}
    >
      <div className="w-full px-5 py-[18px] pr-4 flex justify-between items-center gap-5 text-left transition-all duration-300 ease-out">
        <div className="flex-1 text-foreground text-base font-medium leading-6 break-words">{question}</div>
        <div className="flex justify-center items-center">
          <ChevronDown
            className={`w-6 h-6 text-muted-foreground-dark transition-all duration-500 ease-out ${isOpen ? "rotate-180 scale-110" : "rotate-0 scale-100"}`}
          />
        </div>
      </div>
      <div
        className={`overflow-hidden transition-all duration-500 ease-out ${isOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"}`}
        style={{
          transitionProperty: "max-height, opacity, padding",
          transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)",
        }}
      >
        <div
          className={`px-5 transition-all duration-500 ease-out ${isOpen ? "pb-[18px] pt-2 translate-y-0" : "pb-0 pt-0 -translate-y-2"}`}
        >
          <div className="text-foreground/80 text-sm font-normal leading-6 break-words">{answer}</div>
        </div>
      </div>
    </div>
  )
}

export function FAQSection() {
  const [openItems, setOpenItems] = useState<Set<number>>(new Set())
  const toggleItem = (index: number) => {
    const newOpenItems = new Set(openItems)
    if (newOpenItems.has(index)) {
      newOpenItems.delete(index)
    } else {
      newOpenItems.add(index)
    }
    setOpenItems(newOpenItems)
  }
  return (
    <section className="w-full pt-[66px] pb-20 md:pb-40 px-5 relative flex flex-col justify-center items-center">
      <div className="w-[300px] h-[500px] absolute top-[150px] left-1/2 -translate-x-1/2 origin-top-left rotate-[-33.39deg] bg-primary/10 blur-[100px] z-0" />
      <div className="self-stretch pt-8 pb-8 md:pt-14 md:pb-14 flex flex-col justify-center items-center gap-2 relative z-10">
        <div className="flex flex-col justify-start items-center gap-4">
          <h2 className="w-full max-w-[435px] text-center text-foreground text-4xl font-semibold leading-10 break-words">
            Sıkça Sorulan Sorular
          </h2>
          <p className="self-stretch text-center text-muted-foreground text-sm font-medium leading-[18.20px] break-words">
            YAPAYAZILIM hakkında bilmeniz gereken her şey ve iş akışınızı nasıl dönüştürebileceği
          </p>
        </div>
      </div>
      <div className="w-full max-w-[600px] pt-0.5 pb-10 flex flex-col justify-start items-start gap-4 relative z-10">
        {faqData.map((faq, index) => (
          <FAQItem key={index} {...faq} isOpen={openItems.has(index)} onToggle={() => toggleItem(index)} />
        ))}
      </div>
    </section>
  )
}

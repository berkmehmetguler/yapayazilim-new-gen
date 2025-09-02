import AiCodeReviews from "./bento/ai-code-reviews"
import RealtimeCodingPreviews from "./bento/real-time-previews"
import OneClickIntegrationsIllustration from "./bento/one-click-integrations-illustration"
import MCPConnectivityIllustration from "./bento/mcp-connectivity-illustration" // Updated import
import EasyDeployment from "./bento/easy-deployment"
import ParallelCodingAgents from "./bento/parallel-agents" // Updated import

const BentoCard = ({ title, description, Component }) => (
  <div className="overflow-hidden rounded-2xl border border-white/20 flex flex-col justify-start items-start relative">
    {/* Background with blur effect */}
    <div
      className="absolute inset-0 rounded-2xl"
      style={{
        background: "rgba(231, 236, 235, 0.08)",
        backdropFilter: "blur(4px)",
        WebkitBackdropFilter: "blur(4px)",
      }}
    />
    {/* Additional subtle gradient overlay */}
    <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-2xl" />

    <div className="self-stretch p-6 flex flex-col justify-start items-start gap-2 relative z-10">
      <div className="self-stretch flex flex-col justify-start items-start gap-1.5">
        <p className="self-stretch text-foreground text-lg font-normal leading-7">
          {title} <br />
          <span className="text-muted-foreground">{description}</span>
        </p>
      </div>
    </div>
    <div className="self-stretch h-72 relative -mt-0.5 z-10">
      <Component />
    </div>
  </div>
)

export function BentoSection() {
  const cards = [
    {
      title: "Yapay Zeka Destekli Analiz",
      description: "Verilerinizi analiz edin, trendleri keşfedin ve akıllı kararlar alın.",
      Component: AiCodeReviews,
    },
    {
      title: "Gerçek Zamanlı İzleme",
      description: "İş süreçlerinizi canlı olarak takip edin ve anında müdahale edin.",
      Component: RealtimeCodingPreviews,
    },
    {
      title: "Kolay Entegrasyon",
      description: "Mevcut sistemlerinizle sorunsuz entegrasyon sağlayın.",
      Component: OneClickIntegrationsIllustration,
    },
    {
      title: "Akıllı Otomasyon",
      description: "Tekrarlayan görevleri otomatikleştirin ve verimliliği artırın.",
      Component: MCPConnectivityIllustration, // Updated component
    },
    {
      title: "Çoklu AI Ajanları", // Swapped position
      description: "Karmaşık problemleri birden fazla AI ajanı ile çözün.",
      Component: ParallelCodingAgents, // Updated component
    },
    {
      title: "Hızlı Dağıtım", // Swapped position
      description: "Çözümlerinizi anında canlıya alın ve müşterilerinize sunun.",
      Component: EasyDeployment,
    },
  ]

  return (
    <section className="w-full px-5 flex flex-col justify-center items-center overflow-visible bg-transparent">
      <div className="w-full py-8 md:py-16 relative flex flex-col justify-start items-start gap-6">
        <div className="w-[547px] h-[938px] absolute top-[614px] left-[80px] origin-top-left rotate-[-33.39deg] bg-primary/10 blur-[130px] z-0" />
        <div className="self-stretch py-8 md:py-14 flex flex-col justify-center items-center gap-2 z-10">
          <div className="flex flex-col justify-start items-center gap-4">
            <h2 className="w-full max-w-[655px] text-center text-foreground text-4xl md:text-6xl font-semibold leading-tight md:leading-[66px]">
              İş Akışınızı AI ile Güçlendirin
            </h2>
            <p className="w-full max-w-[600px] text-center text-muted-foreground text-lg md:text-xl font-medium leading-relaxed">
              AI Ajanınızdan gerçek zamanlı işbirliği, sorunsuz entegrasyonlar ve operasyonlarınızı 
              optimize etmek için eyleme geçirilebilir içgörüler isteyin.
            </p>
          </div>
        </div>
        <div className="self-stretch grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 z-10">
          {cards.map((card) => (
            <BentoCard key={card.title} {...card} />
          ))}
        </div>
      </div>
    </section>
  )
}

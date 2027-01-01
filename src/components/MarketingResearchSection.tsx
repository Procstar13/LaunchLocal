import MarketingResearchCard from '@/components/MarketingResearchCard'

export default function MarketingResearchSection({
  compact = false,
}: {
  compact?: boolean
}) {
  return (
    <section
      id="marketing-research"
      className={`${compact ? 'bg-background py-10 sm:py-12' : 'bg-section-bg section-pad'}`}
    >
      <div className="page-shell">
        <MarketingResearchCard placement={compact ? 'homepage_marketing_research' : 'pricing_marketing_research'} />
      </div>
    </section>
  )
}

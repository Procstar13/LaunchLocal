import MarketingResearchCard from '@/components/MarketingResearchCard'

export default function MarketingResearchSection({
  compact = false,
}: {
  compact?: boolean
}) {
  return (
    <section id="marketing-research" className={`bg-background ${compact ? 'py-10 sm:py-12' : 'section-pad'}`}>
      <div className="page-shell">
        <MarketingResearchCard placement={compact ? 'homepage_marketing_research' : 'pricing_marketing_research'} />
      </div>
    </section>
  )
}

import { useMemo } from 'react'
import { BookOpen, Layers, Library, Sparkles } from 'lucide-react'
import { PageHeader } from '../components/common/PageHeader'
import { KnowledgeLibrary } from '../components/knowledge/KnowledgeLibrary'
import { useContent } from '../context/ContentProvider'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import {
  hvacActuatorsGuideArticle,
  knowledgeCategories,
} from '../data/knowledge'

export function KnowledgeHub() {
  const { content } = useContent()

  // Keep the dedicated HVAC actuators guide pinned as the featured article
  // even when the library is loaded from Supabase and does not contain it.
  const articles = useMemo(
    () => [
      hvacActuatorsGuideArticle,
      ...content.knowledge.filter((article) => article.slug !== hvacActuatorsGuideArticle.slug),
    ],
    [content.knowledge],
  )

  useDocumentMeta(
    'Knowledge Hub',
    'A technical knowledge library covering MEP, HVAC, BMS, building automation, fire protection, electrical systems and smart buildings.',
  )

  return (
    <div>
      <PageHeader
        eyebrow="Knowledge Hub"
        title={
          <>
            A technical library for{' '}
            <span className="text-gradient">building systems</span>
          </>
        }
        subtitle="Practical engineering notes across MEP, HVAC, BMS, automation, electrical and fire protection — written to be used in the field, not just read."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Knowledge Hub' }]}
        accent="cyan"
      >
        <span className="chip">
          <Layers className="h-3 w-3 text-accent" aria-hidden="true" />
          {knowledgeCategories.length} topics
        </span>
        <span className="chip">
          <Library className="h-3 w-3 text-violet" aria-hidden="true" />
          {articles.length} articles
        </span>
      </PageHeader>

      <div className="shell py-10 sm:py-12">
        <div className="mb-7 grid gap-3 sm:grid-cols-3">
          {[
            {
              icon: BookOpen,
              title: 'Field-first explanations',
              text: 'Definitions connect to the equipment and decisions behind them.',
            },
            {
              icon: Layers,
              title: 'Ten engineering categories',
              text: 'From MEP coordination to smart-building operations.',
            },
            {
              icon: Sparkles,
              title: 'Referenced, not recycled',
              text: 'Each article lists the standards and handbooks it draws on.',
            },
          ].map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.title}
                className="flex items-start gap-3 rounded-[10px] border border-line/20 bg-surface/40 px-4 py-3.5"
              >
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-line/25 bg-page/40 text-accent">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[11px] font-semibold text-ink">{item.title}</p>
                  <p className="mt-0.5 text-[10px] leading-4 text-muted">{item.text}</p>
                </div>
              </div>
            )
          })}
        </div>

        <KnowledgeLibrary articles={articles} />
      </div>
    </div>
  )
}

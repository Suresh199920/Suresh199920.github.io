import { ArrowUpRight, Play } from 'lucide-react'
import { YouTubeIcon } from '../common/BrandIcons'
import { useContent } from '../../context/ContentProvider'
import { SETUP_HINTS, YOUTUBE_CHANNELS } from '../../data/config'
import { isConfiguredUrl } from '../../lib/utils'
import { useToast } from '../../context/ToastProvider'
import { GlassCard } from '../common/GlassCard'
import { SmartImage } from '../common/SmartImage'
import { buttonStyles } from '../common/Button'
import { youtubeChannelVideos } from '../../data/social'
import type { Video } from '../../types'

export function YouTubeChannel() {
  const { content } = useContent()
  const { toast } = useToast()

  const hasManagedChannels = content.videos.some((video) => Boolean(video.channelId))
  const channels = YOUTUBE_CHANNELS.map((channel) => {
    const managed = content.videos.filter((video) => video.channelId === channel.channelId)
    const fallback = youtubeChannelVideos[channel.id] ?? []
    return {
      ...channel,
      videos: managed.length ? managed : hasManagedChannels ? [] : fallback,
    }
  })

  const openVideo = (video: Video) => {
    if (isConfiguredUrl(video.youtubeUrl)) {
      window.open(video.youtubeUrl, '_blank', 'noopener,noreferrer')
      return
    }
    toast(SETUP_HINTS.youtubeVideo, {
      title: 'Video link not configured',
      tone: 'warning',
    })
  }

  return (
    <div className="space-y-5">
      {channels.map((channel, index) => (
        <GlassCard key={channel.id} className="overflow-hidden" glow={channel.glow}>
          {/* Channel header printed on warm ink stock */}
          <div className="relative min-h-[200px] overflow-hidden border-b border-[#f4efe6]/10 bg-[#1a1612] sm:min-h-[220px]">
            <SmartImage
              src={channel.banner}
              alt={`${channel.name} channel banner`}
              className="absolute inset-0 h-full w-full"
              imgClassName="object-cover opacity-70 [filter:saturate(0.85)]"
              eager={index === 0}
              fallbackLabel={`${channel.name} banner`}
            />
            <div
              className="absolute inset-0 bg-[linear-gradient(90deg,rgba(26,22,18,0.96),rgba(26,22,18,0.72)_55%,rgba(26,22,18,0.5))]"
              aria-hidden="true"
            />
            <div className="pointer-events-none absolute inset-0 blueprint opacity-20" aria-hidden="true" />

            <div className="relative flex min-h-[200px] flex-col justify-between gap-5 p-4 sm:min-h-[220px] sm:p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#f4efe6]/20 bg-[#14110e]/60 px-2.5 py-1 font-mono text-[9px] font-medium uppercase tracking-[0.14em] text-[#f4efe6]/80 backdrop-blur">
                  <YouTubeIcon className="h-3 w-3 text-[#e46a4c]" aria-hidden="true" />
                  YouTube channel
                </span>
                <span className="rounded-full border border-[#f4efe6]/20 bg-[#14110e]/50 px-2.5 py-1 font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-[#f4efe6]/60 backdrop-blur">
                  {String(index + 1).padStart(2, '0')} / {String(channels.length).padStart(2, '0')}
                </span>
              </div>

              <div className="flex flex-wrap items-end justify-between gap-4">
                <div className="flex items-end gap-3">
                  <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border-2 border-[#f4efe6]/80 bg-[#f4efe6] shadow-[3px_3px_0_rgba(228,106,76,0.9)]">
                    <SmartImage
                      src={channel.avatar}
                      alt={`${channel.name} channel avatar`}
                      className="h-full w-full"
                      imgClassName="object-cover"
                      eager={index === 0}
                      fallbackLabel={channel.name}
                    />
                  </span>
                  <div className="pb-0.5">
                    <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-[#f4efe6] sm:text-xl">
                      {channel.name}
                    </h3>
                    <p className="mt-0.5 font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#f4efe6]/60">
                      {channel.handle} · {channel.videos.length} recent uploads
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 pb-0.5">
                  <a
                    href={channel.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonStyles('primary', 'sm', 'btn-paper')}
                  >
                    <YouTubeIcon className="h-3.5 w-3.5" aria-hidden="true" />
                    Subscribe
                  </a>
                  <a
                    href={channel.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#f4efe6]/30 px-4 py-2 text-xs font-semibold text-[#f4efe6] transition hover:border-[#f4efe6]/70 hover:bg-[#f4efe6]/10"
                  >
                    Visit channel
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="px-5 pb-5 pt-5 sm:px-6">
            <p className="max-w-3xl text-[12px] leading-6 text-muted">{channel.description}</p>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {channel.topics.map((topic) => (
                <span key={topic} className="chip">
                  {topic}
                </span>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-line/15 pt-4">
              <h4 className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-muted/70">
                Recent uploads
              </h4>
              <a
                href={channel.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-accent transition hover:gap-2"
              >
                View all
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>

            {channel.videos.length ? (
              <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {channel.videos.slice(0, 6).map((video) => {
                  const cardClass =
                    'group overflow-hidden rounded-[10px] border border-line/20 bg-page/30 text-left transition hover:border-accent/45 hover:shadow-[4px_4px_0_rgb(var(--accent-3))]'
                  const cardContent = (
                    <>
                      <span className="relative block aspect-video overflow-hidden bg-[#1a1612]">
                        <SmartImage
                          src={video.thumbnail}
                          alt={video.title}
                          className="h-full w-full"
                          imgClassName="transition-transform duration-700 group-hover:scale-105"
                          fallbackLabel="Video thumbnail"
                        />
                        <span className="absolute inset-0 bg-gradient-to-t from-[#1a1612]/80 via-transparent to-transparent" />
                        <span className="absolute inset-0 grid place-items-center">
                          <span className="grid h-9 w-9 place-items-center rounded-full border border-[#f4efe6]/30 bg-[#1a1612]/70 text-[#f4efe6] backdrop-blur transition group-hover:border-magenta group-hover:bg-[#e0ad58] group-hover:text-[#1a1612]">
                            <Play className="ml-0.5 h-3.5 w-3.5 fill-current" aria-hidden="true" />
                          </span>
                        </span>
                        {video.duration ? (
                          <span className="absolute bottom-1.5 right-1.5 rounded-[4px] bg-[#1a1612]/80 px-1.5 py-0.5 font-mono text-[8px] text-[#f4efe6]">
                            {video.duration}
                          </span>
                        ) : null}
                        {!isConfiguredUrl(video.youtubeUrl) ? (
                          <span className="absolute left-1.5 top-1.5 rounded-full border border-[#e0ad58]/45 bg-[#1a1612]/75 px-1.5 py-0.5 font-mono text-[7px] font-semibold uppercase tracking-[0.1em] text-[#f0c36a] backdrop-blur">
                            Sample
                          </span>
                        ) : null}
                      </span>
                      <span className="block p-3">
                        <span className="line-clamp-2 block font-display text-[12.5px] font-semibold leading-5 text-ink transition group-hover:text-accent">
                          {video.title}
                        </span>
                        <span className="mt-1 flex items-center justify-between gap-2 text-[9px] text-muted/60">
                          <span>
                            {video.views} · {video.published}
                          </span>
                          <span className="shrink-0 rounded-full border border-line/25 px-1.5 py-0.5 text-[8px] uppercase tracking-[0.08em]">
                            {video.category}
                          </span>
                        </span>
                      </span>
                    </>
                  )

                  return isConfiguredUrl(video.youtubeUrl) ? (
                    <a
                      key={video.id}
                      href={video.youtubeUrl ?? undefined}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cardClass}
                      aria-label={`Open video: ${video.title}`}
                    >
                      {cardContent}
                    </a>
                  ) : (
                    <button
                      key={video.id}
                      type="button"
                      onClick={() => openVideo(video)}
                      className={cardClass}
                      aria-label={`Open video: ${video.title}`}
                    >
                      {cardContent}
                    </button>
                  )
                })}
              </div>
            ) : (
              <p className="mt-3 rounded-[8px] border border-line/20 bg-page/30 px-3 py-3 text-[11px] leading-5 text-muted">
                No published uploads for this channel yet. Add them in{' '}
                <code className="text-accent/70">/admin → Videos</code> and choose{' '}
                <strong className="text-ink">{channel.name}</strong> as the channel.
              </p>
            )}
          </div>
        </GlassCard>
      ))}
    </div>
  )
}

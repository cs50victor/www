'use client'

const ENABLE_PRELOADER = false

import { motion } from 'motion/react'
import { Magnetic } from '@/components/ui/magnetic'
import Image from 'next/image'
import Link from 'next/link'
import { AnimatedBackground } from '@/components/ui/animated-background'
import { WORK_EXPERIENCE, SOCIAL_LINKS } from '@/lib/constants'
import { useRouter, useSearchParams } from 'next/navigation'
import { Suspense } from 'react'
import { CursorText } from '@/components/cursor-text'
import { InfiniteSlider } from '@/components/motion-primitives/infinite-slider'
import { ALL_WRITINGS } from './_w'
// import { BrutalistWorkGrid } from '@/components/brutalist-work-grid'
import { ChromePreloader } from '@/components/chrome-preloader'

const TABS = ['About', 'Experience', 'Contact']
const EXPERIENCE_LOGOS = [...new Set(WORK_EXPERIENCE.map(({ img_src }) => img_src))]

const VARIANTS_CONTAINER = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
}

const VARIANTS_SECTION = {
  hidden: { opacity: 0, y: 20, filter: 'blur(8px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)' },
}

const TRANSITION_SECTION = {
  duration: 0.3,
}

function MagneticSocialLink({
  children,
  link,
}: {
  children: React.ReactNode
  link: string
}) {
  return (
    <Magnetic springOptions={{ bounce: 0 }} intensity={0.3}>
      <a
        href={link}
        className="group relative inline-flex shrink-0 items-center gap-[1px] rounded-full px-2.5 py-1 text-sm transition-colors duration-200 hover:underline"
      >
        {children}
        <svg
          width="15"
          height="15"
          viewBox="0 0 15 15"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-3 w-3"
        >
          <path
            d="M3.64645 11.3536C3.45118 11.1583 3.45118 10.8417 3.64645 10.6465L10.2929 4L6 4C5.72386 4 5.5 3.77614 5.5 3.5C5.5 3.22386 5.72386 3 6 3L11.5 3C11.6326 3 11.7598 3.05268 11.8536 3.14645C11.9473 3.24022 12 3.36739 12 3.5L12 9.00001C12 9.27615 11.7761 9.50001 11.5 9.50001C11.2239 9.50001 11 9.27615 11 9.00001V4.70711L4.35355 11.3536C4.15829 11.5488 3.84171 11.5488 3.64645 11.3536Z"
            fill="currentColor"
            fillRule="evenodd"
            clipRule="evenodd"
          ></path>
        </svg>
      </a>
    </Magnetic>
  )
}

export default function HomePage() {
  return (
    <ChromePreloader enabled={ENABLE_PRELOADER}>
      <Suspense
        fallback={(
          <div className='animate-pulse'></div>
        )}
      >
        <motion.main
          variants={VARIANTS_CONTAINER}
          className='mt-8 mb-24 overflow-x-clip sm:mt-30 sm:mb-40'
          initial="hidden"
          animate="visible"
        >
          <AnimatedTabsHover />
        </motion.main>
      </Suspense>
    </ChromePreloader>
  )
}

function AnimatedTabsHover() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const requestedTab = searchParams.get('tab')
  const activeTab = TABS.find((tab) => tab === requestedTab) ?? TABS[0]
  
  const handleTabClick = (tab:string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('tab', tab);
    router.push(`?${params.toString()}`, { scroll: false });
  };

  return (
    <div className='w-full'>
      <div className='flex justify-between mb-12'>
        <AnimatedBackground
          defaultValue={activeTab}
          className='rounded-lg bg-zinc-100 dark:bg-zinc-800 tracking-tighter'
          transition={{
            type: 'spring',
            bounce: 0.2,
            duration: 0.3,
          }}
          enableHover
        >
          {TABS.map((tab) => (
            <button
              key={tab}
              data-id={tab}
              aria-pressed={activeTab === tab}
              type='button'
              className={`px-3 py-1.5 text-sm tracking-tight sm:px-4 transition-colors duration-300 ${
                activeTab === tab 
                  ? 'text-zinc-950 dark:text-zinc-50 font-medium'
                  : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-50'
              }`}
              onClick={() => handleTabClick(tab)}
            >
              {tab}
            </button>
          ))}
        </AnimatedBackground>
      </div>
      
      {activeTab === TABS[0] && (
        <motion.section
          initial="hidden"
          animate="visible"
          key="about-section"
          transition={TRANSITION_SECTION}
          className='mx-auto max-w-md space-y-5 px-3 leading-6 text-pretty dark:text-foreground/80'
        >
          <div>
            I’m Victor, an engineer at <CursorText text="<cursor:ramp>Ramp</cursor>" />{' '}
            currently building{' '}
            <a href="https://glass.ramp.com/" className="underline underline-offset-4">
              Glass
            </a>.
          </div>
          <div>
            Before Ramp, I helped build{' '}
            <CursorText text="<cursor:openinterpreter>Open Interpreter</cursor>" />,
            a desktop app for editing documents and spreadsheets in plain English.
          </div>
        </motion.section>
      )}
      
      {/* {activeTab === 'Fun' && (
        <motion.section
          variants={VARIANTS_SECTION}
          initial="hidden"
          animate="visible"
          transition={TRANSITION_SECTION}
          key="work-section"
        >
          <BrutalistWorkGrid />
        </motion.section>
      )} */}

      {false && activeTab === 'Thoughts' && (
        <motion.section
          variants={VARIANTS_SECTION}
          initial="hidden"
          animate="visible"
          transition={TRANSITION_SECTION}
          key="writing-section"
        >
          <div className="group/list flex flex-col max-w-xl mx-auto">
            {(() => {
              const grouped: Record<string, Array<typeof ALL_WRITINGS[number] & { day: string; month: string; year: string }>> = {}
              for (const post of ALL_WRITINGS) {
                const [month, day, year] = post.date.split('/')
                if (!grouped[year]) grouped[year] = []
                grouped[year].push({ ...post, day, month, year })
              }
              return Object.entries(grouped)
                .sort(([a], [b]) => Number(b) - Number(a))
                .map(([year, posts]) => (
                  <div key={year}>
                    {posts.map((post, i) => (
                      <Link
                        key={post.slug}
                        href={post.slug}
                        className="grid grid-cols-[3.5rem_1fr_auto] items-start border-b border-zinc-200 dark:border-zinc-800 py-3 transition-opacity duration-300 group-hover/list:opacity-20 hover:!opacity-100"
                      >
                        <span className="text-sm text-zinc-400 dark:text-zinc-500">
                          {i === 0 ? year : ''}
                        </span>
                        <div className="min-w-0">
                          <span>{post.title}</span>
                          <p className="text-sm text-zinc-400 dark:text-zinc-500 truncate">{post.description}</p>
                        </div>
                        <span className="ml-4 self-start text-sm text-zinc-400 tabular-nums dark:text-zinc-500">
                          {post.month}/{post.day}
                        </span>
                      </Link>
                    ))}
                  </div>
                ))
            })()}
          </div>
        </motion.section>
      )}
      
      {activeTab === 'Experience' && (
        <motion.section
          variants={VARIANTS_SECTION}
          initial="hidden"
          animate="visible"
          transition={TRANSITION_SECTION}
          key="experience-section"
        >
          <div className="mx-auto max-w-xl">
            <div className='mb-6' aria-hidden="true">
              <InfiniteSlider reverse speed={36} speedOnHover={12} gap={24}>
                {EXPERIENCE_LOGOS.map((src) => (
                  <Image
                    key={src}
                    src={src}
                    alt=""
                    width={96}
                    height={96}
                    unoptimized
                    className="size-24 shrink-0 bg-white object-contain grayscale hover:grayscale-0"
                  />
                ))}
              </InfiniteSlider>
            </div>
            {WORK_EXPERIENCE.map(({ link, title, company, achievement_summary, start, end }) => (
              <a
                className="block border-b px-3 py-4 transition-colors hover:bg-foreground/5"
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                key={link}
              >
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <h2 className="font-medium tracking-tight">{title}</h2>
                  <span className="shrink-0 text-sm text-zinc-600 tabular-nums dark:text-zinc-400">
                    {start === end ? start : `${start} – ${end}`}
                  </span>
                </div>
                <p className="mt-1 text-foreground/80">{company}</p>
                {achievement_summary && (
                  <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                    {achievement_summary}
                  </p>
                )}
              </a>
            ))}
          </div>
        </motion.section>
      )}
      
      {activeTab === 'Contact' && (
        <motion.section
          variants={VARIANTS_SECTION}
          initial="hidden"
          animate="visible"
          transition={TRANSITION_SECTION}
          key="contact-section"
          className='w-full flex items-center justify-center'
        >
          <div className="flex flex-wrap items-center justify-center gap-3">
            {SOCIAL_LINKS.map((link) => (
              <MagneticSocialLink key={link.label} link={link.link}>
                {link.label}
              </MagneticSocialLink>
            ))}
          </div>
        </motion.section>
      )}
    </div>
  );
}

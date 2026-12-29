
'use client'

import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { motion, Variants } from 'framer-motion'
import { Users, MapPin, ShieldCheck, CalendarDays } from 'lucide-react'
import MarkdownRenderer from '@/components/ui/MarkdownTextFormat/MarkdownRenderer'
import Button from '@/components/ui/CustomComponent/Button/Button'

const About = () => {
  const t = useTranslations()

  const aboutImage = [
    { src: '/house.jpeg', alt: 'House', width: 500, height: 400 },
    { src: '/plot1.jpeg', alt: 'Layout', width: 500, height: 400 },
    { src: '/plot (2).jpeg', alt: 'Plot', width: 500, height: 400 },
    { src: '/agri2.jpeg', alt: 'Agriculture', width: 500, height: 400 },
    { src: '/commercial.jpeg', alt: 'Commericial', width: 500, height: 400 },
    { src: '/form.jpeg', alt: 'Form', width: 500, height: 400 },
    
  ]

  const highlightPillars = [
    {
      title: 'Bespoke Advisory',
      description: 'Concierge-style curation of properties that match culture, budget, and aspirations.',
      icon: Users,
    },
    {
      title: 'Community First',
      description: 'Neighborhood insights, local partners, and support even after move-in day.',
      icon: MapPin,
    },
    {
      title: 'Trusted Network',
      description: 'RERA-verified developers and transparent paperwork at every milestone.',
      icon: ShieldCheck,
    },
  ]

  const stats = [
    { label: 'Families Guided', value: '2.8K+' },
    { label: 'Advisors On-ground', value: '35+' },
    { label: 'Avg. Close Time', value: '21 days' },
  ]

  // Animation Variants
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  }

  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-br from-[#fdf5eb] via-white to-[#fef9f0] py-16">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-24 -left-16 h-64 w-64 rounded-full bg-[#f3d5b5]/60 blur-3xl" />
        <div className="absolute -bottom-32 right-0 h-72 w-72 rounded-full bg-[#d8c0ae]/40 blur-3xl" />
      </div>

      <motion.div
        className="mx-auto grid max-w-7xl items-start gap-12 px-6 lg:grid-cols-[0.95fr_1.05fr]"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        {/* Left side - Image Grid */}
        <motion.div className="relative grid grid-cols-2 grid-rows-2 gap-4" variants={itemVariants}>
          <div
            className="pointer-events-none absolute -inset-6 rounded-3xl 
               bg-gradient-to-br from-[#f7e8d9] via-transparent to-transparent 
               blur-2xl"
            aria-hidden
          />

          {aboutImage.map((value, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ scale: 1.04 }}
              transition={{ type: 'spring', stiffness: 180, damping: 20 }}
              className="relative overflow-hidden rounded-3xl 
                 border border-white/60 bg-white 
                 shadow-[0_20px_50px_rgba(42,32,21,0.08)]"
            >
              <Image
                src={value.src}
                alt={value.alt}
                width={value.width}
                height={value.height}
                className="h-full w-full object-cover"
              />

              <div
                className="pointer-events-none absolute inset-0 
                   bg-gradient-to-t from-black/15 via-transparent to-transparent"
                aria-hidden
              />
            </motion.div>
          ))}

          {/* Center Logo - First Junction */}
          {['top-[33%]', 'top-[67%]'].map((position, index) => (
            <motion.div
              key={index}
              className={`pointer-events-none absolute left-1/2 ${position} z-10
  flex h-16 w-16 -translate-x-1/2 -translate-y-1/2
  items-center justify-center rounded-full
  bg-[#fdf5eb]
  shadow-[0_18px_40px_rgba(46,28,12,0.3)]`}
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, delay: index * 0.15, ease: 'easeOut' }}
            >
              <Image
                src="/image.png?v=20261221"
                alt="Vaazhga Valamudan"
                width={250}
                height={250}
               className="h-16 w-16 rounded-full object-cover"
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Right side - Content with Markdown */}
        <motion.div
          variants={itemVariants}
          className="space-y-8 rounded-[36px] border border-white/70 bg-white/80 px-10 py-12 text-center shadow-[0_20px_80px_rgba(43,27,18,0.12)] backdrop-blur lg:text-left"
        >
          <motion.h1
            variants={itemVariants}
            className="inline-flex items-center justify-center rounded-full border border-[#b8864b]/40 bg-white/70 px-6 py-2 text-xl sm:text-2xl font-bold uppercase tracking-wide text-[#7a4a1d]"
          >
            {t('About.header')}
          </motion.h1>

          <motion.div variants={itemVariants} className="text-base leading-relaxed text-[#4b3727]">
            <MarkdownRenderer content={t('About.description')} className="space-y-4" />
          </motion.div>
        </motion.div>


        {/* Gallery Section */}
        {/* <motion.div
          variants={itemVariants}
          className="lg:col-span-2 mt-4 w-full"
        >
          <div className="mb-8 text-center">
            <span className="inline-flex rounded-full border border-[#b8864b]/40 bg-white/70 px-5 py-2 text-sm font-semibold uppercase tracking-wider text-[#7a4a1d]">
              Our Gallery
            </span>

            <h2 className="mt-4 text-3xl font-bold text-[#2b1b12] sm:text-4xl">
              Explore Our Property Gallery
            </h2>

            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#6b5542] sm:text-base">
              Discover a collection of properties, homes, plots and layouts
              available through Vaazhga Valamudan.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {aboutImage.map((value, index) => (
              <motion.div
                key={`gallery-${index}`}
                variants={itemVariants}
                whileHover={{ y: -7, scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className="group relative h-64 overflow-hidden rounded-2xl border border-[#e8d7c4] bg-white shadow-[0_12px_35px_rgba(42,32,21,0.10)]"
              >
                <Image
                  src={value.src}
                  alt={value.alt}
                  width={value.width}
                  height={value.height}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />

                <div className="absolute bottom-0 left-0 w-full p-5">
                  <h3 className="text-lg font-semibold text-white">
                    {value.alt}
                  </h3>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div> */}
      </motion.div>
    </section>
  )
}

export default About




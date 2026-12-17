
'use client'

import React, { useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger, ScrollToPlugin } from 'gsap/all'
import './style.css'
import Image from 'next/image'
import { BackgroundRippleEffect } from '../background-ripple-effect'
import { useGlobalContext } from '@/hooks/GlobalContext/GlobalContext'

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin)

const LoadingAnimation: React.FC = () => {
  const { setIsPageLoading } = useGlobalContext()

  useEffect(() => {
    const timeline = gsap.timeline()

    timeline.to('.milPreloaderAnimation', {
      opacity: 1,
    })

    // Show logo only
    timeline.fromTo(
      '.milAnimation2 .milH3',
      {
        opacity: 0,
        y: 20,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'sine.out',
      },
      
    )

    // Hide logo
    timeline.to(
      '.milAnimation2 .milH3',

      {
        opacity: 0,
        y: -30,
        duration: 0.6,
        ease: 'sine',
      },
      '+=0.5',
    )

    // Hide preloader
    timeline.to(
      '.milPreloader',
      0.8,
      {
        opacity: 0,
        ease: 'sine',
      },
      '+=.2',
    )

    // Show homepage content
    timeline.fromTo(
      '.milUp',
      0.8,
      {
        opacity: 0,
        y: 40,
        scale: 0.98,
        ease: 'sine',
      },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        onComplete: function () {
          const preloaderElement = document.querySelector('.milPreloader') as HTMLElement

          if (preloaderElement) {
            preloaderElement.classList.add('milHidden')
          }

          setIsPageLoading(false)
        },
      },
      '-=1',
    )

    return () => {
      timeline.kill()
    }
  }, [setIsPageLoading])

  return (
    <div className="milPreloader relative">
      {/* Background ripple/grid effect */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <BackgroundRippleEffect rows={7} cols={28} cellSize={44} />
      </div>

      {/* Logo only */}
      <div className="milPreloaderAnimation relative z-10">

        <div className="milPosAbs milAnimation2">
          <div className="milH3 milMaroon milThin minWebHeader">
            <Image
              src="/footer_logo_new_en.png"
              alt="Vaazhga Valamudan Logo"
              width={300}
              height={150}
              className="w-[300px] h-auto object-contain"
              priority
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default LoadingAnimation

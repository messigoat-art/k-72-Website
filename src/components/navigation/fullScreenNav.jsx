import { useGSAP } from '@gsap/react'
import React, { useRef } from 'react'
import gsap from 'gsap'
import 'remixicon/fonts/remixicon.css'
import { useNavigate } from 'react-router-dom'


const ProjectRow = ({ title, hoverText = 'POUR TOUT VOIR', onClick }) => {
  const lineTransition = useRef(null)
  const tween = useRef(null)

  useGSAP(() => {
    tween.current = gsap.to(lineTransition.current, {
      xPercent: -50,
      duration: 4,
      ease: 'none',
      repeat: -1,
      paused: true,
    })
  })
  const onMouseEnter = () => {
    gsap.set(lineTransition.current, {
      opacity: 1
    })
    tween.current.play()
  }

  const onMouseLeave = () => {
    gsap.set(lineTransition.current, {
      opacity: 0
    })
    tween.current.pause()
  }
  return (

    <div onClick={onClick} onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave} className='relative overflow-hidden cursor-pointer'>
      <h1 className='nav-title text-center leading-[0.8] font-[font3] text-[8vw] uppercase pt-[1.4vw] pb-[0.6vw]'>{title}</h1>
      <div ref={lineTransition} className='bg-yellow-300 text-black absolute top-0 left-0 h-full flex w-max opacity-0 transition-opacity duration-300'>
        <div className='flex items-center shrink-0'>
          <h2 className='hoe whitespace-nowrap shrink-0 text-center leading-[0.8] font-[font3] text-[8vw] uppercase'>{hoverText}</h2>
          <img className='h-[5.5vw] w-60 shrink-0 object-cover rounded-full mx-6' src="https://k72.ca/images/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290.jpg?w=640&h=290&s=ac50a70feaaa2601b3aacad544c6045b" alt="" />
          <h2 className='hoe whitespace-nowrap shrink-0 text-center leading-[0.8] font-[font3] text-[8vw] uppercase'>{hoverText}</h2>
          <img className='h-[5.5vw] w-60 shrink-0 object-cover rounded-full mx-6' src="https://k72.ca/images/blog/blogImg/50ff59cc0550df5b36543807a58db98c52e01a22274a317eafbfa5266941579b.png?w=640&h=290&s=4f8134f04fe18db7382b99cec63c95f5" alt="" />
        </div>
        <div className='flex items-center shrink-0'>
          <h2 className='hoe whitespace-nowrap shrink-0 text-center leading-[0.8] font-[font3] text-[8vw] uppercase'>{hoverText}</h2>
          <img className='h-[5.5vw] w-60 shrink-0 object-cover rounded-full mx-6' src="https://k72.ca/images/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290.jpg?w=640&h=290&s=ac50a70feaaa2601b3aacad544c6045b" alt="" />
          <h2 className='hoe whitespace-nowrap shrink-0 text-center leading-[0.8] font-[font3] text-[8vw] uppercase'>{hoverText}</h2>
          <img className='h-[5.5vw] w-60 shrink-0 object-cover rounded-full mx-6' src="https://k72.ca/images/blog/blogImg/50ff59cc0550df5b36543807a58db98c52e01a22274a317eafbfa5266941579b.png?w=640&h=290&s=4f8134f04fe18db7382b99cec63c95f5" alt="" />
        </div>
      </div>
      <div className='nav-line pointer-events-none absolute bottom-0 left-0 z-10 h-px w-full origin-left bg-white/40'></div>
    </div>
  )
}

const FullScreenNav = () => {
  const navigate = useNavigate()
  const navRef = useRef(null)

  useGSAP(() => {
    const titles = navRef.current.querySelectorAll('.nav-title')
    const lines = navRef.current.querySelectorAll('.nav-line')
    gsap.set(titles, {
      y: 60,
      autoAlpha: 0
    })
    gsap.set(lines,
      {
        scaleX: 0
      }
    )

    const showTitles = () => {
      const tl = gsap.timeline()
      tl.to(lines, {
        scaleX: 1,
        duration: 0.2,
        stagger: 0.12,
        ease: 'power2.out',
      }, 0)
      tl.to(titles, {
        y: 0,
        autoAlpha: 1,
        duration: 0.4,
        stagger: 0.12,
        ease: 'power3.out',
      }, 0)
    }

    window.addEventListener('stairs:complete', showTitles)
    return () => window.removeEventListener('stairs:complete', showTitles)
  }, { scope: navRef })

  return (
    <div ref={navRef} id='fullscreennav' className='h-screen w-full absolute top-0 left-0 bg-black text-white overflow-hidden'>
      {/* <div className='h-screen fixed'>
      <div className='h-screen w-full flex fixed z-20 top-0'>
      <div className='h-screen w-full flex '>
      <div className='stair h-full w-1/5 bg-black'></div>
      <div className='stair h-full w-1/5 bg-white'></div>
      <div className='stair h-full w-1/5 bg-black'></div> 
      <div className='stair h-full w-1/5 bg-black'></div>
      <div className='stair h-full w-1/5 bg-black'></div>
    </div>
    </div> 
        </div> */}
      <div className='relative'>
        <div className='p-3 flex justify-between flex-row'>
          <div className='flex items-center'><svg xmlns="http://www.w3.org/2000/svg" width="130" height="54" viewBox="0 0 103 44">
            <path fill='white' fill-rule="evenodd" d="M35.1441047,8.4486911 L58.6905011,8.4486911 L58.6905011,-1.3094819e-14 
       L35.1441047,-1.3094819e-14 L35.1441047,8.4486911 Z M20.0019577,0.000230366492 L8.83414254,25.3433089 
       L18.4876971,25.3433089 L29.5733875,0.000230366492 L20.0019577,0.000230366492 Z M72.5255345,0.000691099476 
       L72.5255345,8.44846073 L94.3991559,8.44846073 L94.3991559,16.8932356 L72.5275991,16.8932356 L72.5275991,19.5237906 
       L72.5255345,19.5237906 L72.5255345,43.9274346 L102.80937,43.9274346 
       L102.80937,35.4798953 L80.9357483,35.4798953 L80.9357483,25.3437696 L94.3996147,25.3428482 
       L94.3996147,16.8953089 L102.80937,16.8953089 L102.80937,0.000691099476 L72.5255345,0.000691099476 
       Z M-1.30398043e-14,43.9278953 L8.78642762,43.9278953 L8.78642762,0.0057591623 L-1.30398043e-14,0.0057591623 
       L-1.30398043e-14,43.9278953 Z M58.6849955,8.4486911 L43.1186904,43.9274346 L52.3166592,43.9274346 L67.9877996,8.4486911 
       L58.6849955,8.4486911 Z M18.4688864,25.3437696 L26.7045278,43.9278953 L36.2761871,43.9278953 L28.1676325,25.3375497 
       L18.4688864,25.3437696 Z"></path>
          </svg></div>
          <button
            type='button'
            onClick={() => navigate('/')}
            aria-label='Go to home page'
            className='cursor-pointer text-white'
          >
            <i className='ri-close-line text-9xl' aria-hidden='true'></i>
          </button>
        </div>

        <div className='pt-[3.5vw]'>
          <div className='relative'>
            <div className='nav-line pointer-events-none absolute left-0 top-0 z-10 h-px w-full origin-left bg-white/40'></div>
            <ProjectRow onClick={() => navigate('/projects')} title='Projets' hoverText='Pour tout voir' />
            <ProjectRow onClick={() => navigate('/agence')} title='Agence' hoverText='Pour tout savoir' />
            <ProjectRow title='Contact' hoverText='Envoyer un message' />
            <ProjectRow title='Blogue' hoverText='Lire nos articles' />
          </div>
        </div>
      </div>


    </div>
  )
}

export default FullScreenNav

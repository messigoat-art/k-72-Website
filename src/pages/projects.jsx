import React, { useRef, useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const projectRows = [
  {
    image1: 'https://k72-react-gsap-blush.vercel.app/Projetimages/Thumbnail.png',
    image2: 'https://k72-react-gsap-blush.vercel.app/Projetimages/2.jpg',
  },
  {
    image1: 'https://k72-react-gsap-blush.vercel.app/Projetimages/3.jpg',
    image2: 'https://k72-react-gsap-blush.vercel.app/Projetimages/4.jpg',
  },
  {
    image1: 'https://k72-react-gsap-blush.vercel.app/Projetimages/5.jpg',
    image2: 'https://k72-react-gsap-blush.vercel.app/Projetimages/6.jpg',
  },
  {
    image1: 'https://k72-react-gsap-blush.vercel.app/Projetimages/7.jpg',
    image2: 'https://k72-react-gsap-blush.vercel.app/Projetimages/17.jpg',
  },
  {
    image1: 'https://k72-react-gsap-blush.vercel.app/Projetimages/9.jpg',
    image2: 'https://k72-react-gsap-blush.vercel.app/Projetimages/10.jpg',
  },
  {
    image1: 'https://k72-react-gsap-blush.vercel.app/Projetimages/11.jpg',
    image2: 'https://k72-react-gsap-blush.vercel.app/Projetimages/12.jpg',
  },
  {
    image1: 'https://k72-react-gsap-blush.vercel.app/Projetimages/13.jpg',
    image2: 'https://k72-react-gsap-blush.vercel.app/Projetimages/14.jpg',
  },
  {
    image1: 'https://k72-react-gsap-blush.vercel.app/Projetimages/15.jpg',
    image2: 'https://k72-react-gsap-blush.vercel.app/Projetimages/16.jpg',
  },
]

const ProjectCardPair = ({ row }) => {
  return (
    <div className="cardcontainer relative w-full h-[50vw] sm:h-[38vw] md:h-[30vw] min-w-0 flex gap-3 mb-3 overflow-hidden">
      {/* Card 1 */}
      <div className="card-1 relative w-1/2 h-full overflow-hidden bg-black hover:rounded-[40px] duration-200 transition-all cursor-pointer group">
        {/* Ticker banner across top on hover */}
        <div className="nav-hero hidden group-hover:block transition-all duration-200 pointer-events-none">
          <div className="w-full h-[3.3vw] 'min-h-11' bg-white fixed z-30 top-0 left-0" />
          <div className="w-full h-[3.9vw] 'min-h-11' z-30 bg-white fixed top-8 sm:top-10 left-0 flex justify-around text-black text-xl sm:text-3xl font-bold items-center uppercase border-y-2 border-black">
            <div>Lorem, ipsum.</div>
            <div>Lorem, ipsum.</div>
            <div>Lorem, ipsum.</div>
          </div>
        </div>

        <img
          className="h-full w-full object-cover group-hover:scale-105 duration-200"
          src={row.image1}
          alt=""
          loading="lazy"
        />
        <div className="opacity-0 transition-opacity duration-200 group-hover:opacity-100 absolute inset-0 flex items-center justify-center bg-black/30 pointer-events-none">
          <h2 className="uppercase text-[clamp(0.9rem,3.2vw,3.5rem)] font-bold border-2 pt-2 pb-2 px-6 text-white border-white rounded-full leading-none select-none tracking-wider">
            voir le projet
          </h2>
        </div>
      </div>

      {/* Card 2 */}
      <div className="card-2 relative w-1/2 h-full overflow-hidden bg-black hover:rounded-[40px] duration-200 transition-all cursor-pointer group">
        {/* Ticker banner across top on hover */}
        <div className="nav-hero hidden group-hover:block transition-all duration-200 pointer-events-none">
          <div className="w-full h-[3.3vw] 'min-h-11' bg-white fixed z-30 top-0 left-0" />
          <div className="w-full h-[3.9vw] 'min-h-11' z-30 bg-white fixed top-8 sm:top-10 left-0 flex justify-around text-black text-xl sm:text-3xl font-bold items-center uppercase border-y-2 border-black">
            <div>Lorem, ipsum.</div>
            <div>Lorem, ipsum.</div>
            <div>Lorem, ipsum.</div>
          </div>
        </div>

        <img
          className="h-full w-full object-cover group-hover:scale-105 duration-200"
          src={row.image2}
          alt=""
          loading="lazy"
        />
        <div className="opacity-0 transition-opacity duration-200 group-hover:opacity-100 absolute inset-0 flex items-center justify-center bg-black/30 pointer-events-none">
          <h2 className="uppercase text-[clamp(0.9rem,3.2vw,3.5rem)] font-bold border-2 pt-2 pb-2 px-6 text-white border-white rounded-full leading-none select-none tracking-wider">
            voir le projet
          </h2>
        </div>
      </div>
    </div>
  )
}

const Projects = () => {
  const navigate = useNavigate()
  const pageRef = useRef(null)
  const navTimeoutRef = useRef(null)
  const [montrealTime, setMontrealTime] = useState('')
  const [activeNav, setActiveNav] = useState(null)

  const handleNavClick = (key, path) => {
    setActiveNav(key)
    if (navTimeoutRef.current) clearTimeout(navTimeoutRef.current)
    if (path) {
      navTimeoutRef.current = setTimeout(() => {
        navigate(path)
      }, 220)
    }
  }

  useEffect(() => {
    return () => {
      if (navTimeoutRef.current) clearTimeout(navTimeoutRef.current)
    }
  }, [])

  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      setMontrealTime(
        now.toLocaleTimeString('en-US', {
          timeZone: 'America/Montreal',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        })
      )
    }
    updateTime()
    const interval = setInterval(updateTime, 1000)
    return () => clearInterval(interval)
  }, [])

  useGSAP(
    () => {
      // 1. Top Navbar collapse on scroll into projects
      gsap.to(['.agence-btn', '.project-btn'], {
        height: 0,
        stagger: { amount: -0.2 },
        scrollTrigger: {
          trigger: '.lol',
          start: 'top 50%',
          end: 'top 35%',
          scrub: 2,
        },
      })

      gsap.to('.hola', {
        display: 'none',
        scrollTrigger: {
          trigger: '.lol',
          start: 'top 50%',
          end: 'top 35%',
          scrub: 2,
        },
      })

      gsap.to('.menu-btn', {
        height: '50px',
        stagger: { amount: -0.2 },
        scrollTrigger: {
          trigger: '.lol',
          start: 'top 50%',
          end: 'top 35%',
          scrub: 2,
        },
      })

      // 2. Project cards accordion fold on scroll (matches k72-react-gsap-blush.vercel.app)
      gsap.to('.cardcontainer', {
        height: '100px',
        stagger: {
          amount: 5,
        },
        scrollTrigger: {
          trigger: '.lol',
          start: 'top 40%',
          end: 'top -150%',
          scrub: 2,
        },
      })
    },
    { scope: pageRef }
  )

  return (
    <div ref={pageRef} className="main-scroll min-h-screen w-full bg-white text-black selection:bg-[#D3FD50] selection:text-black">
      {/* Fixed Header / Navbar */}
      <div className="nav fixed top-0 left-0 w-full z-20 pointer-events-none">
        <div className="flex justify-between items-start w-full">
          {/* K72 Logo */}
          <div
            className="p-4 cursor-pointer pointer-events-auto"
            onClick={() => navigate('/')}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="103"
              height="44"
              viewBox="0 0 103 44"
            >
              <path
                fill="black"
                fillRule="evenodd"
                d="M35.1441047,8.4486911 L58.6905011,8.4486911 L58.6905011,-1.3094819e-14 L35.1441047,-1.3094819e-14 L35.1441047,8.4486911 Z M20.0019577,0.000230366492 L8.83414254,25.3433089 L18.4876971,25.3433089 L29.5733875,0.000230366492 L20.0019577,0.000230366492 Z M72.5255345,0.000691099476 L72.5255345,8.44846073 L94.3991559,8.44846073 L94.3991559,16.8932356 L72.5275991,16.8932356 L72.5275991,19.5237906 L72.5255345,19.5237906 L72.5255345,43.9274346 L102.80937,43.9274346 L102.80937,35.4798953 L80.9357483,35.4798953 L80.9357483,25.3437696 L94.3996147,25.3428482 L94.3996147,16.8953089 L102.80937,16.8953089 L102.80937,0.000691099476 L72.5255345,0.000691099476 Z M-1.30398043e-14,43.9278953 L8.78642762,43.9278953 L8.78642762,0.0057591623 L-1.30398043e-14,0.0057591623 L-1.30398043e-14,43.9278953 Z M58.6849955,8.4486911 L43.1186904,43.9274346 L52.3166592,43.9274346 L67.9877996,8.4486911 Z M18.4688864,25.3437696 L26.7045278,43.9278953 L36.2761871,43.9278953 L28.1676325,25.3375497 L18.4688864,25.3437696 Z"
              />
            </svg>
          </div>

          {/* Navigation Tabs (Top-Right) */}
          <div className="flex pointer-events-auto select-none">
            {/* Projets Button */}
            <div
              onClick={() => handleNavClick('projects', null)}
              className="project-btn group relative h-[3.5vw] min-h-9 w-[19.4vw] min-w-32.5 cursor-pointer overflow-hidden bg-black text-white font-bold uppercase flex items-end text-[1.2vw]"
            >
              <div
                className={`absolute inset-x-0 top-0 bg-[#D3FD50] transition-all duration-200 ease-in-out group-hover:h-full group-active:h-full ${activeNav === 'projects' ? 'h-full' : 'h-0'
                  }`}
              />
              <h2
                className={`relative z-10 pl-3 pb-1 transition-colors duration-200 group-hover:text-black group-active:text-black ${activeNav === 'projects' ? 'text-black' : 'text-white'
                  }`}
              >
                projets(17)
              </h2>
            </div>

            {/* Agence Button */}
            <div
              onClick={() => handleNavClick('agence', '/agence')}
              className="hola agence-btn group relative h-[6vw] min-h-12 w-[30vw] min-w-[180px] cursor-pointer overflow-hidden bg-black text-white font-bold uppercase flex items-end text-[1.3vw]"
            >
              <div
                className={`absolute inset-x-0 top-0 bg-[#D3FD50] transition-all duration-200 ease-in-out group-hover:h-full group-active:h-full ${activeNav === 'agence' ? 'h-full' : 'h-0'
                  }`}
              />
              <h2
                className={`relative z-10 pl-3 pb-1 transition-colors duration-200 group-hover:text-black group-active:text-black ${activeNav === 'agence' ? 'text-black' : 'text-white'
                  }`}
              >
                Agence
              </h2>
            </div>

            {/* Menu Button */}
            <div
              onClick={() => handleNavClick('menu', '/menu')}
              className="menu-btn group relative h-[8.5vw] min-h-[60px] w-[14.9vw] min-w-[100px] cursor-pointer overflow-hidden bg-black text-white font-bold uppercase flex items-end text-[1.3vw]"
            >
              <div
                className={`absolute inset-x-0 top-0 bg-[#D3FD50] transition-all duration-200 ease-in-out group-hover:h-full group-active:h-full ${activeNav === 'menu' ? 'h-full' : 'h-0'
                  }`}
              />
              <div
                className={`absolute top-4 right-5 w-8 h-[2px] transition-colors duration-200 group-hover:bg-black group-active:bg-black ${activeNav === 'menu' ? 'bg-black' : 'bg-white'
                  }`}
              />
              <div
                className={`absolute top-6 right-5 w-5 h-[2px] transition-colors duration-200 group-hover:bg-black group-active:bg-black ${activeNav === 'menu' ? 'bg-black' : 'bg-white'
                  }`}
              />
              <h2
                className={`relative z-10 pl-3 pb-1 transition-colors duration-200 group-hover:text-black group-active:text-black ${activeNav === 'menu' ? 'text-black' : 'text-white'
                  }`}
              >
                Menu
              </h2>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="pt-[14vw] px-2 sm:px-4">
        {/* LORUM IPSUM Ticker Bar */}
        {/* <div className="flex justify-between border-y-2 border-black py-4 px-2 text-[clamp(1.2rem,2.5vw,2rem)] font-bold tracking-tight uppercase mb-6">
          <div>LOREM, IPSUM.</div>
          <div>LOREM, IPSUM.</div>
          <div>LOREM, IPSUM.</div>
        </div> */}

        {/* Big Heading with Superscript 17 */}
        <h1 className="text-[13vw] font-bold uppercase relative leading-[10vw] mb-12 tracking-tighter select-none">
          projets <span className="text-[clamp(1.5rem,4vw,3.5rem)] -top-4 absolute font-bold">17</span>
        </h1>

        {/* Projects Fold Section */}
        <section className="lol w-full">
          {projectRows.map((row, index) => (
            <ProjectCardPair key={index} row={row} />
          ))}
        </section>
      </div>

      {/* Bottom Footer Section */}
      <div className="bottom-part 'min-h-[220px]' py-12 px-6 flex flex-col md:flex-row items-center justify-between gap-6 w-full bg-black text-white mt-20">
        <div className="flex items-center gap-3 text-[clamp(1rem,1.4vw,1.4rem)] font-bold uppercase">
          <span className="inline-block w-3 h-3 rounded-full bg-[#D3FD50] animate-pulse" />
          <span>MONTREAL_</span>
          <span className="font-mono text-[#D3FD50] tracking-wider">{montrealTime || '12:00:00 AM'}</span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 text-[clamp(0.7rem,0.9vw,0.9rem)] uppercase font-semibold text-gray-300">
          <span className="hover:text-[#D3FD50] cursor-pointer transition-colors">Politique de confidentialité</span>
          <span className="hover:text-[#D3FD50] cursor-pointer transition-colors">Avis de confidentialité</span>
          <span className="hover:text-[#D3FD50] cursor-pointer transition-colors">Rapport éthique</span>
          <span className="hover:text-[#D3FD50] cursor-pointer transition-colors">Options de consentement</span>
        </div>

        <div className="flex items-center gap-3">
          {['fb', 'ig', 'li'].map((social) => (
            <div
              key={social}
              className="w-11 h-8 rounded-full border border-white flex items-center justify-center uppercase text-xs font-bold hover:border-[#D3FD50] hover:text-[#D3FD50] transition-colors cursor-pointer select-none"
            >
              {social}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Projects
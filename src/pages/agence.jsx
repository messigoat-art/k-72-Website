import React, { useRef, useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const Agence = () => {
  const navigate = useNavigate()
  const pageRef = useRef(null)
  const navTimeoutRef = useRef(null)
  const imgDivRef = useRef(null)
  const imgRef = useRef(null)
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

  const imgArray = [
    'https://k72.ca/images/teamMembers/joel_480X640_3.jpg?w=480&h=640&fit=crop&s=1cadbf143b3aa916b1b414464acbb4d6',
    'https://k72.ca/images/teamMembers/MEGGIE_480X640_2.jpg?w=480&h=640&fit=crop&s=3604b19f8fc7b40f517954147698d847',
    'https://k72.ca/images/teamMembers/CAMILLE_480X640_2.jpg?w=480&h=640&fit=crop&s=74317575b2d72fd11c5296615c383e4a',
    'https://k72.ca/images/teamMembers/MEL_480X640.jpg?w=480&h=640&fit=crop&s=07c9bfee89816720b873e6748a276af6',
    'https://k72.ca/images/teamMembers/Michele_480X640.jpg?w=480&h=640&fit=crop&s=ce85dc6d140947736baa739d0e59dab2',
    'https://k72.ca/images/teamMembers/ChantalG_480x640.jpg?w=480&h=640&fit=crop&s=13093769c4a19cecd291ddcccd898991',
    'https://k72.ca/images/teamMembers/Olivier_480x640.jpg?w=480&h=640&fit=crop&s=c13569c0753117d04f1a93cf7b446d64',
    'https://k72.ca/images/teamMembers/Carl_480x640.jpg?w=480&h=640&fit=crop&s=f0a84706bc91a6f505e8ad35f520f0b7',
    'https://k72.ca/images/teamMembers/ChantalG_480x640.jpg?w=480&h=640&fit=crop&s=13093769c4a19cecd291ddcccd898991',
    'https://k72.ca/images/teamMembers/Michele_480X640.jpg?w=480&h=640&fit=crop&s=ce85dc6d140947736baa739d0e59dab2',
  ]

  useGSAP(
    () => {
      gsap.to(imgDivRef.current, {
        scrollTrigger: {
          trigger: imgDivRef.current,
          start: 'top 22.2%',
          end: 'top -150%',
          scrub: 0.1,
          markers: false,
          pin: true,
          onUpdate: (elem) => {
            let imgIndex
            if (elem.progress < 1) {
              imgIndex = Math.floor(elem.progress * imgArray.length)
            } else {
              imgIndex = imgArray.length - 1
            }
            if (imgRef.current) {
              imgRef.current.src = imgArray[imgIndex]
            }
          },
        },
      })
    },
    { scope: pageRef }
  )

  return (
    <div ref={pageRef} className="min-h-screen w-full bg-white text-black selection:bg-[#D3FD50] selection:text-black">
      <div className="nav fixed top-0 left-0 w-full z-30 pointer-events-none">
        <div className="flex justify-between items-start w-full">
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
              onClick={() => handleNavClick('projects', '/projects')}
              className="project-btn group relative h-[3.5vw] min-h-9 w-[19.4vw] min-w-32.5 cursor-pointer overflow-hidden bg-black text-white font-bold uppercase flex items-end text-[1.2vw]"
            >
              <div
                className={`absolute inset-x-0 top-0 bg-[#D3FD50] transition-all duration-200 ease-in-out group-hover:h-full group-active:h-full ${
                  activeNav === 'projects' ? 'h-full' : 'h-0'
                }`}
              />
              <h2
                className={`relative z-10 pl-3 pb-1 transition-colors duration-200 group-hover:text-black group-active:text-black ${
                  activeNav === 'projects' ? 'text-black' : 'text-white'
                }`}
              >
                projets(17)
              </h2>
            </div>
            <div
              onClick={() => handleNavClick('agence', null)}
              className="hola agence-btn group relative h-[6vw] min-h-12 w-[30vw] min-w-12 cursor-pointer overflow-hidden bg-black text-white font-bold uppercase flex items-end text-[1.3vw]"
            >
              <div
                className={`absolute inset-x-0 top-0 bg-[#D3FD50] transition-all duration-200 ease-in-out group-hover:h-full group-active:h-full ${
                  activeNav === 'agence' ? 'h-full' : 'h-0'
                }`}
              />
              <h2
                className={`relative z-10 pl-3 pb-1 transition-colors duration-200 group-hover:text-black group-active:text-black ${
                  activeNav === 'agence' ? 'text-black' : 'text-white'
                }`}
              >
                Agence
              </h2>
            </div>
            <div
              onClick={() => handleNavClick('menu', '/menu')}
              className="menu-btn group relative h-[8.5vw] min-h-15 w-[14.9vw] min-w-15 cursor-pointer overflow-hidden bg-black text-white font-bold uppercase flex items-end text-[1.3vw]"
            >
              <div
                className={`absolute inset-x-0 top-0 bg-[#D3FD50] transition-all duration-200 ease-in-out group-hover:h-full group-active:h-full ${
                  activeNav === 'menu' ? 'h-full' : 'h-0'
                }`}
              />
              <div
                className={`absolute top-4 right-5 w-8 h-0.5 transition-colors duration-200 group-hover:bg-black group-active:bg-black ${
                  activeNav === 'menu' ? 'bg-black' : 'bg-white'
                }`}
              />
              <div
                className={`absolute top-6 right-5 w-5 h-0.5 transition-colors duration-200 group-hover:bg-black group-active:bg-black ${
                  activeNav === 'menu' ? 'bg-black' : 'bg-white'
                }`}
              />
              <h2
                className={`relative z-10 pl-3 pb-1 transition-colors duration-200 group-hover:text-black group-active:text-black ${
                  activeNav === 'menu' ? 'text-black' : 'text-white'
                }`}
              >
                Menu
              </h2>
            </div>
          </div>
        </div>
      </div>
      <div className="section1 pt-[10vw]">
        <div
          ref={imgDivRef}
          className="h-[20vw] w-[15vw] rounded-4xl absolute top-55 left-[30vw] overflow-hidden z-10 shadow-lg"
        >
          <img
            ref={imgRef}
            className="h-full object-cover w-full"
            src="https://k72.ca/images/teamMembers/Carl_480x640.jpg?w=480&h=640&fit=crop&s=f0a84706bc91a6f505e8ad35f520f0b7"
            alt="Team Member"
          />
        </div>

        <div className="relative">
          <div className="mt-[45vh] sm:mt-[55vh]">
            <h1 className="text-[19vw] text-center uppercase leading-[16vw] font-bold tracking-tighter select-none">
              Soixan7e <br /> Douze
            </h1>
          </div>

          <div className="pl-[20%] md:pl-[40%] mt-20 px-6">
            <p className="text-xl sm:text-2xl md:text-3xl max-w-2xl leading-relaxed">
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
              Notre curiosité nourrit notre créativité. On reste humbles et on dit non aux gros egos,
              même le vôtre. Une marque est vivante. Elle a des valeurs, une personnalité, une histoire.
              Si on oublie ça, on peut faire de bons chiffres à court terme, mais on la tue à long terme.
              C’est pour ça qu’on s’engage à donner de la perspective, pour bâtir des marques influentes.
            </p>
          </div>
        </div>
      </div>
      <div className="bottom-part 'min-h-55' py-12 px-6 flex flex-col md:flex-row items-center justify-between gap-6 w-full bg-black text-white mt-40">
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

export default Agence

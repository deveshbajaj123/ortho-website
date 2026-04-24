import { useState, useRef } from 'react'
import kneeVideo from '../assets/pravesh-knee-video.mp4'

export default function DoctorVideo() {
  const [playing, setPlaying] = useState(false)
  const videoRef = useRef(null)

  const handlePlay = () => {
    if (videoRef.current) {
      if (playing) {
        videoRef.current.pause()
        setPlaying(false)
      } else {
        videoRef.current.play()
        setPlaying(true)
      }
    }
  }

  const handlePause = () => {
    setPlaying(false)
  }

  return (
    <section id="video" style={{ scrollMarginTop: '80px' }} className="py-20 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-20 w-64 h-64 bg-blue-300 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-20 w-80 h-80 bg-sky-300 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 lg:px-10 relative z-10">
        <div className="text-center mb-14">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-blue-300 bg-blue-800/50 px-4 py-2 rounded-full mb-4">
            Knee Insights
          </span>
          <h2 className="text-3xl lg:text-4xl font-extrabold text-white">
            Understanding Knee Injuries
          </h2>
          <p className="mt-4 text-blue-200 text-lg max-w-xl mx-auto">
            Listen to Dr. Pravesh Mudgil as he explains common knee injuries, their causes, and advanced orthopaedic treatments.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-3xl p-3 shadow-2xl relative">
            <div className="relative bg-black rounded-2xl overflow-hidden aspect-video group cursor-pointer" onClick={handlePlay}>
              <video
                ref={videoRef}
                src={kneeVideo}
                className="w-full h-full object-cover"
                onPause={handlePause}
                onEnded={handlePause}
                controls={playing}
                playsInline
              />
              {!playing && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/40 group-hover:bg-black/50 transition-colors">
                  <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-xl play-btn group-hover:scale-110 transition-transform">
                    <svg className="w-8 h-8 text-blue-700 ml-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
              )}
            </div>
            
            {/* Dr tag overlay under video */}
            <div className="mt-6 px-4 pb-4">
              <h3 className="text-xl font-bold text-gray-900">Expert Discussion on Knee Health</h3>
              <p className="text-gray-500 mt-1">Dr. Pravesh Mudgil, Consultant Orthopaedic Surgeon</p>
            </div>
          </div>
        </div>

        {/* Trust indicators */}
        <div className="mt-14 flex flex-wrap justify-center gap-8 text-center">
          {[
            { value: 'Expertise', label: 'In Joint Replacement' },
            { value: 'Advanced', label: 'Arthroscopy Options' },
            { value: 'Same Day', label: 'Consultations' },
            { value: '100%', label: 'Ethical & Transparent' },
          ].map((item, i) => (
            <div key={i} className="text-center">
              <div className="text-2xl font-extrabold text-white">{item.value}</div>
              <div className="text-blue-300 text-sm mt-1">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

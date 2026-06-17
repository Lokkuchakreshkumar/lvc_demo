
import lvcLogo from './assets/images/lvc_logo.png'
import { FloatingNav } from './components/FloatingNav'
import { TextGenerateEffect } from '@/components/ui/text-generate-effect'
import { FeaturesList } from './components/FeaturesList'
import { Footer } from './components/Footer'
import { 
  Landmark, 
  GraduationCap, 
  Network, 
  Cpu, 
  Compass, 
  Store, 
  FlaskConical, 
  Factory, 
  Globe, 
  Zap, 
  TrendingUp, 
  Newspaper 
} from 'lucide-react'

const row1Items = [
  { name: 'Banking', icon: Landmark },
  { name: 'Education', icon: GraduationCap },
  { name: 'Communications, and Information Services', icon: Network },
  { name: 'High Tech', icon: Cpu },
  { name: 'Travel and Logistics', icon: Compass },
  { name: 'Retail', icon: Store }
]

const row2Items = [
  { name: 'Life Sciences', icon: FlaskConical },
  { name: 'Manufacturing', icon: Factory },
  { name: 'Public Services', icon: Globe },
  { name: 'Energy, Resources, and Utilities', icon: Zap },
  { name: 'Markets', icon: TrendingUp },
  { name: 'Media', icon: Newspaper }
]

function App() {

  return (
    <div className="min-h-screen text-[#f3f4f6] font-sans flex flex-col relative overflow-hidden bg-[#00030D]">
      
      {/* Decorative ambient gradient for rest of the page */}
      <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-[radial-gradient(circle,rgba(209,180,140,0.03)_0%,transparent_70%)] pointer-events-none"></div>

      {/* Navigation Header - Custom Glass Effect */}
      <header className="fixed top-0 left-0 w-full z-50 pt-6 px-6 md:px-12 pointer-events-none flex items-start justify-between">
        {/* Logo + Brand */}
        <div className="pointer-events-auto hidden sm:flex items-center space-x-4 bg-[#00030D]/60 backdrop-blur-xl px-6 py-3.5 rounded-full border border-white/10 shadow-lg">
          <img
            src={lvcLogo}
            alt="LVC Solutions Logo"
            className="h-12 w-auto object-contain cursor-pointer"
          />
          <span className="font-display font-extrabold text-lg sm:text-xl text-gold">
            LVC SOLUTIONS
          </span>
        </div>

        {/* Floating Center Nav */}
        <div className="pointer-events-auto">
           <FloatingNav />
        </div>
      </header>

      {/* Hero Wrapper - exactly full viewport height, image fits within */}
      <section className="relative w-full h-screen bg-[#00030D] flex flex-col justify-start items-center overflow-hidden pb-6 px-4">
        {/* Spacer to keep text below the floating nav */}
        <div className="h-28 md:h-36 lg:h-40 shrink-0 w-full"></div>

        {/* Content Container - centered vertically in the remaining space */}
        <div className="w-full flex-grow flex flex-col justify-center items-center z-10 max-h-[calc(100vh-11rem)] md:max-h-[calc(100vh-12rem)]">
          {/* Headline above the computer image */}
          <div className="text-center max-w-4xl mb-6 md:mb-8 shrink-0">
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-normal text-white">
              Empowering people through <span className="font-cursive font-normal text-gold text-3xl md:text-4xl lg:text-5xl lowercase">software</span>.
            </h1>
            <p className="mt-4 text-gray-400 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
              We build reliable, scalable and innovative software solutions that help businesses grow and people achieve more.
            </p>
          </div>
          
          {/* Computer image - centered and scaled */}
          <div className="w-full flex-grow max-h-[60vh] md:max-h-[55vh] lg:max-h-[60vh] flex justify-center items-center">
            {/* Mobile Image */}
            <img 
              src="/assets/images/mobile.png" 
              alt="LVC Workspace Mobile View" 
              className="w-full h-full object-contain block md:hidden scale-110 sm:scale-100"
            />
            {/* Desktop Image */}
            <img 
              src="/assets/images/image.png" 
              alt="LVC Workspace Full Screen" 
              className="w-full h-full object-contain hidden md:block scale-110 lg:scale-120"
            />
          </div>
        </div>
      </section>

      {/* Main Container for Remaining Sections (using solid background #00030D) */}
      <main className="flex-grow w-full z-10 relative bg-[#00030D] py-12 md:py-20">
        
        {/* Industries We Serve Marquee Section */}
        <section id="industries" className="py-12 border-b border-white/5 overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 text-center mb-12">
            <h2 className="font-display font-bold text-3xl text-white">
              Industries We Empower
            </h2>
            <p className="text-gray-400 mt-2">Delivering reliable, scalable, and innovative software solutions across global sectors.</p>
          </div>

          <div className="marquee-container flex flex-col gap-6 w-full marquee-mask relative py-4">
            {/* Row 1 - Scrolling Left */}
            <div className="flex overflow-hidden w-full py-2">
              <div className="animate-marquee-left flex gap-6">
                {row1Items.map((item, idx) => (
                  <div 
                    key={`r1-${idx}`} 
                    className="glass-panel glass-panel-hover flex items-center gap-4 px-6 py-4 rounded-xl min-w-[280px]"
                  >
                    <item.icon className="w-6 h-6 text-gold shrink-0" />
                    <span className="font-display font-medium text-[#f3f4f6] text-base">
                      {item.name}
                    </span>
                  </div>
                ))}
                {row1Items.map((item, idx) => (
                  <div 
                    key={`r1-dup-${idx}`} 
                    className="glass-panel glass-panel-hover flex items-center gap-4 px-6 py-4 rounded-xl min-w-[280px]"
                  >
                    <item.icon className="w-6 h-6 text-gold shrink-0" />
                    <span className="font-display font-medium text-[#f3f4f6] text-base">
                      {item.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Row 2 - Scrolling Right */}
            <div className="flex overflow-hidden w-full py-2">
              <div className="animate-marquee-right flex gap-6">
                {row2Items.map((item, idx) => (
                  <div 
                    key={`r2-${idx}`} 
                    className="glass-panel glass-panel-hover flex items-center gap-4 px-6 py-4 rounded-xl min-w-[280px]"
                  >
                    <item.icon className="w-6 h-6 text-gold shrink-0" />
                    <span className="font-display font-medium text-[#f3f4f6] text-base">
                      {item.name}
                    </span>
                  </div>
                ))}
                {row2Items.map((item, idx) => (
                  <div 
                    key={`r2-dup-${idx}`} 
                    className="glass-panel glass-panel-hover flex items-center gap-4 px-6 py-4 rounded-xl min-w-[280px]"
                  >
                    <item.icon className="w-6 h-6 text-gold shrink-0" />
                    <span className="font-display font-medium text-[#f3f4f6] text-base">
                      {item.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Compliance / Government Verification Section */}
        <section id="compliance" className="py-16 border-b border-white/5 bg-[#00030D]">
          <div className="max-w-4xl mx-auto px-6 text-center">
            
            {/* Main Header */}
            <TextGenerateEffect
              words="TRUSTED. VERIFIED. CONTRACT-READY."
              className="font-geist font-bold text-lg sm:text-2xl md:text-3xl lg:text-4xl text-white whitespace-nowrap overflow-hidden text-ellipsis"
            />
            
            {/* Sub-header */}
            <p className="font-geist font-medium text-sm md:text-base text-gold mt-3">
              Built for Enterprise. Verified for Government.
            </p>
            
            {/* Description Paragraph */}
            <p className="font-geist text-gray-400 text-xs md:text-sm mt-4 max-w-2xl mx-auto leading-relaxed">
              LVC Solutions is an active SAM.gov registered company with a verified CAGE Code, enabling us to deliver secure, compliant, and scalable AI and software solutions for both commercial and U.S. government clients.
            </p>

            {/* Badges Grid / List */}
            <div className="flex flex-wrap md:flex-nowrap justify-center gap-3 mt-8 max-w-5xl mx-auto">
              <div className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/[0.02] border border-white/[0.08] hover:border-gold/30 hover:bg-white/[0.04] text-xs font-geist font-medium text-[#f3f4f6] transition-all duration-300 whitespace-nowrap">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse"></span>
                U.S. Federal Vendor (SAM.gov Registered)
              </div>
              <div className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/[0.02] border border-white/[0.08] hover:border-gold/30 hover:bg-white/[0.04] text-xs font-geist font-medium text-[#f3f4f6] transition-all duration-300 whitespace-nowrap">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                CAGE Code Verified Entity
              </div>
              <div className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/[0.02] border border-white/[0.08] hover:border-gold/30 hover:bg-white/[0.04] text-xs font-geist font-medium text-[#f3f4f6] transition-all duration-300 whitespace-nowrap">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse"></span>
                Enterprise-Grade AI & Software Solutions
              </div>
              <div className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/[0.02] border border-white/[0.08] hover:border-gold/30 hover:bg-white/[0.04] text-xs font-geist font-medium text-[#f3f4f6] transition-all duration-300 whitespace-nowrap">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse"></span>
                Fast & Scalable Project Delivery
              </div>
            </div>

            {/* CTA Button */}
            <div className="mt-10">
              <a 
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 hover:border-gold/50 text-[#f3f4f6] font-geist font-medium text-xs md:text-sm transition-all duration-300 shadow-lg"
              >
                <span>Work With a Verified Vendor</span>
                <span className="text-gold">→</span>
              </a>
            </div>

          </div>
        </section>

        {/* Capabilities Features List (Interactive Rows) */}
        <FeaturesList />


      </main>

      <Footer />
    </div>
  )
}

export default App

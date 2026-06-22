import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Leaf, Shield, Database, Sprout, TrendingUp, Users, Truck } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card'
import { HeroVisual } from '@/components/visuals/HeroVisual'
import { ParticleField } from '@/components/visuals/ParticleField'
import { AnimatedCounter } from '@/components/ui/AnimatedCounter'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/Tabs'
import { ScrollReveal, StaggerItem } from '@/components/visuals/ScrollReveal'

export const Home: React.FC = () => {
  const stats = [
    { value: 150000, suffix: '+', label: 'Farmers Empowered', icon: Users },
    { value: 450000, suffix: ' Tons', label: 'Produce Managed', icon: Truck },
    { value: 92, suffix: '%', label: 'Prediction Accuracy', icon: TrendingUp },
    { value: 12, suffix: 'M+', label: 'Acres Monitored', icon: Sprout }
  ]

  const verticals = [
    {
      title: 'Farm Intelligence & Analytics',
      desc: 'Predictive modeling, satellite imaging, and AI-driven disease detection to maximize yield reliability.',
      icon: Database,
      bg: 'bg-cyan-blue/5',
      border: 'border-cyan-blue/20'
    },
    {
      title: 'Agri Supply Chain & Marketplace',
      desc: 'Seamless linkage connecting bulk buyers directly with grower collectives, optimizing logistics and pricing.',
      icon: Truck,
      bg: 'bg-leaf-green/5',
      border: 'border-leaf-green/20'
    },
    {
      title: ' Farmer Advisory Services',
      desc: 'Hyper-local weather intelligence, soil health tracking, and custom agronomical crop schedules.',
      icon: Sprout,
      bg: 'bg-deep-forest-green/5',
      border: 'border-deep-forest-green/10'
    }
  ]

  const partners = [
    {
      name: 'Google',
      desc: 'Our collaboration with Google focuses on the development of AI/ML, Generative AI to advance agricultural innovations.',
      logo: (
        <div className="flex items-center text-3xl font-medium tracking-tight font-sans select-none">
          <span className="text-[#4285F4]">G</span>
          <span className="text-[#EA4335]">o</span>
          <span className="text-[#FBBC05]">o</span>
          <span className="text-[#4285F4]">g</span>
          <span className="text-[#34A853]">l</span>
          <span className="text-[#EA4335]">e</span>
        </div>
      )
    },
    {
      name: 'IN-SPACe',
      desc: 'IN SPACE supports us in integrating space technologies with agriculture, improving precision and sustainability.',
      logo: (
        <div className="flex flex-col items-center select-none text-center">
          <div className="flex items-center gap-1.5 justify-center">
            <span className="text-xs font-semibold text-[#134300] uppercase tracking-wider">DOS</span>
            <span className="text-xl font-bold tracking-widest text-[#0B4C8C]">IN-SPACe</span>
            <span className="text-xs font-bold text-orange-500">★</span>
          </div>
          <span className="text-[9px] uppercase tracking-widest text-muted-gray leading-none mt-1">Indian National Space Promotion</span>
          <span className="text-[8px] uppercase tracking-widest text-muted-gray/80 leading-none">and Authorization Center</span>
        </div>
      )
    },
    {
      name: 'GBPUA&T, Pantnagar',
      desc: 'Advancing agricultural innovation through the collaboration of industry, scientists, and young talent, leveraging deep agricultural knowledge and technology.',
      logo: (
        <div className="flex flex-col items-center gap-1">
          <svg className="w-12 h-12 text-[#134300]" viewBox="0 0 100 100" fill="none" stroke="currentColor">
            <circle cx="50" cy="50" r="45" strokeWidth="2" fill="#79c25c" fillOpacity="0.05" />
            <circle cx="50" cy="50" r="37" strokeWidth="1" strokeDasharray="3 3" />
            <path d="M50,75 L50,45" strokeWidth="3" strokeLinecap="round" />
            <path d="M50,55 C40,50 40,40 50,45 C60,40 60,50 50,55" strokeWidth="2" fill="none" />
            <path d="M50,45 C35,35 45,25 50,35 C55,25 65,35 50,45" strokeWidth="2" fill="#79c25c" />
          </svg>
          <span className="text-[10px] font-bold text-deep-forest-green tracking-tight uppercase">GBPUA&T</span>
        </div>
      )
    },
    {
      name: 'MIT, Meerut',
      desc: 'Laying foundation for agritech innovations with young engineers and experienced faculties building a future ready Viksit Bharat.',
      logo: (
        <div className="flex flex-col items-center gap-1">
          <div className="flex items-center gap-2 border border-red-500/20 bg-red-500/5 px-2.5 py-1 rounded">
            <span className="text-sm font-black text-red-700 tracking-wider">MIT</span>
            <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
            <span className="text-[9px] font-bold text-deep-forest-green tracking-wider uppercase">Meerut</span>
          </div>
          <span className="text-[9px] text-muted-gray uppercase tracking-wider mt-1 text-center font-medium leading-none">Meerut Institute of Tech</span>
        </div>
      )
    }
  ]

  return (
    <div className="w-full relative overflow-hidden font-roboto pt-20">
      
      {/* 1. Hero Section */}
      <section className="relative min-h-[85vh] flex items-center justify-center bg-pure-white border-b border-light-gray py-space-12">
        {/* Background Ambient Canvas */}
        <ParticleField />
        
        <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-space-10 items-center relative z-10">
          <ScrollReveal variant="slide-up" className="space-y-space-6 text-left max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-tint border border-cyan-blue/15">
              <span className="w-2 h-2 rounded-full bg-cyan-blue animate-pulse" />
              <span className="text-xs font-semibold uppercase tracking-wider text-cyan-blue">
                Empowering B2B Agritech
              </span>
            </div>
            
            <h1 className="text-display-xl font-bold leading-tight text-deep-forest-green">
              Precision Intelligence for <span className="text-cyan-blue">Sustainable</span> Agriculture
            </h1>
            
            <p className="text-body-large text-muted-gray leading-relaxed">
              Rosni provides enterprise-grade data analytics, transparent marketplace logistics, and local crop advisory services to build resilient supply chains worldwide.
            </p>
            
            <div className="flex flex-wrap gap-space-4 pt-space-4">
              <Link to="/solutions">
                <Button variant="primary" size="lg" className="gap-2">
                  Explore Solutions <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link to="/contact">
                <Button variant="outline" size="lg">
                  Request a Demo
                </Button>
              </Link>
            </div>
          </ScrollReveal>
          
          <ScrollReveal variant="scale" delay={0.2} className="w-full">
            <HeroVisual />
          </ScrollReveal>
        </div>
      </section>

      {/* 2. What We Do overview */}
      <section className="py-space-14 bg-sky-tint/20 border-b border-light-gray">
        <div className="container mx-auto px-6 text-center">
          <ScrollReveal variant="fade" className="max-w-2xl mx-auto mb-space-12 space-y-space-4">
            <h2 className="text-heading-1 font-bold text-deep-forest-green">What We Do</h2>
            <p className="text-body-large text-muted-gray">
              We bridge technology gaps across the agricultural landscape through three integrated operational pillars.
            </p>
          </ScrollReveal>

          <ScrollReveal variant="stagger-container" className="grid grid-cols-1 md:grid-cols-3 gap-space-8">
            {verticals.map((vert, idx) => {
              const Icon = vert.icon
              return (
                <StaggerItem key={idx}>
                  <Card className={`h-full flex flex-col items-start text-left p-space-8 ${vert.bg} ${vert.border}`}>
                    <div className="w-12 h-12 rounded-full bg-pure-white shadow-subtle flex items-center justify-center text-cyan-blue mb-space-6 border border-light-gray/40">
                      <Icon className="w-6 h-6 text-cyan-blue" />
                    </div>
                    <CardHeader className="p-0 mb-space-3">
                      <CardTitle className="text-heading-3 font-semibold text-deep-forest-green">
                        {vert.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-0 text-body-small text-muted-gray leading-relaxed flex-1">
                      {vert.desc}
                    </CardContent>
                  </Card>
                </StaggerItem>
              )
            })}
          </ScrollReveal>
        </div>
      </section>

      {/* 3. Impact/Stats strip */}
      <section className="py-space-12 bg-deep-forest-green text-pure-white">
        <div className="container mx-auto px-6">
          <ScrollReveal variant="stagger-container" className="grid grid-cols-2 lg:grid-cols-4 gap-space-10">
            {stats.map((stat, idx) => {
              const Icon = stat.icon
              return (
                <StaggerItem key={idx} className="flex flex-col items-center justify-center text-center space-y-space-2 border-r border-pure-white/10 last:border-r-0">
                  <div className="w-10 h-10 rounded-full bg-pure-white/5 flex items-center justify-center text-leaf-green mb-space-3">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-display-m font-bold text-pure-white">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </h3>
                  <p className="text-caption text-muted-gray font-medium uppercase tracking-wider">
                    {stat.label}
                  </p>
                </StaggerItem>
              )
            })}
          </ScrollReveal>
        </div>
      </section>

      {/* 4. Collaborations & Key Partners */}
      <section className="py-space-14 bg-pure-white border-b border-light-gray">
        <div className="container mx-auto px-6 text-center mb-space-10">
          <span className="text-xs font-semibold uppercase tracking-widest text-muted-gray/70">
            Trusted by Industry Innovators & Global Partners
          </span>
          <h2 className="text-heading-2 font-bold text-deep-forest-green mt-space-2">
            Our Collaborations & Key Partners
          </h2>
        </div>

        <div className="container mx-auto px-6">
          <ScrollReveal variant="stagger-container" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-space-8">
            {partners.map((partner, idx) => (
              <StaggerItem key={idx}>
                <Card className="h-full flex flex-col items-center justify-between text-center p-space-6 border border-light-gray/60 bg-pure-white shadow-card hover:shadow-card-hover transition-all duration-300">
                  <div className="h-20 flex items-center justify-center">
                    {partner.logo}
                  </div>
                  <div className="space-y-space-2 flex-grow flex flex-col justify-end mt-space-4">
                    <h3 className="text-body font-bold text-deep-forest-green leading-snug">
                      {partner.name}
                    </h3>
                    <p className="text-caption text-muted-gray leading-relaxed">
                      {partner.desc}
                    </p>
                  </div>
                </Card>
              </StaggerItem>
            ))}
          </ScrollReveal>
        </div>
      </section>

      {/* 5. Featured Solutions toggle */}
      <section className="py-space-14 bg-pure-white border-b border-light-gray">
        <div className="container mx-auto px-6">
          <ScrollReveal variant="fade" className="max-w-2xl mx-auto text-center mb-space-12 space-y-space-4">
            <h2 className="text-heading-1 font-bold text-deep-forest-green">Product Suites</h2>
            <p className="text-body-large text-muted-gray">
              Explore our core platform frameworks custom tailored to enhance yield predictability and supply chain logistics.
            </p>
          </ScrollReveal>

          <ScrollReveal variant="scale" className="w-full max-w-4xl mx-auto">
            <Tabs defaultValue="farm-intel">
              <div className="flex justify-center mb-space-8">
                <TabsList>
                  <TabsTrigger value="farm-intel">Farm Intelligence</TabsTrigger>
                  <TabsTrigger value="supply-chain">Marketplace Linkages</TabsTrigger>
                  <TabsTrigger value="advisory">Advisory Framework</TabsTrigger>
                </TabsList>
              </div>

              <Card className="p-space-8 border border-light-gray shadow-card">
                <TabsContent value="farm-intel" className="space-y-space-6 text-left">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-space-8 items-center">
                    <div className="space-y-space-4">
                      <div className="w-8 h-8 rounded-full bg-cyan-blue/10 flex items-center justify-center text-cyan-blue">
                        <Database className="w-4 h-4" />
                      </div>
                      <h3 className="text-heading-2 font-bold text-deep-forest-green">Rosni FarmIntelligence™</h3>
                      <p className="text-body-small text-muted-gray leading-relaxed">
                        A robust dashboard designed for corporate agrisales, food processors, and input manufacturers to monitor growth metrics remotely. Renders multi-spectral satellite overlays and predicts soil chemistry variables with custom deep-learning pipelines.
                      </p>
                      <ul className="space-y-space-2 text-caption text-near-black font-medium">
                        <li className="flex items-center gap-2"><Leaf className="w-4 h-4 text-leaf-green" /> Remote NDVI crop health indexing</li>
                        <li className="flex items-center gap-2"><Leaf className="w-4 h-4 text-leaf-green" /> Automated soil moisture profiling</li>
                        <li className="flex items-center gap-2"><Leaf className="w-4 h-4 text-leaf-green" /> Crop classification & yield projections</li>
                      </ul>
                    </div>
                    <div className="bg-sky-tint/30 border border-light-gray rounded-card p-space-6 h-64 flex items-center justify-center">
                      <span className="text-caption text-muted-gray text-center font-medium">[Interactive Farm Analytics Dashboard Preview]</span>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="supply-chain" className="space-y-space-6 text-left">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-space-8 items-center">
                    <div className="space-y-space-4">
                      <div className="w-8 h-8 rounded-full bg-leaf-green/10 flex items-center justify-center text-leaf-green">
                        <Truck className="w-4 h-4" />
                      </div>
                      <h3 className="text-heading-2 font-bold text-deep-forest-green">Rosni MarketLink™</h3>
                      <p className="text-body-small text-muted-gray leading-relaxed">
                        An enterprise agri-marketplace offering end-to-end quality inspection, logistics orchestration, and trade clearing. Connecting large retail enterprises and food processors with local grower aggregates directly.
                      </p>
                      <ul className="space-y-space-2 text-caption text-near-black font-medium">
                        <li className="flex items-center gap-2"><Leaf className="w-4 h-4 text-leaf-green" /> Transparent digital procurement ledger</li>
                        <li className="flex items-center gap-2"><Leaf className="w-4 h-4 text-leaf-green" /> Automated transport routing algorithms</li>
                        <li className="flex items-center gap-2"><Leaf className="w-4 h-4 text-leaf-green" /> Standardized crop grading checkpoints</li>
                      </ul>
                    </div>
                    <div className="bg-sky-tint/30 border border-light-gray rounded-card p-space-6 h-64 flex items-center justify-center">
                      <span className="text-caption text-muted-gray text-center font-medium">[Logistics & Order Matching System Preview]</span>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="advisory" className="space-y-space-6 text-left">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-space-8 items-center">
                    <div className="space-y-space-4">
                      <div className="w-8 h-8 rounded-full bg-deep-forest-green/10 flex items-center justify-center text-deep-forest-green">
                        <Sprout className="w-4 h-4" />
                      </div>
                      <h3 className="text-heading-2 font-bold text-deep-forest-green">Rosni Advisory™</h3>
                      <p className="text-body-small text-muted-gray leading-relaxed">
                        Delivering science-backed, personalized crop advice and alerts directly to field managers and cooperative agronomists. Keeps operations synced with real-time pest threats and weather disruptions.
                      </p>
                      <ul className="space-y-space-2 text-caption text-near-black font-medium">
                        <li className="flex items-center gap-2"><Leaf className="w-4 h-4 text-leaf-green" /> Localized disease forecasting engines</li>
                        <li className="flex items-center gap-2"><Leaf className="w-4 h-4 text-leaf-green" /> Dynamic fertilizer scheduler engines</li>
                        <li className="flex items-center gap-2"><Leaf className="w-4 h-4 text-leaf-green" /> Direct agronomist expert consulting channel</li>
                      </ul>
                    </div>
                    <div className="bg-sky-tint/30 border border-light-gray rounded-card p-space-6 h-64 flex items-center justify-center">
                      <span className="text-caption text-muted-gray text-center font-medium">[Agronomical Advisory Portal Preview]</span>
                    </div>
                  </div>
                </TabsContent>
              </Card>
            </Tabs>
          </ScrollReveal>
        </div>
      </section>

      {/* 6. Technology Flow Line-Draw diagram */}
      <section className="py-space-14 bg-sky-tint/20 border-b border-light-gray" id="technology">
        <div className="container mx-auto px-6">
          <ScrollReveal variant="fade" className="max-w-2xl mx-auto text-center mb-space-12 space-y-space-4">
            <h2 className="text-heading-1 font-bold text-deep-forest-green">Connected Agriculture Ecosystem</h2>
            <p className="text-body-large text-muted-gray">
              How Rosni orchestrates data and material flows dynamically from sensor to supply chain.
            </p>
          </ScrollReveal>

          {/* SVG Tech Connection Flow Diagram */}
          <ScrollReveal variant="scale" className="w-full max-w-4xl mx-auto bg-pure-white border border-light-gray rounded-card-custom p-space-8 shadow-card">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-space-8 text-center relative z-10">
              <div className="space-y-space-3">
                <div className="w-10 h-10 rounded-full bg-cyan-blue/10 text-cyan-blue flex items-center justify-center mx-auto font-bold">1</div>
                <h4 className="text-body-small font-semibold text-deep-forest-green">Satellite & IoT Sensor</h4>
                <p className="text-caption text-muted-gray">Hyper-spectral crop data & soil moisture collection</p>
              </div>

              <div className="space-y-space-3">
                <div className="w-10 h-10 rounded-full bg-cyan-blue/10 text-cyan-blue flex items-center justify-center mx-auto font-bold">2</div>
                <h4 className="text-body-small font-semibold text-deep-forest-green">AI Engine Analysis</h4>
                <p className="text-caption text-muted-gray">Machine learning yield prediction & disease diagnosis</p>
              </div>

              <div className="space-y-space-3">
                <div className="w-10 h-10 rounded-full bg-cyan-blue/10 text-cyan-blue flex items-center justify-center mx-auto font-bold">3</div>
                <h4 className="text-body-small font-semibold text-deep-forest-green">Agronomic Action</h4>
                <p className="text-caption text-muted-gray">Targeted fertilization & micro-irrigation schedules</p>
              </div>

              <div className="space-y-space-3">
                <div className="w-10 h-10 rounded-full bg-cyan-blue/10 text-cyan-blue flex items-center justify-center mx-auto font-bold">4</div>
                <h4 className="text-body-small font-semibold text-deep-forest-green">Market Linkage</h4>
                <p className="text-caption text-muted-gray">Optimal logistics matching for buyer procurement</p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 7. Testimonials */}
      <section className="py-space-14 bg-pure-white border-b border-light-gray">
        <div className="container mx-auto px-6 text-center">
          <ScrollReveal variant="fade" className="max-w-2xl mx-auto mb-space-12 space-y-space-4">
            <h2 className="text-heading-1 font-bold text-deep-forest-green">Trust in numbers & partnerships</h2>
            <p className="text-body-large text-muted-gray">
              Here is how leading global organizations and agronomists evaluate their partnership with RAIPL.
            </p>
          </ScrollReveal>

          <ScrollReveal variant="stagger-container" className="grid grid-cols-1 md:grid-cols-2 gap-space-8 max-w-4xl mx-auto">
            <StaggerItem>
              <Card className="p-space-8 bg-sky-tint/10 text-left border-light-gray flex flex-col justify-between h-full">
                <p className="text-body-small text-near-black font-roboto leading-relaxed italic mb-space-6">
                  "Integrating Rosni's FarmIntelligence platform changed how we predict crop output across our grower collective. Crop classification and early leaf damage alerts allowed us to save over 18% in crop protection inputs."
                </p>
                <div>
                  <h4 className="text-body-small font-bold text-deep-forest-green">Dr. Amit Pathak</h4>
                  <p className="text-caption text-muted-gray">Director of Crop Science, BioHarvest Foods</p>
                </div>
              </Card>
            </StaggerItem>
            
            <StaggerItem>
              <Card className="p-space-8 bg-sky-tint/10 text-left border-light-gray flex flex-col justify-between h-full">
                <p className="text-body-small text-near-black font-roboto leading-relaxed italic mb-space-6">
                  "Procuring direct from rural farm collectives used to be a logistical black box. With MarketLink, we have automated trade clearing, quality grading benchmarks, and reliable deliveries straight to our processing units."
                </p>
                <div>
                  <h4 className="text-body-small font-bold text-deep-forest-green">Sarah Jenkins</h4>
                  <p className="text-caption text-muted-gray">VP of Global Supply, AgroCorp International</p>
                </div>
              </Card>
            </StaggerItem>
          </ScrollReveal>
        </div>
      </section>

      {/* 8. Footer CTA Banner */}
      <section className="py-space-14 bg-gradient-to-br from-cyan-blue/10 via-pure-white to-leaf-green/10 border-b border-light-gray text-center select-none">
        <div className="container mx-auto px-6 max-w-xl space-y-space-6">
          <h2 className="text-heading-1 font-bold text-deep-forest-green">Ready to transform your agricultural operations?</h2>
          <p className="text-body-large text-muted-gray">
            Join hundreds of enterprises, processors, and cooperatives leveraging precision intelligence to feed the world sustainably.
          </p>
          <div className="pt-space-4">
            <Link to="/contact">
              <Button variant="primary" size="lg" className="gap-2">
                Initiate Consultation <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
      
    </div>
  )
}

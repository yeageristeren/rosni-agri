import React from 'react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { ScrollReveal, StaggerItem } from '@/components/visuals/ScrollReveal'
import { Heart, Shield, Lightbulb, Target } from 'lucide-react'

export const About: React.FC = () => {
  const leadership = [
    { name: 'Rajesh Nair', role: 'CEO & Co-Founder', avatar: 'RN', bio: '20+ years leading enterprise AgTech and farm logistics platforms across South Asia.' },
    { name: 'Dr. Priya Sharma', role: 'Chief Agronomist', avatar: 'PS', bio: 'Former advisor to the Council for Agricultural Research, specializing in soil microbiomes.' },
    { name: 'Vikram Das', role: 'Head of AI Research', avatar: 'VD', bio: 'Computer vision specialist with research focused on remote sensing and multispectral datasets.' }
  ]

  const values = [
    { title: 'Farmer First', desc: 'Every line of code and logisitics route is designed to yield tangible economic gains for growers.', icon: Heart },
    { title: 'Data-Driven Trust', desc: 'No guesswork. We rely strictly on verified spatial data, soil analyses, and supply chain inputs.', icon: Shield },
    { title: 'Sustainable Yields', desc: 'Developing solutions that feed populations without depleting natural reserves or resources.', icon: Target },
    { title: 'Constant Innovation', desc: 'Pioneering agricultural deep-learning models to predict challenges before they manifest.', icon: Lightbulb }
  ]

  const milestones = [
    { year: '2021', title: 'Company Inception', desc: 'RAIPL was founded with the goal of bringing satellite intelligence to cooperative growers.' },
    { year: '2022', title: 'Series A & Pilot Launch', desc: 'Scaffolded our remote sensing pilot across 50,000 acres, proving 90%+ prediction accuracy.' },
    { year: '2023', title: 'MarketLink™ Launch', desc: 'Introduced direct-to-buyer transactions, optimizing transport costs and saving food waste.' },
    { year: '2024', title: 'Regional Expansion', desc: 'Extending operations across multiple crop categories and integrating direct agronomist support.' }
  ]

  return (
    <div className="w-full relative overflow-hidden font-roboto pt-20 bg-pure-white">
      
      {/* 1. Header/Intro */}
      <section className="py-space-14 bg-gradient-to-b from-sky-tint/40 to-pure-white border-b border-light-gray">
        <div className="container mx-auto px-6 max-w-3xl text-center space-y-space-6">
          <Badge variant="accent">Our Mission</Badge>
          <h1 className="text-display-l font-bold text-deep-forest-green leading-tight">
            Nurturing Fields, Empowering Supply Chains
          </h1>
          <p className="text-body-large text-muted-gray leading-relaxed">
            Rosni (RAIPL) was founded in 2021 with a singular objective: to combine cutting-edge spatial computing with local agronomical expertise. We build digital bridges that enable sustainable output and transparent B2B markets.
          </p>
        </div>
      </section>

      {/* 2. Core Values */}
      <section className="py-space-14 border-b border-light-gray">
        <div className="container mx-auto px-6">
          <div className="text-center mb-space-12 max-w-2xl mx-auto space-y-space-3">
            <h2 className="text-heading-1 font-bold text-deep-forest-green">Our Core Values</h2>
            <p className="text-body text-muted-gray">The operational framework that guides our product development and enterprise operations daily.</p>
          </div>

          <ScrollReveal variant="stagger-container" className="grid grid-cols-1 md:grid-cols-4 gap-space-6">
            {values.map((val, idx) => {
              const Icon = val.icon
              return (
                <StaggerItem key={idx}>
                  <Card className="h-full p-space-6 flex flex-col items-start text-left border-light-gray bg-pure-white">
                    <div className="w-10 h-10 rounded-full bg-cyan-blue/10 flex items-center justify-center text-cyan-blue mb-space-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-heading-3 font-semibold text-deep-forest-green mb-space-2">{val.title}</h3>
                    <p className="text-caption text-muted-gray leading-relaxed">{val.desc}</p>
                  </Card>
                </StaggerItem>
              )
            })}
          </ScrollReveal>
        </div>
      </section>

      {/* 3. Timeline / Milestones */}
      <section className="py-space-14 bg-sky-tint/10 border-b border-light-gray">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="text-center mb-space-12 max-w-2xl mx-auto space-y-space-3">
            <h2 className="text-heading-1 font-bold text-deep-forest-green">Operational Milestones</h2>
            <p className="text-body text-muted-gray">Our journey building sustainable agricultural technology products.</p>
          </div>

          <div className="relative border-l border-cyan-blue/30 ml-4 md:ml-0 md:left-1/2 md:transform md:-translate-x-1/2 space-y-space-10">
            {milestones.map((m, idx) => {
              const isEven = idx % 2 === 0
              return (
                <ScrollReveal 
                  key={idx}
                  variant={isEven ? "slide-in-left" : "slide-in-right"}
                  className={`relative pl-8 md:pl-0 md:w-1/2 ${isEven ? 'md:pr-12 md:text-right md:ml-0' : 'md:pl-12 md:text-left md:ml-auto'}`}
                >
                  {/* Timeline bullet dot */}
                  <div className="absolute top-1.5 left-0 transform -translate-x-1/2 w-4 h-4 rounded-full bg-cyan-blue border-4 border-pure-white shadow-subtle md:left-auto md:right-0 md:translate-x-1/2" />
                  
                  <div className="space-y-space-2">
                    <span className="inline-block text-body font-bold text-cyan-blue">{m.year}</span>
                    <h3 className="text-heading-3 font-semibold text-deep-forest-green">{m.title}</h3>
                    <p className="text-caption text-muted-gray leading-relaxed max-w-md">{m.desc}</p>
                  </div>
                </ScrollReveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* 4. Leadership */}
      <section className="py-space-14">
        <div className="container mx-auto px-6">
          <div className="text-center mb-space-12 max-w-2xl mx-auto space-y-space-3">
            <h2 className="text-heading-1 font-bold text-deep-forest-green">Our Leadership Team</h2>
            <p className="text-body text-muted-gray">Agritech experts and engineers building the future of precision crops.</p>
          </div>

          <ScrollReveal variant="stagger-container" className="grid grid-cols-1 md:grid-cols-3 gap-space-8 max-w-5xl mx-auto">
            {leadership.map((member, idx) => (
              <StaggerItem key={idx}>
                <Card className="h-full p-space-8 text-center border-light-gray flex flex-col items-center">
                  <div className="w-20 h-20 rounded-full bg-cyan-blue/10 flex items-center justify-center text-cyan-blue font-bold text-2xl mb-space-4 shadow-subtle border border-cyan-blue/15">
                    {member.avatar}
                  </div>
                  <CardHeader className="p-0 text-center mb-space-3">
                    <CardTitle className="text-heading-3 font-bold text-deep-forest-green">{member.name}</CardTitle>
                    <CardDescription className="text-caption text-leaf-green font-medium mt-1">{member.role}</CardDescription>
                  </CardHeader>
                  <CardContent className="p-0 text-body-small text-muted-gray leading-relaxed mt-2">
                    {member.bio}
                  </CardContent>
                </Card>
              </StaggerItem>
            ))}
          </ScrollReveal>
        </div>
      </section>
      
    </div>
  )
}

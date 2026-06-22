import React from 'react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { AnimatedLineChart } from '@/components/visuals/AnimatedLineChart'
import { ScrollReveal, StaggerItem } from '@/components/visuals/ScrollReveal'
import { Leaf, ShieldCheck, Sun, Droplets } from 'lucide-react'

export const Impact: React.FC = () => {
  const pillars = [
    {
      title: 'Water Stewardship',
      desc: 'Optimizing crop irrigation cycles via sensor-linked analytics to decrease groundwater consumption.',
      icon: Droplets,
      stat: '1.2 Billion Liters',
      sub: 'Freshwater saved across monitoring fields'
    },
    {
      title: 'Chemical Optimization',
      desc: 'Disease prediction calendars minimize prophylactic chemical spraying, keeping soils bio-healthy.',
      icon: Leaf,
      stat: '-18% Pesticide',
      sub: 'Input usage reduction globally'
    },
    {
      title: 'Climate Resilience',
      desc: 'Developing soil organic carbon frameworks to ensure crop adaptation in volatile weather zones.',
      icon: Sun,
      stat: '45,000 Hectares',
      sub: 'Of climate-resilient soils established'
    },
    {
      title: 'Governance & Ethics',
      desc: 'Full supply chain visibility ensuring fair pay rates and compliance audit clearances.',
      icon: ShieldCheck,
      stat: '100% Traceable',
      sub: 'Digital order grading transparency'
    }
  ]

  return (
    <div className="w-full relative overflow-hidden font-roboto pt-20 bg-pure-white">
      
      {/* 1. Hero Intro */}
      <section className="py-space-14 bg-gradient-to-b from-sky-tint/30 to-pure-white border-b border-light-gray">
        <div className="container mx-auto px-6 max-w-3xl text-center space-y-space-6">
          <Badge variant="secondary">Sustainability (ESG)</Badge>
          <h1 className="text-display-l font-bold text-deep-forest-green leading-tight">
            Cultivating a Carbon-Positive Future
          </h1>
          <p className="text-body-large text-muted-gray leading-relaxed">
            Rosni binds corporate profitability to rural ecosystem health. Our platforms monitor, optimize, and log resource consumption to build verified carbon-resilient supply chains.
          </p>
        </div>
      </section>

      {/* 2. Visual Chart Section */}
      <section className="py-space-14 border-b border-light-gray">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-space-10 items-center">
            
            <ScrollReveal variant="slide-up" className="lg:col-span-1 space-y-space-6 text-left">
              <h2 className="text-heading-1 font-bold text-deep-forest-green leading-tight">
                Empirical Sustainability Metrics
              </h2>
              <p className="text-body text-muted-gray leading-relaxed">
                By aligning farmers with precision agronomical advisory, we eliminate resource excesses without depressing output volumes. The chart illustrates progress monitored across our pilot zones over five years.
              </p>
              <div className="p-space-6 bg-sky-tint/20 rounded-card border border-cyan-blue/15 text-caption text-deep-forest-green leading-relaxed">
                <strong>Standardized Measurement:</strong> All indices are audited periodically using remote sensing multi-spectral calculations verified by third-party ESG labs.
              </div>
            </ScrollReveal>

            <ScrollReveal variant="scale" className="lg:col-span-2">
              <AnimatedLineChart />
            </ScrollReveal>

          </div>
        </div>
      </section>

      {/* 4. ESG Commitments Grid */}
      <section className="py-space-15 bg-sky-tint/10">
        <div className="container mx-auto px-6">
          <div className="text-center mb-space-12 max-w-2xl mx-auto space-y-space-3">
            <h2 className="text-heading-1 font-bold text-deep-forest-green">Our ESG Commitments</h2>
            <p className="text-body text-muted-gray">Our operational frameworks targeting measurable environmental indicators.</p>
          </div>

          <ScrollReveal variant="stagger-container" className="grid grid-cols-1 md:grid-cols-2 gap-space-8 max-w-4xl mx-auto">
            {pillars.map((p, idx) => {
              const Icon = p.icon
              return (
                <StaggerItem key={idx}>
                  <Card className="h-full p-space-8 text-left border-light-gray bg-pure-white flex flex-col justify-between">
                    <div>
                      <div className="w-10 h-10 rounded-full bg-leaf-green/10 flex items-center justify-center text-leaf-green mb-space-6">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="text-heading-3 font-semibold text-deep-forest-green mb-space-2">{p.title}</h3>
                      <p className="text-caption text-muted-gray leading-relaxed mb-space-6">{p.desc}</p>
                    </div>
                    <div className="pt-space-4 border-t border-light-gray/40">
                      <span className="text-heading-2 font-bold text-cyan-blue block">{p.stat}</span>
                      <span className="text-xs text-muted-gray font-medium">{p.sub}</span>
                    </div>
                  </Card>
                </StaggerItem>
              )
            })}
          </ScrollReveal>
        </div>
      </section>

    </div>
  )
}

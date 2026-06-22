import React, { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { Accordion, AccordionItem } from '@/components/ui/Accordion'
import { Badge } from '@/components/ui/Badge'
import { ScrollReveal } from '@/components/visuals/ScrollReveal'
import { Activity, Globe, MessageSquare, CheckCircle } from 'lucide-react'

export const Solutions: React.FC = () => {
  const { hash } = useLocation()

  // Handle scroll to hash anchors on mount/hash changes
  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.replace('#', ''))
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }, 100)
      }
    } else {
      window.scrollTo(0, 0)
    }
  }, [hash])

  const pillars = [
    {
      id: 'farm-intelligence',
      title: 'Farm Intelligence & Analytics',
      desc: 'Harness spatial intelligence and automated crop checks to evaluate yield growth parameters.',
      icon: Activity,
      features: [
        'Satellite multispectral crop health indexing (NDVI/EVI)',
        'Predictive yield mapping models matching regional trends',
        'AI pest disease diagnostic engines trained on 100k+ agronomy samples',
        'Soil moisture monitoring overlays leveraging radar backscatter statistics'
      ],
      metrics: [
        { label: 'Risk Prediction', val: '92% Accuracy' },
        { label: 'Input Savings', val: 'Up to 20%' }
      ],
      faq: [
        { q: 'How does satellite data collection work during cloud cover?', a: 'We supplement optical satellite feeds with synthetic aperture radar (SAR) radar datasets, which penetrate cloud cover and provide consistent ground moisture and density returns.' },
        { q: 'Can we integrate custom field sensors into the platform?', a: 'Yes. Our platform offers a REST API framework allowing integration of IoT moisture probes, local weather stations, and telemetry links.' }
      ]
    },
    {
      id: 'marketplace',
      title: 'Agri Supply Chain & Marketplace',
      desc: 'Optimizing sourcing structures and removing unnecessary middlemen to guarantee higher grower revenues.',
      icon: Globe,
      features: [
        'Digital grading standards using automated vision checks at centers',
        'Dynamic route management software decreasing fuel consumption',
        'Automated blockchain trading ledgers facilitating quick clearings',
        'Demand mapping engines linking growers to stable commercial volume purchasers'
      ],
      metrics: [
        { label: 'Procurement Cost', val: '15% Reduction' },
        { label: 'Food Waste Saved', val: '24% Saved' }
      ],
      faq: [
        { q: 'How does Rosni ensure grading transparency?', a: 'Produce is inspected at certified collection centers. Standard vision check arrays capture metrics, and reports are instantly shared in our ledger visible to both buyer and cooperative.' },
        { q: 'What logistical zones are covered?', a: 'We currently run hubs throughout South and Central India, offering cross-dock transport pipelines.' }
      ]
    },
    {
      id: 'advisory',
      title: 'Farmer Advisory Services',
      desc: 'Scientific agronomist crop plans delivered locally via simple chat interfaces.',
      icon: MessageSquare,
      features: [
        'Weather alerts synced with localized ground metrics',
        'Pest lifecycle models warning cooperatives before outbreaks occur',
        'Custom seed and chemical input calendars based on soil tests',
        'Interactive support channel with agronomist experts'
      ],
      metrics: [
        { label: 'Yield Volume', val: '25% Growth' },
        { label: 'Soil Organic Carbon', val: '+0.4% Gain' }
      ],
      faq: [
        { q: 'Are advisors available offline?', a: 'Agronomists perform routine field checks. Advisory notifications are queued and sent via SMS and WhatsApp to ensure mobile network compatibility.' },
        { q: 'How are soil health profiles updated?', a: 'Cooperatives submit physical soil core samples to certified lab partners. Results are imported directly into the farmer profile.' }
      ]
    }
  ]

  return (
    <div className="w-full relative overflow-hidden font-roboto pt-20 bg-pure-white">
      
      {/* Solution Hero */}
      <section className="py-space-14 bg-gradient-to-b from-sky-tint/30 to-pure-white border-b border-light-gray">
        <div className="container mx-auto px-6 max-w-3xl text-center space-y-space-6">
          <Badge variant="primary">Enterprise Solutions</Badge>
          <h1 className="text-display-l font-bold text-deep-forest-green leading-tight">
            Integrated Agritech Frameworks
          </h1>
          <p className="text-body-large text-muted-gray leading-relaxed">
            Our suite provides the analytical precision, logistical visibility, and agronomical support required to build resilient, sustainable food networks.
          </p>
        </div>
      </section>

      {/* Solutions Detail Pillars */}
      {pillars.map((pillar, idx) => {
        const Icon = pillar.icon
        const isEven = idx % 2 === 0
        return (
          <section 
            id={pillar.id} 
            key={pillar.id}
            className={`py-space-15 border-b border-light-gray scroll-mt-24 ${isEven ? 'bg-pure-white' : 'bg-sky-tint/10'}`}
          >
            <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-space-12 items-start">
              
              {/* Product Info Panel */}
              <ScrollReveal variant="slide-up" className={`space-y-space-6 ${!isEven && 'lg:order-2'}`}>
                <div className="flex items-center gap-space-3">
                  <div className="w-12 h-12 rounded-full bg-cyan-blue/10 flex items-center justify-center text-cyan-blue">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h2 className="text-heading-1 font-bold text-deep-forest-green">{pillar.title}</h2>
                </div>
                
                <p className="text-body-large text-muted-gray leading-relaxed">
                  {pillar.desc}
                </p>

                {/* Metrics */}
                <div className="grid grid-cols-2 gap-space-4 bg-pure-white p-space-6 rounded-card border border-light-gray/60 shadow-subtle">
                  {pillar.metrics.map((m, mIdx) => (
                    <div key={mIdx}>
                      <span className="text-caption text-muted-gray block">{m.label}</span>
                      <span className="text-body-large font-bold text-cyan-blue">{m.val}</span>
                    </div>
                  ))}
                </div>

                {/* Features Checklist */}
                <div className="space-y-space-3 pt-space-2">
                  <h4 className="text-body-small font-semibold text-deep-forest-green">Key Platform Modules:</h4>
                  <ul className="space-y-space-2">
                    {pillar.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-space-3 text-caption text-near-black">
                        <CheckCircle className="w-4 h-4 text-leaf-green mt-0.5 flex-shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>

              {/* Accordion FAQ / Resource Panel */}
              <ScrollReveal variant="scale" className={`space-y-space-6 ${!isEven && 'lg:order-1'}`}>
                <div className="bg-pure-white border border-light-gray rounded-card-custom p-space-8 shadow-card">
                  <h3 className="text-heading-3 font-bold text-deep-forest-green mb-space-6">Implementation & FAQ</h3>
                  
                  <Accordion>
                    {pillar.faq.map((item, qIdx) => (
                      <AccordionItem key={qIdx} id={`${pillar.id}-faq-${qIdx}`} title={item.q}>
                        {item.a}
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
              </ScrollReveal>

            </div>
          </section>
        )
      })}
      
    </div>
  )
}

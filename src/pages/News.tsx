import React, { useState } from 'react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/Tabs'
import { ScrollReveal, StaggerItem } from '@/components/visuals/ScrollReveal'
import { Calendar, Tag } from 'lucide-react'

export const News: React.FC = () => {
  const articles = [
    {
      title: 'RAIPL Secures $12M Series A Funding for AI Crop Modeling',
      desc: 'Leading venture partners back Rosni’s expansion of satellite-based remote sensing diagnostics and predictive yield models across agricultural regions.',
      category: 'Corporate',
      date: 'June 18, 2026',
      readTime: '4 min read'
    },
    {
      title: 'Rosni Partners with BioHarvest to Onboard 50k Growers',
      desc: 'Collaborative initiative will deploy customized fertilizer schedules and real-time pest alerts, increasing yield uniformity by up to 22%.',
      category: 'Marketplace',
      date: 'May 24, 2026',
      readTime: '3 min read'
    },
    {
      title: 'Introducing SAR Radar Imaging for Monsoonal Cloud Cover',
      desc: 'Technical launch: Rosni integrates Synthetic Aperture Radar feeds to bypass monsoonal clouds, securing uninterrupted soil moisture profiling.',
      category: 'Technology',
      date: 'April 10, 2026',
      readTime: '5 min read'
    },
    {
      title: 'ESG Report 2025: 1.2B Liters of Fresh Water Preserved',
      desc: 'Independent environmental audit confirms Rosni’s sensor-linked irrigation models reduced aquifer draws by 18% during the paddy crop cycles.',
      category: 'Corporate',
      date: 'March 15, 2026',
      readTime: '6 min read'
    },
    {
      title: 'Dynamic Routing Update Cuts Marketplace Fuel Tonnage',
      desc: 'MarketLink logistics update deploys automatic batching nodes, reducing empty return truck trips by 30% across transport routes.',
      category: 'Technology',
      date: 'Feb 28, 2026',
      readTime: '4 min read'
    }
  ]

  const categories = ['All', 'Technology', 'Marketplace', 'Corporate']
  const [activeCat, setActiveCat] = useState('All')

  const filteredArticles = activeCat === 'All' 
    ? articles 
    : articles.filter(a => a.category === activeCat)

  return (
    <div className="w-full relative overflow-hidden font-roboto pt-20 bg-pure-white">
      
      {/* News Header */}
      <section className="py-space-14 bg-gradient-to-b from-sky-tint/30 to-pure-white border-b border-light-gray">
        <div className="container mx-auto px-6 max-w-3xl text-center space-y-space-6">
          <Badge variant="primary">Newsroom</Badge>
          <h1 className="text-display-l font-bold text-deep-forest-green leading-tight">
            Press Releases & Insights
          </h1>
          <p className="text-body-large text-muted-gray leading-relaxed">
            Stay updated with corporate announcements, platform technology updates, and agricultural research highlights from RAIPL.
          </p>
        </div>
      </section>

      {/* Filterable Grid */}
      <section className="py-space-14">
        <div className="container mx-auto px-6 max-w-6xl">
          
          {/* Tabs Filter Bar */}
          <div className="flex justify-center mb-space-10">
            <div className="inline-flex items-center justify-center rounded-full bg-light-gray/60 p-1 border border-light-gray/40 shadow-subtle">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCat(cat)}
                  className={`inline-flex items-center justify-center whitespace-nowrap rounded-full px-space-6 py-2 text-body-small font-medium font-roboto transition-all duration-200 select-none focus-visible:outline-none ${
                    activeCat === cat 
                      ? 'bg-cyan-blue text-pure-white shadow-card' 
                      : 'text-muted-gray hover:text-near-black hover:bg-light-gray/30'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Grid Layout */}
          <ScrollReveal variant="stagger-container" className="grid grid-cols-1 md:grid-cols-3 gap-space-8">
            {filteredArticles.map((art, idx) => (
              <StaggerItem key={art.title}>
                <Card className="h-full flex flex-col justify-between border-light-gray bg-pure-white p-space-6">
                  <div>
                    {/* Metadata Header */}
                    <div className="flex justify-between items-center mb-space-4 text-xs text-muted-gray">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-cyan-blue" /> {art.date}
                      </span>
                      <span className="flex items-center gap-1 font-semibold uppercase tracking-wider text-leaf-green">
                        <Tag className="w-3 h-3" /> {art.category}
                      </span>
                    </div>

                    <CardHeader className="p-0 mb-space-3 text-left">
                      <CardTitle className="text-body-large font-bold text-deep-forest-green hover:text-cyan-blue transition-colors leading-snug cursor-pointer line-clamp-2">
                        {art.title}
                      </CardTitle>
                    </CardHeader>
                    
                    <CardContent className="p-0 text-caption text-muted-gray leading-relaxed text-left line-clamp-3">
                      {art.desc}
                    </CardContent>
                  </div>

                  <div className="mt-space-6 pt-space-4 border-t border-light-gray/40 flex justify-between items-center text-xs text-muted-gray">
                    <span>{art.readTime}</span>
                    <span className="text-cyan-blue font-semibold hover:underline cursor-pointer">Read Full Story →</span>
                  </div>
                </Card>
              </StaggerItem>
            ))}
          </ScrollReveal>
        </div>
      </section>

    </div>
  )
}

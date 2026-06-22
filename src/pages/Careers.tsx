import React, { useState } from 'react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Accordion, AccordionItem } from '@/components/ui/Accordion'
import { Dialog } from '@/components/ui/Dialog'
import { Input, Label } from '@/components/ui/Input'
import { ScrollReveal, StaggerItem } from '@/components/visuals/ScrollReveal'
import { Globe, Briefcase, MapPin, Sparkles } from 'lucide-react'

export const Careers: React.FC = () => {
  const [selectedRole, setSelectedRole] = useState<string | null>(null)
  const [isApplyOpen, setIsApplyOpen] = useState(false)
  const [applicantName, setApplicantName] = useState('')
  const [applicantEmail, setApplicantEmail] = useState('')
  const [applied, setApplied] = useState(false)

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!applicantName || !applicantEmail) return
    setApplied(true)
    setTimeout(() => {
      setApplied(false)
      setIsApplyOpen(false)
      setSelectedRole(null)
      setApplicantName('')
      setApplicantEmail('')
    }, 2000)
  }

  const openings = [
    {
      title: 'Senior Agronomy Specialist',
      dept: 'Agronomy Operations',
      loc: 'Bengaluru, India (Hybrid)',
      type: 'Full-Time',
      desc: 'Lead our agricultural research field teams. You will design soil replenishment metrics and coordinate advisory output models with engineering.',
      reqs: ['Master’s or PhD in Agronomy, Soil Sciences, or Crop Physiology', '5+ years experience in corporate agronomical consultation or research', 'Familiarity with remote sensing and spatial GIS analysis databases']
    },
    {
      title: 'ML Software Engineer (Remote Sensing)',
      dept: 'Technology & AI',
      loc: 'Remote (India)',
      type: 'Full-Time',
      desc: 'Build deep learning architectures to compute NDVI, crop damage classification, and yield analysis metrics from raw satellite imagery.',
      reqs: ['Degree in Computer Science, GIS, or mathematical equivalents', 'Strong Python skills with PyTorch/Tensorflow and GDAL/rasterio', 'Experience deploying remote sensing pipelines to cloud clusters']
    },
    {
      title: 'Supply Chain Operations Manager',
      dept: 'Marketplace Logistics',
      loc: 'Hyderabad, India (On-Site)',
      type: 'Full-Time',
      desc: 'Supervise regional cross-dock collection hubs. You will optimize transport routing networks and coordinate farmer collective onboarding.',
      reqs: ['MBA in Logistics, Operations, or Supply Chain Management', '3+ years running rural procurement structures or food processing lines', 'Fluent in regional languages (Telugu/Kannada)']
    }
  ]

  return (
    <div className="w-full relative overflow-hidden font-roboto pt-20 bg-pure-white">
      
      {/* Careers Header */}
      <section className="py-space-14 bg-gradient-to-b from-sky-tint/30 to-pure-white border-b border-light-gray">
        <div className="container mx-auto px-6 max-w-3xl text-center space-y-space-6">
          <Badge variant="primary">Work With Us</Badge>
          <h1 className="text-display-l font-bold text-deep-forest-green leading-tight">
            Build the Future of Smart Farming
          </h1>
          <p className="text-body-large text-muted-gray leading-relaxed">
            Rosni (RAIPL) is a diverse, ambitious team of scientists, developers, and logistics specialists. Join us in building accessible systems to support growers globally.
          </p>
        </div>
      </section>

      {/* Culture Values */}
      <section className="py-space-12 border-b border-light-gray bg-sky-tint/10">
        <div className="container mx-auto px-6">
          <ScrollReveal variant="stagger-container" className="grid grid-cols-1 md:grid-cols-3 gap-space-8 max-w-5xl mx-auto">
            <StaggerItem>
              <Card className="p-space-6 text-center border-light-gray bg-pure-white h-full">
                <Globe className="w-8 h-8 text-cyan-blue mx-auto mb-space-4" />
                <h3 className="text-heading-3 font-semibold text-deep-forest-green mb-space-2">High Autonomy</h3>
                <p className="text-caption text-muted-gray leading-relaxed">We support remote work options, flexible operational hours, and self-directed problem-solving pipelines.</p>
              </Card>
            </StaggerItem>
            
            <StaggerItem>
              <Card className="p-space-6 text-center border-light-gray bg-pure-white h-full">
                <Sparkles className="w-8 h-8 text-leaf-green mx-auto mb-space-4" />
                <h3 className="text-heading-3 font-semibold text-deep-forest-green mb-space-2">Science First</h3>
                <p className="text-caption text-muted-gray leading-relaxed">We value data precision over assumptions. Hypotheses are backed by spatial datasets and field proof.</p>
              </Card>
            </StaggerItem>

            <StaggerItem>
              <Card className="p-space-6 text-center border-light-gray bg-pure-white h-full">
                <Briefcase className="w-8 h-8 text-deep-forest-green mx-auto mb-space-4" />
                <h3 className="text-heading-3 font-semibold text-deep-forest-green mb-space-2">Tangible Impact</h3>
                <p className="text-caption text-muted-gray leading-relaxed">Your code and operations improve local crop health indices and directly elevate family livelihoods.</p>
              </Card>
            </StaggerItem>
          </ScrollReveal>
        </div>
      </section>

      {/* Open Positions Accordion */}
      <section className="py-space-14">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="text-center mb-space-12 max-w-2xl mx-auto space-y-space-3">
            <h2 className="text-heading-1 font-bold text-deep-forest-green">Open Opportunities</h2>
            <p className="text-body text-muted-gray">Explore current roles across our technical and operations teams.</p>
          </div>

          <ScrollReveal variant="scale" className="w-full">
            <Accordion>
              {openings.map((role) => (
                <AccordionItem key={role.title} id={role.title.replace(/\s+/g, '-').toLowerCase()} title={role.title}>
                  <div className="space-y-space-6 text-left">
                    <div className="flex flex-wrap gap-space-3">
                      <span className="inline-flex items-center gap-1 text-xs text-muted-gray">
                        <MapPin className="w-3.5 h-3.5 text-cyan-blue" /> {role.loc}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs text-muted-gray">
                        <Briefcase className="w-3.5 h-3.5 text-leaf-green" /> {role.type}
                      </span>
                      <Badge variant="primary" className="text-[10px] py-0.5">{role.dept}</Badge>
                    </div>

                    <p className="text-body-small text-muted-gray leading-relaxed">
                      {role.desc}
                    </p>

                    <div className="space-y-space-2">
                      <h4 className="text-caption font-semibold text-deep-forest-green">Requirements:</h4>
                      <ul className="list-disc list-inside text-caption text-muted-gray space-y-1 pl-1">
                        {role.reqs.map((req, rIdx) => (
                          <li key={rIdx}>{req}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-space-4 border-t border-light-gray/40 flex justify-end">
                      <Button
                        onClick={() => {
                          setSelectedRole(role.title)
                          setIsApplyOpen(true)
                        }}
                        variant="primary"
                        size="sm"
                      >
                        Apply for this Role
                      </Button>
                    </div>
                  </div>
                </AccordionItem>
              ))}
            </Accordion>
          </ScrollReveal>
        </div>
      </section>

      {/* Application Dialog Modal */}
      <Dialog
        isOpen={isApplyOpen}
        onClose={() => setIsApplyOpen(false)}
        title={`Apply: ${selectedRole}`}
      >
        {applied ? (
          <div className="py-space-10 text-center space-y-space-4">
            <div className="w-12 h-12 rounded-full bg-leaf-green/10 text-leaf-green flex items-center justify-center mx-auto text-xl font-bold">
              ✓
            </div>
            <h4 className="text-heading-3 font-semibold text-deep-forest-green">Application Received</h4>
            <p className="text-caption text-muted-gray">Thank you for applying. Our talent team will review your credentials and get back to you shortly.</p>
          </div>
        ) : (
          <form onSubmit={handleApplySubmit} className="space-y-space-6 text-left">
            <div>
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                type="text"
                placeholder="John Doe"
                value={applicantName}
                onChange={(e) => setApplicantName(e.target.value)}
                required
              />
            </div>
            <div>
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                placeholder="john.doe@corporate.com"
                value={applicantEmail}
                onChange={(e) => setApplicantEmail(e.target.value)}
                required
              />
            </div>
            <div>
              <Label htmlFor="resume">Resume / CV</Label>
              <Input
                id="resume"
                type="file"
                className="cursor-pointer file:cursor-pointer file:bg-cyan-blue/10 file:text-cyan-blue file:hover:bg-cyan-blue/20 file:px-3 file:py-1 file:rounded-full file:mr-3"
              />
            </div>
            <div className="pt-space-4 border-t border-light-gray flex justify-end gap-space-2">
              <Button type="button" variant="outline" onClick={() => setIsApplyOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" variant="secondary">
                Submit Application
              </Button>
            </div>
          </form>
        )}
      </Dialog>
      
    </div>
  )
}

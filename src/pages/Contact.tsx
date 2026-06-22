import React from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input, Textarea, Select, Label } from '@/components/ui/Input'
import { Badge } from '@/components/ui/Badge'
import { ScrollReveal } from '@/components/visuals/ScrollReveal'
import { MapPin, Mail, Phone, Clock } from 'lucide-react'

// Define validation schema using Zod
const contactFormSchema = z.object({
  fullName: z.string().min(2, { message: 'Full name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid corporate email address.' }),
  organization: z.string().min(2, { message: 'Organization name must be at least 2 characters.' }),
  topic: z.string().min(1, { message: 'Please select an inquiry topic.' }),
  message: z.string().min(10, { message: 'Message must be at least 10 characters.' })
})

type ContactFormValues = z.infer<typeof contactFormSchema>

export const Contact: React.FC = () => {
  const [submitted, setSubmitted] = React.useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      fullName: '',
      email: '',
      organization: '',
      topic: '',
      message: ''
    }
  })

  const onSubmit = (data: ContactFormValues) => {
    console.log('Submitted B2B consultation request:', data)
    setSubmitted(true)
    reset()
    setTimeout(() => setSubmitted(false), 5000)
  }

  const topics = [
    { value: 'farm-intel', label: 'FarmIntelligence Platform Demo' },
    { value: 'marketplace', label: 'MarketLink Vendor Onboarding' },
    { value: 'advisory', label: 'Agronomical Advisory Integration' },
    { value: 'investor', label: 'Investor Relations & ESG' },
    { value: 'other', label: 'General Corporate Inquiry' }
  ]

  return (
    <div className="w-full relative overflow-hidden font-roboto pt-20 bg-pure-white">
      
      {/* Contact Header */}
      <section className="py-space-14 bg-gradient-to-b from-sky-tint/30 to-pure-white border-b border-light-gray">
        <div className="container mx-auto px-6 max-w-3xl text-center space-y-space-6">
          <Badge variant="primary">Contact Sales</Badge>
          <h1 className="text-display-l font-bold text-deep-forest-green leading-tight">
            Consult With Our Agritech Experts
          </h1>
          <p className="text-body-large text-muted-gray leading-relaxed">
            Ready to integrate precision crop intelligence or digitize your procurement pipelines? Send us an inquiry and our corporate team will reach out within 24 hours.
          </p>
        </div>
      </section>

      {/* Main Grid: Form + Address Info */}
      <section className="py-space-14">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-space-12 items-start">
            
            {/* Form Column */}
            <ScrollReveal variant="slide-up" className="lg:col-span-3">
              <Card className="p-space-8 border border-light-gray shadow-card">
                {submitted ? (
                  <div className="py-space-12 text-center space-y-space-4">
                    <div className="w-12 h-12 rounded-full bg-leaf-green/10 text-leaf-green flex items-center justify-center mx-auto text-xl font-bold">
                      ✓
                    </div>
                    <h3 className="text-heading-2 font-bold text-deep-forest-green">Message Transmitted</h3>
                    <p className="text-body-small text-muted-gray max-w-md mx-auto">
                      Thank you for contacting RAIPL. Your B2B consultation request has been forwarded to our regional operations desk.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-space-6 text-left">
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-space-4">
                      <div>
                        <Label htmlFor="fullName">Full Name</Label>
                        <Input
                          id="fullName"
                          placeholder="Rajesh Kumar"
                          {...register('fullName')}
                        />
                        {errors.fullName && (
                          <span className="text-xs text-red-500 mt-1 block">{errors.fullName.message}</span>
                        )}
                      </div>
                      <div>
                        <Label htmlFor="organization">Organization Name</Label>
                        <Input
                          id="organization"
                          placeholder="BioHarvest Ltd."
                          {...register('organization')}
                        />
                        {errors.organization && (
                          <span className="text-xs text-red-500 mt-1 block">{errors.organization.message}</span>
                        )}
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="email">Corporate Email Address</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="rajesh@bioharvest.com"
                        {...register('email')}
                      />
                      {errors.email && (
                        <span className="text-xs text-red-500 mt-1 block">{errors.email.message}</span>
                      )}
                    </div>

                    <div>
                      <Label htmlFor="topic">Consultation Focus</Label>
                      <Select
                        id="topic"
                        options={topics}
                        placeholder="Select operations domain"
                        {...register('topic')}
                      />
                      {errors.topic && (
                        <span className="text-xs text-red-500 mt-1 block">{errors.topic.message}</span>
                      )}
                    </div>

                    <div>
                      <Label htmlFor="message">Message Details</Label>
                      <Textarea
                        id="message"
                        placeholder="Detail your operational scope, location, and timelines..."
                        className="min-h-[120px]"
                        {...register('message')}
                      />
                      {errors.message && (
                        <span className="text-xs text-red-500 mt-1 block">{errors.message.message}</span>
                      )}
                    </div>

                    <div className="pt-space-4 border-t border-light-gray/40 flex justify-end">
                      <Button type="submit" variant="primary" className="w-full md:w-auto">
                        Submit Consultation Request
                      </Button>
                    </div>

                  </form>
                )}
              </Card>
            </ScrollReveal>

            {/* Office details */}
            <ScrollReveal variant="scale" className="lg:col-span-2 space-y-space-6 text-left">
              <Card className="p-space-6 border border-light-gray/60 bg-sky-tint/20">
                <CardHeader className="p-0 mb-space-4">
                  <CardTitle className="text-heading-3 font-semibold text-deep-forest-green flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-cyan-blue" /> Corporate HQ
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0 text-caption text-muted-gray space-y-space-4">
                  <p className="leading-relaxed">
                    Rosni Agritech Private Limited (RAIPL)<br />
                    Level 5, Leaf Towers, Outer Ring Road,<br />
                    Bengaluru, Karnataka - 560103, India
                  </p>
                  
                  <div className="space-y-space-2 pt-space-2 border-t border-light-gray/40">
                    <div className="flex items-center gap-space-3">
                      <Mail className="w-4 h-4 text-cyan-blue" />
                      <span>contact@rosni.in</span>
                    </div>
                    <div className="flex items-center gap-space-3">
                      <Phone className="w-4 h-4 text-cyan-blue" />
                      <span>+91 80 4910 2000</span>
                    </div>
                    <div className="flex items-center gap-space-3">
                      <Clock className="w-4 h-4 text-cyan-blue" />
                      <span>Mon - Fri, 9:00 AM - 6:00 PM IST</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Map Placeholder Graphic */}
              <div className="w-full h-48 rounded-card border border-light-gray bg-sky-tint/30 flex items-center justify-center text-caption text-muted-gray font-medium shadow-subtle">
                [Interative Office Map Coordinates Placeholder]
              </div>
            </ScrollReveal>

          </div>
        </div>
      </section>

    </div>
  )
}

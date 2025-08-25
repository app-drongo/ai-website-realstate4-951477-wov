// Abouthomepage Component
// Generated: 2025-08-25T12:12:31.336Z
// Template: about-c001
// Context: Homepage
// Position: pages.0.sections.1

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { 
  Home, 
  Users, 
  Award, 
  TrendingUp,
  ArrowRight,
  Quote,
  Star,
  DollarSign,
  Heart,
  Shield
} from "lucide-react"

export default function Abouthomepage() {
  const values = [
    {
      icon: Shield,
      title: "Discretion & Privacy",
      description: "Maintaining the highest level of confidentiality for high-profile clients, ensuring all transactions are handled with complete discretion."
    },
    {
      icon: Heart,
      title: "White-Glove Service",
      description: "Providing personalized, concierge-level service that anticipates every need throughout the luxury home buying or selling process."
    },
    {
      icon: Award,
      title: "Market Excellence",
      description: "Delivering exceptional results through deep market knowledge, strategic pricing, and exclusive access to Beverly Hills' finest properties."
    },
    {
      icon: TrendingUp,
      title: "Investment Expertise",
      description: "Guiding clients toward properties that not only meet lifestyle needs but also represent sound long-term investment opportunities."
    }
  ]

  const stats = [
    { value: "2008", label: "Established", icon: Award },
    { value: "$500M+", label: "Luxury Sales", icon: DollarSign },
    { value: "98%", label: "Client Satisfaction", icon: Star },
    { value: "150+", label: "Luxury Homes Sold", icon: Home }
  ]

  const credentials = [
    {
      name: "Amanda Foster",
      role: "Luxury Real Estate Specialist",
      image: "AF",
      bio: "Licensed California Realtor specializing in Beverly Hills luxury properties since 2008."
    },
    {
      name: "Michael Sterling",
      role: "Investment Advisor", 
      image: "MS",
      bio: "Former Goldman Sachs analyst providing investment guidance for luxury real estate."
    },
    {
      name: "Isabella Chen",
      role: "Client Relations Director",
      image: "IC",
      bio: "Ensuring seamless transactions and exceptional service for our distinguished clientele."
    },
    {
      name: "Robert Hayes",
      role: "Market Research Analyst",
      image: "RH",
      bio: "Providing comprehensive market analysis and pricing strategies for luxury properties."
    }
  ]

  return (
    <section className="py-24 bg-gradient-to-b from-background to-slate-50/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2 border-emerald-600/20 text-emerald-700">
            About Amanda Foster
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Beverly Hills Luxury
            <span className="block bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent">
              Real Estate Expert
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            With over 15 years of experience in Beverly Hills luxury real estate, Amanda Foster 
            has established herself as the trusted advisor for high-net-worth individuals seeking 
            exceptional properties and unparalleled service.
          </p>
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="space-y-6">
            <h3 className="text-2xl font-bold">Our Legacy</h3>
            <div className="space-y-4 text-muted-foreground">
              <p>
                Founded in 2008, Amanda Foster Luxury Homes emerged from a vision to redefine 
                luxury real estate service in Beverly Hills. We recognized that discerning clients 
                deserved more than traditional real estate transactions.
              </p>
              <p>
                Our approach combines deep market expertise with white-glove service, ensuring 
                every client receives the attention and results they expect when dealing with 
                multi-million dollar properties.
              </p>
              <p>
                Today, we're proud to have facilitated over $500 million in luxury property 
                transactions, serving celebrities, executives, and international investors 
                seeking Beverly Hills' most prestigious addresses.
              </p>
            </div>
            <Button className="group bg-emerald-600 hover:bg-emerald-700">
              View Our Success Stories
              <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>
          
          <div className="relative">
            <Card className="border-border/50 overflow-hidden">
              <CardContent className="p-0">
                <div className="aspect-video bg-gradient-to-br from-emerald-600/20 via-background to-blue-600/20 flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <div className="size-16 mx-auto rounded-full bg-emerald-600/20 flex items-center justify-center">
                      <Quote className="size-8 text-emerald-600" />
                    </div>
                    <blockquote className="text-lg font-medium max-w-sm">
                      "Luxury isn't just about price—it's about providing an experience that exceeds every expectation."
                    </blockquote>
                    <cite className="text-sm text-muted-foreground">- Amanda Foster, Founder</cite>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <Card key={index} className="text-center border-border/50 hover:border-emerald-600/20 transition-colors">
                <CardContent className="p-6">
                  <div className="size-12 mx-auto mb-4 rounded-full bg-emerald-600/10 flex items-center justify-center">
                    <Icon className="size-6 text-emerald-600" />
                  </div>
                  <div className="text-3xl font-bold mb-2">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Values */}
        <div className="mb-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h3 className="text-3xl font-bold mb-4">Our Commitment</h3>
            <p className="text-muted-foreground">
              The principles that guide our approach to luxury real estate and client service.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <Card key={index} className="border-border/50 hover:border-emerald-600/20 transition-all duration-300 group">
                  <CardContent className="p-8">
                    <div className="flex items-start gap-4">
                      <div className="size-12 rounded-xl bg-emerald-600/10 flex items-center justify-center group-hover:bg-emerald-600/20 transition-colors">
                        <Icon className="size-6 text-emerald-600" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-xl font-semibold mb-3">{value.title}</h4>
                        <p className="text-muted-foreground leading-relaxed">
                          {value.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>

        {/* Team */}
        <div className="text-center">
          <div className="max-w-2xl mx-auto mb-12">
            <h3 className="text-3xl font-bold mb-4">Meet Our Team</h3>
            <p className="text-muted-foreground">
              Experienced professionals dedicated to delivering exceptional results in luxury real estate.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {credentials.map((member, index) => (
              <Card key={index} className="border-border/50 hover:border-emerald-600/20 transition-all duration-300 group">
                <CardContent className="p-6 text-center">
                  <div className="size-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-emerald-600 to-blue-600 flex items-center justify-center text-white font-bold text-xl">
                    {member.image}
                  </div>
                  <h4 className="font-semibold mb-1">{member.name}</h4>
                  <p className="text-sm text-emerald-600 mb-3">{member.role}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {member.bio}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="flex justify-center">
            <Button variant="outline" className="group border-blue-600 text-blue-600 hover:bg-blue-50">
              View Professional Credentials
              <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>
        </div>

        {/* Testimonial */}
        <div className="mt-20">
          <Card className="border-emerald-600/20 bg-gradient-to-br from-emerald-600/5 to-blue-600/5">
            <CardContent className="p-8 lg:p-12 text-center">
              <div className="flex justify-center mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="size-5 text-yellow-500 fill-current" />
                ))}
              </div>
              <blockquote className="text-xl lg:text-2xl font-medium mb-6 max-w-3xl mx-auto">
                "Amanda's expertise in Beverly Hills luxury real estate is unmatched. She sold our $15M estate 
                in just 30 days, handling every detail with complete professionalism and discretion."
              </blockquote>
              <div className="flex items-center justify-center gap-4">
                <div className="size-12 rounded-full bg-gradient-to-br from-emerald-600 to-blue-600 flex items-center justify-center text-white font-bold">
                  RW
                </div>
                <div className="text-left">
                  <div className="font-semibold">Richard Wellington</div>
                  <div className="text-sm text-muted-foreground">Entertainment Executive</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
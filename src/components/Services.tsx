// Services Component
// Generated: 2025-08-25T12:12:31.336Z
// Template: services-c002
// Context: Homepage
// Position: pages.0.sections.2

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { 
  ArrowRight,
  CheckCircle2,
  Star,
  Home,
  TrendingUp,
  Search,
  Shield,
  Handshake,
  Users,
  BarChart3,
  Key
} from "lucide-react"

export default function Services() {
  const services = [
    {
      id: "luxury-home-buying",
      title: "Luxury Home Acquisition",
      description: "Exclusive access to Beverly Hills' most prestigious properties",
      longDescription: "Our luxury home acquisition service provides discerning buyers with exclusive access to Beverly Hills' finest properties, including off-market listings and pocket listings not available to the general public.",
      icon: Home,
      benefits: [
        "Exclusive off-market property access",
        "Private showings and VIP tours",
        "Market analysis and investment guidance",
        "Negotiation expertise for luxury transactions"
      ],
      pricing: "Buyer representation at no cost",
      timeline: "30-90 days typical search",
      featured: true,
      badge: "Most Popular"
    },
    {
      id: "luxury-home-selling",
      title: "Luxury Home Marketing & Sales",
      description: "Strategic marketing for maximum value and discretion",
      longDescription: "Our comprehensive luxury home marketing service combines sophisticated marketing strategies with discretionary service to achieve maximum value for your Beverly Hills property.",
      icon: TrendingUp,
      benefits: [
        "Professional staging and photography",
        "Targeted marketing to qualified buyers",
        "Confidential and discreet transactions",
        "International buyer network access"
      ],
      pricing: "Competitive commission structure",
      timeline: "60-120 days average sale"
    },
    {
      id: "investment-properties",
      title: "Investment Property Advisory",
      description: "Strategic guidance for luxury real estate investments",
      longDescription: "Our investment advisory service helps high-net-worth individuals identify and acquire luxury properties that offer both lifestyle benefits and strong investment potential in the Beverly Hills market.",
      icon: BarChart3,
      benefits: [
        "Market trend analysis and forecasting",
        "ROI projections and investment modeling",
        "Portfolio diversification strategies",
        "Tax advantage consultation"
      ],
      pricing: "Custom advisory fees",
      timeline: "Ongoing relationship",
      badge: "High ROI"
    },
    {
      id: "concierge-services",
      title: "Concierge Real Estate Services",
      description: "White-glove service for seamless transactions",
      longDescription: "Our concierge service handles every aspect of your luxury real estate transaction, from property management coordination to moving services, ensuring a seamless and stress-free experience.",
      icon: Shield,
      benefits: [
        "Transaction coordination and management",
        "Vendor and service provider network",
        "Moving and relocation assistance",
        "Post-sale support and services"
      ],
      pricing: "Included with representation",
      timeline: "Throughout transaction",
      badge: "Premium"
    }
  ]

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2 border-emerald-600/20 text-emerald-700">
            Luxury Real Estate Services
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Comprehensive Solutions for
            <span className="block bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent">
              Beverly Hills Luxury Properties
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Tailored services designed to meet the unique needs of luxury property buyers, sellers, and investors in Beverly Hills' exclusive market
          </p>
        </div>

        {/* Services List */}
        <div className="space-y-8">
          {services.map((service, index) => {
            const Icon = service.icon
            
            return (
              <div key={service.id}>
                <div className={`
                  group relative overflow-hidden rounded-2xl
                  ${service.featured 
                    ? 'border-2 border-emerald-600/20 bg-gradient-to-r from-emerald-600/5 to-transparent p-8' 
                    : 'border border-border/50 p-8 hover:border-emerald-600/20 transition-colors duration-300'
                  }
                `}>
                  {/* Service Content */}
                  <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                    {/* Icon */}
                    <div className="flex-shrink-0">
                      <div className={`
                        size-14 rounded-xl flex items-center justify-center
                        ${service.featured 
                          ? 'bg-emerald-600 text-white' 
                          : 'bg-emerald-600/10 text-emerald-600'
                        }
                      `}>
                        <Icon className="size-7" />
                      </div>
                    </div>
                    
                    {/* Main Content */}
                    <div className="flex-grow space-y-4">
                      {/* Title and Badges */}
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="text-2xl font-semibold">
                          {service.title}
                        </h3>
                        {service.badge && (
                          <Badge variant={service.featured ? "default" : "secondary"} className={service.featured ? "bg-emerald-600" : ""}>
                            {service.badge}
                          </Badge>
                        )}
                        {service.featured && (
                          <div className="flex items-center gap-0.5">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} className="size-4 fill-yellow-500 text-yellow-500" />
                            ))}
                          </div>
                        )}
                      </div>
                      
                      {/* Descriptions */}
                      <p className="text-lg text-muted-foreground">
                        {service.description}
                      </p>
                      
                      {service.longDescription && (
                        <p className="text-muted-foreground">
                          {service.longDescription}
                        </p>
                      )}
                      
                      {/* Benefits Grid */}
                      <div className="grid sm:grid-cols-2 gap-3 pt-2">
                        {service.benefits.map((benefit, idx) => (
                          <div key={idx} className="flex items-start gap-2">
                            <CheckCircle2 className="size-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-muted-foreground">
                              {benefit}
                            </span>
                          </div>
                        ))}
                      </div>
                      
                      {/* Pricing and Timeline */}
                      <div className="flex flex-wrap gap-6 pt-4">
                        {service.pricing && (
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-muted-foreground">Investment:</span>
                            <span className="text-sm font-semibold">
                              {service.pricing}
                            </span>
                          </div>
                        )}
                        {service.timeline && (
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-muted-foreground">Timeline:</span>
                            <span className="text-sm font-semibold">
                              {service.timeline}
                            </span>
                          </div>
                        )}
                      </div>
                      
                      {/* CTA Button */}
                      <div className="pt-4">
                        <Button 
                          variant={service.featured ? "default" : "outline"}
                          className={`group/btn ${service.featured ? "bg-emerald-600 hover:bg-emerald-700" : "border-emerald-600 text-emerald-600 hover:bg-emerald-50"}`}
                        >
                          Schedule Consultation
                          <ArrowRight className="ml-2 size-4 transition-transform group-hover/btn:translate-x-1" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Separator between items */}
                {index < services.length - 1 && (
                  <Separator className="my-8" />
                )}
              </div>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 p-8 rounded-2xl bg-gradient-to-r from-emerald-600/5 to-blue-600/5 text-center border border-emerald-600/20">
          <h3 className="text-2xl font-semibold mb-3">Ready to Explore Beverly Hills Luxury Real Estate?</h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Whether you're buying, selling, or investing, Amanda Foster provides the expertise and discretion you expect for luxury property transactions.
          </p>
          <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700">
            Request Private Consultation
            <ArrowRight className="ml-2 size-4" />
          </Button>
        </div>
      </div>
    </section>
  )
}
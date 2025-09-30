

// app/about/page.tsx
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Users, Award, Truck, Shield, Heart, Star } from "lucide-react"
import Link from "next/link"

export default function AboutPage() {
  const stats = [
    { label: "Happy Customers", value: "50K+", icon: Users },
    { label: "Products Available", value: "1000+", icon: Award },
    { label: "Countries Served", value: "25+", icon: Truck },
    { label: "Years in Business", value: "10+", icon: Shield },
  ]

  const team = [
    {
      name: "Jegan S",
      role: "Founder & CEO",
      bio: "Passionate about creating amazing shopping experiences with a focus on quality and customer satisfaction.",
    },
    {
      name: "Sasidharan A",
      role: "Head of Technology",
      bio: "Leading our technical innovation to build scalable, modern ecommerce solutions.",
    },
    {
      name: "G Prakash",
      role: "Head of Customer Experience",
      bio: "Ensuring every customer interaction exceeds expectations and builds lasting relationships.",
    },
  ]

  const values = [
    {
      icon: Heart,
      title: "Customer First",
      description: "We prioritize our customers' needs and satisfaction in everything we do."
    },
    {
      icon: Star,
      title: "Quality Products",
      description: "We carefully curate our product selection to ensure the highest quality standards."
    },
    {
      icon: Shield,
      title: "Trust & Security",
      description: "Your privacy and security are paramount. We protect your data and transactions."
    },
    {
      icon: Truck,
      title: "Fast Delivery",
      description: "We work with trusted partners to ensure quick and reliable delivery worldwide."
    },
  ]

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary/10 via-accent/5 to-secondary/10">
        <div className="container-custom py-16 md:py-24">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-4">About EcomStore</Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Building the Future of
              <span className="block text-primary">Online Shopping</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              We&apos;re on a mission to make online shopping more accessible, enjoyable, and trustworthy for everyone around the world.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-lg mb-4">
                  <stat.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-3xl font-bold mb-2">{stat.value}</h3>
                <p className="text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 bg-muted/30">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">Our Story</h2>
            <div className="prose prose-lg dark:prose-invert mx-auto">
              <p className="text-muted-foreground leading-relaxed">
                Founded in 2014, EcomStore began as a small startup with a big vision: to create an online shopping platform that puts customers first. What started as a team of three passionate entrepreneurs has grown into a thriving company serving customers worldwide.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We believe that shopping online should be as enjoyable and trustworthy as visiting your favorite local store. That&apos;s why we&apos;ve invested heavily in creating a platform that&apos;s not just functional, but delightful to use.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Today, we&apos;re proud to offer thousands of high-quality products from trusted brands, backed by exceptional customer service and fast, reliable delivery. But we&apos;re just getting started – we have exciting plans for the future that will make online shopping even better.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16">
        <div className="container-custom">
          <h2 className="text-3xl font-bold text-center mb-12">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card key={index} className="text-center">
                <CardContent className="p-6">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mb-4">
                    <value.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">{value.title}</h3>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-muted/30">
        <div className="container-custom">
          <h2 className="text-3xl font-bold text-center mb-12">Meet Our Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {team.map((member, index) => (
              <Card key={index}>
                <CardHeader>
                  <div className="w-20 h-20 bg-gradient-to-br from-primary to-accent rounded-full mx-auto mb-4 flex items-center justify-center text-white font-bold text-2xl">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <CardTitle className="text-center">{member.name}</CardTitle>
                  <p className="text-center text-primary font-medium">{member.role}</p>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground text-center">{member.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="container-custom">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Start Shopping?</h2>
            <p className="text-muted-foreground mb-8">
              Discover thousands of amazing products with fast shipping and excellent customer service.
            </p>
            <Button size="lg" asChild>
              <Link href="/dashboard">
                Explore Products
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
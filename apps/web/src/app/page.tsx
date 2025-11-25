import Link from 'next/link'
import { Car, Heart, Home, ArrowRight, Zap, Shield, TrendingUp } from 'lucide-react'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="container mx-auto px-4 py-6">
        <nav className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="h-8 w-8 text-blue-600" />
            <span className="text-2xl font-bold text-gray-900">InsurTech360</span>
          </div>
          <div className="hidden md:flex items-center gap-6">
            <Link href="/claims" className="text-gray-600 hover:text-gray-900">
              Claims
            </Link>
            <Link href="/life" className="text-gray-600 hover:text-gray-900">
              Life
            </Link>
            <Link href="/property" className="text-gray-600 hover:text-gray-900">
              Property
            </Link>
            <Link href="/login" className="text-gray-600 hover:text-gray-900">
              Login
            </Link>
            <Link
              href="/signup"
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              Get Started
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Insurance That{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
              Predicts, Prevents & Protects
            </span>
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            AI-powered platform combining instant claims, dynamic premiums, and IoT prevention.
            Get covered in minutes, get paid in seconds.
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              href="/signup"
              className="px-8 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-semibold flex items-center gap-2"
            >
              Start Free Trial
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              href="/demo"
              className="px-8 py-4 bg-white text-gray-900 rounded-lg border-2 border-gray-200 hover:border-gray-300 transition font-semibold"
            >
              Watch Demo
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto mt-20">
          <div className="text-center">
            <div className="text-4xl font-bold text-blue-600 mb-2">15 min</div>
            <div className="text-gray-600">Average claim settlement</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-purple-600 mb-2">40%</div>
            <div className="text-gray-600">Lower premiums possible</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-green-600 mb-2">92%</div>
            <div className="text-gray-600">Customer satisfaction</div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 py-20">
        <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
          Three Revolutionary Solutions, One Platform
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Fast-Track AI Claims */}
          <Link href="/claims" className="group">
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition border border-gray-100 h-full">
              <div className="bg-blue-100 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-600 transition">
                <Car className="h-8 w-8 text-blue-600 group-hover:text-white transition" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Fast-Track AI Claims
              </h3>
              <p className="text-gray-600 mb-6">
                Upload video of car damage. AI analyzes and approves claims in under 15 minutes.
                Get paid instantly or book repair within the hour.
              </p>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Zap className="h-4 w-4 text-yellow-500" />
                  Instant damage assessment
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Zap className="h-4 w-4 text-yellow-500" />
                  Auto-approval up to €3,000
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Zap className="h-4 w-4 text-yellow-500" />
                  Same-day repair booking
                </div>
              </div>
              <div className="mt-6 text-blue-600 font-semibold flex items-center gap-2 group-hover:gap-3 transition-all">
                Learn more
                <ArrowRight className="h-5 w-5" />
              </div>
            </div>
          </Link>

          {/* Dynamic Policy Coach */}
          <Link href="/life" className="group">
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition border border-gray-100 h-full">
              <div className="bg-purple-100 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:bg-purple-600 transition">
                <Heart className="h-8 w-8 text-purple-600 group-hover:text-white transition" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Dynamic Policy Coach
              </h3>
              <p className="text-gray-600 mb-6">
                Connect your wearable. Your life insurance premium adjusts monthly based on your
                health metrics. Get rewarded for living well.
              </p>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <TrendingUp className="h-4 w-4 text-green-500" />
                  Daily Life Score tracking
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <TrendingUp className="h-4 w-4 text-green-500" />
                  Up to 30% premium savings
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <TrendingUp className="h-4 w-4 text-green-500" />
                  Personalized health coaching
                </div>
              </div>
              <div className="mt-6 text-purple-600 font-semibold flex items-center gap-2 group-hover:gap-3 transition-all">
                Learn more
                <ArrowRight className="h-5 w-5" />
              </div>
            </div>
          </Link>

          {/* IoT Preventive Coverage */}
          <Link href="/property" className="group">
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition border border-gray-100 h-full">
              <div className="bg-green-100 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:bg-green-600 transition">
                <Home className="h-8 w-8 text-green-600 group-hover:text-white transition" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                IoT Preventive Coverage
              </h3>
              <p className="text-gray-600 mb-6">
                Smart home sensors detect risks before damage occurs. We send technicians
                proactively. Prevention beats claims every time.
              </p>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Shield className="h-4 w-4 text-blue-500" />
                  24/7 smart monitoring
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Shield className="h-4 w-4 text-blue-500" />
                  Instant risk alerts
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Shield className="h-4 w-4 text-blue-500" />
                  15% discount with sensors
                </div>
              </div>
              <div className="mt-6 text-green-600 font-semibold flex items-center gap-2 group-hover:gap-3 transition-all">
                Learn more
                <ArrowRight className="h-5 w-5" />
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-12 text-center text-white">
          <h2 className="text-4xl font-bold mb-4">Ready to Experience the Future?</h2>
          <p className="text-xl mb-8 text-blue-100">
            Join thousands who've already switched to intelligent insurance
          </p>
          <Link
            href="/signup"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-blue-600 rounded-lg hover:bg-gray-100 transition font-semibold"
          >
            Get Started Free
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="container mx-auto px-4 py-12 border-t border-gray-200">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Shield className="h-6 w-6 text-blue-600" />
              <span className="text-xl font-bold text-gray-900">InsurTech360</span>
            </div>
            <p className="text-gray-600 text-sm">
              Revolutionary insurance powered by AI, IoT, and real-time data.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Products</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>
                <Link href="/claims" className="hover:text-gray-900">
                  Auto Claims
                </Link>
              </li>
              <li>
                <Link href="/life" className="hover:text-gray-900">
                  Life Insurance
                </Link>
              </li>
              <li>
                <Link href="/property" className="hover:text-gray-900">
                  Property Coverage
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>
                <Link href="/about" className="hover:text-gray-900">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/careers" className="hover:text-gray-900">
                  Careers
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-gray-900">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>
                <Link href="/privacy" className="hover:text-gray-900">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-gray-900">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-gray-200 text-center text-sm text-gray-600">
          © 2024 InsurTech360. All rights reserved.
        </div>
      </footer>
    </div>
  )
}

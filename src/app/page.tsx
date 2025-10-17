'use client';

import Link from 'next/link';
import { ArrowRight, Users, BarChart3, Shield, Zap, Star, Award, Clock, CheckCircle, TrendingUp, Smartphone, MapPin, Heart, Phone, Mail, Home, Search, ShoppingBag, User, Bell, Filter, Plus, Minus, CreditCard, Package, Truck, Settings, LogOut, Eye, Edit, Trash2, Download, Upload, MessageSquare, HelpCircle, Globe, Target, Activity, PieChart, LineChart, ShoppingCart, ThumbsUp, ThumbsDown, Flag, Shield as ShieldIcon, Zap as ZapIcon, Globe as GlobeIcon, Smartphone as SmartphoneIcon, Monitor, Headphones, Award as AwardIcon } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function HomePage() {
  const [showMobilePreview, setShowMobilePreview] = useState(false);
  const [mobileStep, setMobileStep] = useState('home');

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md border-b border-gray-100 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                  CareEase
                </h1>
              </div>
            </div>
            <div className="flex space-x-8">
              <Link 
                href="/vendor" 
                className="text-gray-600 hover:text-green-600 transition-colors duration-200 font-medium"
              >
                For Vendors
              </Link>
              <Link 
                href="/vendor" 
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-green-50 to-purple-50 min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <div className="mb-8">
              <h1 className="text-6xl md:text-8xl font-bold text-gray-900 mb-6 leading-tight">
                Laundry Service
                <span className="block bg-gradient-to-r from-blue-600 via-green-600 to-purple-600 bg-clip-text text-transparent">
                  Reimagined
                </span>
              </h1>
            </div>
            <div className="mb-12">
              <p className="text-2xl text-gray-600 mb-8 max-w-4xl mx-auto leading-relaxed">
                The Uber Eats of laundry services. Connect customers with professional laundry vendors 
                across Australia for a seamless, premium experience that's revolutionizing the industry.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link
                href="/vendor"
                className="group inline-flex items-center px-10 py-5 bg-gradient-to-r from-green-600 to-blue-600 text-white font-semibold rounded-2xl hover:from-green-700 hover:to-blue-700 transition-all duration-300 shadow-2xl hover:shadow-3xl transform hover:scale-105"
              >
                Start Your Business
                <ArrowRight className="ml-3 h-6 w-6 group-hover:translate-x-1 transition-transform" />
              </Link>
              <button 
                onClick={() => setShowMobilePreview(true)}
                className="group inline-flex items-center px-10 py-5 bg-white/80 backdrop-blur-sm text-gray-700 font-semibold rounded-2xl hover:bg-white transition-all duration-300 shadow-xl hover:shadow-2xl border border-gray-200"
              >
                <Smartphone className="mr-3 h-6 w-6 group-hover:scale-110 transition-transform" />
                Download App
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-green-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-4xl md:text-5xl font-bold">500+</div>
              <div className="text-blue-100">Active Vendors</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl md:text-5xl font-bold">50K+</div>
              <div className="text-blue-100">Happy Customers</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl md:text-5xl font-bold">1M+</div>
              <div className="text-blue-100">Orders Completed</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl md:text-5xl font-bold">4.9★</div>
              <div className="text-blue-100">Average Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-bold text-gray-900 mb-6">
              Why Choose CareEase?
            </h2>
            <p className="text-2xl text-gray-600 max-w-3xl mx-auto">
              The most comprehensive platform for laundry service businesses in Australia
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
            <div className="group text-center p-8 rounded-3xl bg-gradient-to-br from-blue-50 to-blue-100 hover:shadow-2xl transition-all duration-500 transform hover:scale-105">
              <div className="w-20 h-20 bg-gradient-to-r from-blue-600 to-blue-700 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Users className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Vendor Network</h3>
              <p className="text-gray-600 text-lg leading-relaxed">Join Australia's largest network of professional laundry service providers</p>
            </div>
            
            <div className="group text-center p-8 rounded-3xl bg-gradient-to-br from-green-50 to-green-100 hover:shadow-2xl transition-all duration-500 transform hover:scale-105">
              <div className="w-20 h-20 bg-gradient-to-r from-green-600 to-green-700 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <BarChart3 className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Smart Analytics</h3>
              <p className="text-gray-600 text-lg leading-relaxed">Advanced insights to optimize your business performance and growth</p>
            </div>
            
            <div className="group text-center p-8 rounded-3xl bg-gradient-to-br from-purple-50 to-purple-100 hover:shadow-2xl transition-all duration-500 transform hover:scale-105">
              <div className="w-20 h-20 bg-gradient-to-r from-purple-600 to-purple-700 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Shield className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Quality Assurance</h3>
              <p className="text-gray-600 text-lg leading-relaxed">Rigorous quality control ensures customer satisfaction every time</p>
            </div>
            
            <div className="group text-center p-8 rounded-3xl bg-gradient-to-br from-orange-50 to-orange-100 hover:shadow-2xl transition-all duration-500 transform hover:scale-105">
              <div className="w-20 h-20 bg-gradient-to-r from-orange-600 to-orange-700 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Zap className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Real-time Tracking</h3>
              <p className="text-gray-600 text-lg leading-relaxed">Live order updates and seamless communication with customers</p>
            </div>
            
            <div className="group text-center p-8 rounded-3xl bg-gradient-to-br from-pink-50 to-pink-100 hover:shadow-2xl transition-all duration-500 transform hover:scale-105">
              <div className="w-20 h-20 bg-gradient-to-r from-pink-600 to-pink-700 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Award className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Premium Support</h3>
              <p className="text-gray-600 text-lg leading-relaxed">24/7 dedicated support team to help you succeed</p>
            </div>
            
            <div className="group text-center p-8 rounded-3xl bg-gradient-to-br from-indigo-50 to-indigo-100 hover:shadow-2xl transition-all duration-500 transform hover:scale-105">
              <div className="w-20 h-20 bg-gradient-to-r from-indigo-600 to-indigo-700 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <TrendingUp className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Growth Tools</h3>
              <p className="text-gray-600 text-lg leading-relaxed">Marketing tools and features to scale your business</p>
            </div>
          </div>
        </div>
      </section>

      {/* Subscription Plans */}
      <section className="py-32 bg-gradient-to-br from-gray-50 via-blue-50 to-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-bold text-gray-900 mb-6">
              Choose Your Plan
            </h2>
            <p className="text-2xl text-gray-600 max-w-3xl mx-auto">
              Flexible pricing options designed for every business size and need
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="group bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:scale-105 border-2 border-orange-500">
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Zap className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-3xl font-bold text-gray-900 mb-2">One-Time Order</h3>
                <div className="text-5xl font-bold text-orange-600 mb-2">$25<span className="text-xl text-gray-500">/order</span></div>
                <p className="text-gray-600">Try our service with a single order</p>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center text-gray-600">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                  10KG load capacity
                </li>
                <li className="flex items-center text-gray-600">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                  Wash, dry, and fold service
                </li>
                <li className="flex items-center text-gray-600">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                  1 pickup & drop-off
                </li>
                <li className="flex items-center text-gray-600">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                  No subscription required
                </li>
              </ul>
              <button className="w-full py-4 bg-orange-600 text-white rounded-xl hover:bg-orange-700 transition-colors font-semibold">
                Try Now
              </button>
            </div>
            
            <div className="group bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:scale-105">
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Star className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-3xl font-bold text-gray-900 mb-2">Bronze Plan</h3>
                <div className="text-5xl font-bold text-blue-600 mb-2">$49<span className="text-xl text-gray-500">/week</span></div>
                <p className="text-gray-600">Perfect for individuals and small households</p>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center text-gray-600">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                  10KG load capacity
                </li>
                <li className="flex items-center text-gray-600">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                  Wash, dry, and fold service
                </li>
                <li className="flex items-center text-gray-600">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                  1 pickup & drop-off per week
                </li>
                <li className="flex items-center text-gray-600">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                  Basic support
                </li>
              </ul>
              <button className="w-full py-4 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors font-semibold">
                Get Started
              </button>
            </div>
            
            <div className="group bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:scale-105 border-2 border-green-500 relative">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <span className="bg-gradient-to-r from-green-500 to-green-600 text-white px-6 py-2 rounded-full text-sm font-semibold shadow-lg">
                  Most Popular
                </span>
              </div>
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Award className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-3xl font-bold text-gray-900 mb-2">Silver Plan</h3>
                <div className="text-5xl font-bold text-green-600 mb-2">$69<span className="text-xl text-gray-500">/week</span></div>
                <p className="text-gray-600">Most popular choice for families</p>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center text-gray-600">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                  15KG load capacity
                </li>
                <li className="flex items-center text-gray-600">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                  Wash, dry, fold + press
                </li>
                <li className="flex items-center text-gray-600">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                  2 pickups per week
                </li>
                <li className="flex items-center text-gray-600">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                  Priority support
                </li>
              </ul>
              <button className="w-full py-4 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-colors font-semibold">
                Get Started
              </button>
            </div>
            
            <div className="group bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:scale-105">
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Zap className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-3xl font-bold text-gray-900 mb-2">Platinum Plan</h3>
                <div className="text-5xl font-bold text-purple-600 mb-2">$99<span className="text-xl text-gray-500">/week</span></div>
                <p className="text-gray-600">Premium service for busy professionals</p>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center text-gray-600">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                  20KG load capacity
                </li>
                <li className="flex items-center text-gray-600">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                  All services included
                </li>
                <li className="flex items-center text-gray-600">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                  Express delivery
          </li>
                <li className="flex items-center text-gray-600">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                  Premium support
          </li>
              </ul>
              <button className="w-full py-4 bg-purple-600 text-white rounded-xl hover:bg-purple-700 transition-colors font-semibold">
                Get Started
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-bold text-gray-900 mb-6">
              What Our Vendors Say
            </h2>
            <p className="text-2xl text-gray-600 max-w-3xl mx-auto">
              Join thousands of successful laundry service providers across Australia
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-green-500 rounded-full flex items-center justify-center text-white font-bold">
                  SJ
                </div>
                <div className="ml-4">
                  <h4 className="font-semibold text-gray-900">Sarah Johnson</h4>
                  <p className="text-gray-600">Clean Laundry Co.</p>
                </div>
              </div>
              <p className="text-gray-600 mb-4">
                "CareEase has transformed my business. The platform is intuitive and the customer support is outstanding. My revenue has increased by 300% since joining."
              </p>
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-current" />
                ))}
              </div>
            </div>
            
            <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                  MC
                </div>
                <div className="ml-4">
                  <h4 className="font-semibold text-gray-900">Michael Chen</h4>
                  <p className="text-gray-600">Fresh Wash Services</p>
                </div>
              </div>
              <p className="text-gray-600 mb-4">
                "The analytics dashboard helps me understand my business better. I can track performance, manage orders, and grow my customer base efficiently."
              </p>
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-current" />
                ))}
              </div>
            </div>
            
            <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold">
                  DB
                </div>
                <div className="ml-4">
                  <h4 className="font-semibold text-gray-900">David Brown</h4>
                  <p className="text-gray-600">Premium Clean Solutions</p>
                </div>
              </div>
              <p className="text-gray-600 mb-4">
                "The quality control system ensures customer satisfaction. The platform handles everything from order management to payment processing seamlessly."
              </p>
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-current" />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-gradient-to-r from-blue-600 via-green-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-5xl font-bold mb-6">
            Ready to Transform Your Business?
          </h2>
          <p className="text-2xl text-blue-100 mb-12 max-w-3xl mx-auto">
            Join thousands of successful laundry service providers and start growing your business today
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link
              href="/vendor"
              className="group inline-flex items-center px-12 py-6 bg-white text-gray-900 font-bold rounded-2xl hover:bg-gray-100 transition-all duration-300 shadow-2xl hover:shadow-3xl transform hover:scale-105"
            >
              Start Your Journey
              <ArrowRight className="ml-3 h-6 w-6 group-hover:translate-x-1 transition-transform" />
            </Link>
            <button className="group inline-flex items-center px-12 py-6 bg-transparent border-2 border-white text-white font-bold rounded-2xl hover:bg-white hover:text-gray-900 transition-all duration-300">
              <Heart className="mr-3 h-6 w-6 group-hover:scale-110 transition-transform" />
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12">
            <div>
              <h3 className="text-3xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
                CareEase
              </h3>
              <p className="text-gray-400 mb-6 leading-relaxed">
                The future of laundry services in Australia. Connecting customers with professional vendors for a seamless experience.
              </p>
              <div className="flex space-x-4">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center hover:bg-blue-700 transition-colors cursor-pointer">
                  <span className="text-sm font-bold">f</span>
                </div>
                <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center hover:bg-green-700 transition-colors cursor-pointer">
                  <span className="text-sm font-bold">t</span>
                </div>
                <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center hover:bg-purple-700 transition-colors cursor-pointer">
                  <span className="text-sm font-bold">in</span>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-6">For Vendors</h4>
              <ul className="space-y-3">
                <li><Link href="/vendor" className="text-gray-400 hover:text-white transition-colors">Get Started</Link></li>
                <li><Link href="/vendor" className="text-gray-400 hover:text-white transition-colors">Pricing Plans</Link></li>
                <li><Link href="/vendor" className="text-gray-400 hover:text-white transition-colors">Success Stories</Link></li>
                <li><Link href="/vendor" className="text-gray-400 hover:text-white transition-colors">Support Center</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-6">Resources</h4>
              <ul className="space-y-3">
                <li><Link href="#" className="text-gray-400 hover:text-white transition-colors">Help Center</Link></li>
                <li><Link href="#" className="text-gray-400 hover:text-white transition-colors">API Documentation</Link></li>
                <li><Link href="#" className="text-gray-400 hover:text-white transition-colors">Community</Link></li>
                <li><Link href="#" className="text-gray-400 hover:text-white transition-colors">Blog</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-6">Contact</h4>
              <ul className="space-y-3">
                <li className="flex items-center text-gray-400">
                  <MapPin className="h-4 w-4 mr-2" />
                  Sydney, Australia
                </li>
                <li className="flex items-center text-gray-400">
                  <Phone className="h-4 w-4 mr-2" />
                  +61 2 1234 5678
                </li>
                <li className="flex items-center text-gray-400">
                  <Mail className="h-4 w-4 mr-2" />
                  hello@careease.com.au
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-12 pt-8 text-center">
            <p className="text-gray-400">
              © 2024 CareEase. All rights reserved. | Privacy Policy | Terms of Service
            </p>
          </div>
        </div>
      </footer>

      {/* Mobile App Preview Modal */}
      {showMobilePreview && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-hidden">
            {/* Mobile Frame */}
            <div className="bg-gray-900 p-2">
              <div className="bg-white rounded-xl overflow-hidden flex flex-col" style={{ height: '600px' }}>
                {/* Mobile Header */}
                <div className="bg-gradient-to-r from-green-600 to-blue-600 text-white p-4 flex-shrink-0">
                  <div className="flex items-center justify-between">
                    <h1 className="text-lg font-bold">CareEase</h1>
                    <button
                      onClick={() => setShowMobilePreview(false)}
                      className="text-white/80 hover:text-white"
                    >
                      ✕
                    </button>
                  </div>
                </div>

                {/* Mobile Content */}
                <div className="flex-1 overflow-y-auto">
                  {mobileStep === 'home' && (
                    <div className="h-full">
                      {/* Home Screen */}
                      <div className="p-4 bg-gray-50 border-b">
                        <div className="flex items-center justify-between mb-4">
                          <div>
                            <h2 className="text-lg font-semibold text-gray-900">Good morning!</h2>
                            <p className="text-sm text-gray-600">What would you like to order today?</p>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Bell className="h-6 w-6 text-gray-600" />
                            <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                              <User className="h-4 w-4 text-white" />
                            </div>
                          </div>
                        </div>
                        <div className="relative">
                          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                          <input
                            type="text"
                            placeholder="Search for laundry services..."
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                          />
                        </div>
                      </div>
                      
                      <div className="p-4 space-y-4">
                        {/* Quick Actions */}
                        <div className="grid grid-cols-2 gap-3">
                          <button 
                            onClick={() => setMobileStep('vendors')}
                            className="bg-green-50 border border-green-200 rounded-lg p-4 text-left hover:bg-green-100 transition-colors"
                          >
                            <Package className="h-6 w-6 text-green-600 mb-2" />
                            <h3 className="font-medium text-gray-900">Order Now</h3>
                            <p className="text-sm text-gray-600">One-time order</p>
                          </button>
                          <button 
                            onClick={() => setMobileStep('subscription')}
                            className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-left hover:bg-blue-100 transition-colors"
                          >
                            <Star className="h-6 w-6 text-blue-600 mb-2" />
                            <h3 className="font-medium text-gray-900">Subscribe</h3>
                            <p className="text-sm text-gray-600">Weekly plans</p>
                          </button>
                        </div>
                        
                        {/* Recent Orders */}
                        <div>
                          <h3 className="font-medium text-gray-900 mb-3">Recent Orders</h3>
                          <div className="space-y-2">
                            {[
                              { id: '1', vendor: 'Clean Laundry Co.', status: 'Delivered', date: '2 days ago' },
                              { id: '2', vendor: 'Fresh Wash Services', status: 'In Progress', date: '1 week ago' }
                            ].map((order) => (
                              <div key={order.id} className="bg-white border border-gray-200 rounded-lg p-3">
                                <div className="flex items-center justify-between">
                                  <div>
                                    <h4 className="font-medium text-gray-900">{order.vendor}</h4>
                                    <p className="text-sm text-gray-600">{order.date}</p>
                                  </div>
                                  <span className={`px-2 py-1 rounded text-xs font-medium ${
                                    order.status === 'Delivered' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                                  }`}>
                                    {order.status}
                                  </span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                        
                        {/* Nearby Vendors */}
                        <div>
                          <h3 className="font-medium text-gray-900 mb-3">Nearby Vendors</h3>
                          <div className="space-y-2">
                            {[
                              { name: 'Clean Laundry Co.', rating: 4.8, distance: '0.8km', price: '$25' },
                              { name: 'Fresh Wash Services', rating: 4.9, distance: '1.2km', price: '$69/week' }
                            ].map((vendor, index) => (
                              <div key={index} className="bg-white border border-gray-200 rounded-lg p-3">
                                <div className="flex items-center justify-between">
                                  <div>
                                    <h4 className="font-medium text-gray-900">{vendor.name}</h4>
                                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                                      <div className="flex items-center">
                                        <Star className="h-3 w-3 text-yellow-400 fill-current" />
                                        <span className="ml-1">{vendor.rating}</span>
                                      </div>
                                      <span>•</span>
                                      <span>{vendor.distance}</span>
                                    </div>
                                  </div>
                                  <span className="font-semibold text-green-600">{vendor.price}</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {mobileStep === 'login' && (
                    <div className="p-6 space-y-6">
                      <div className="text-center">
                        <h2 className="text-2xl font-bold text-gray-900 mb-2">Welcome Back</h2>
                        <p className="text-gray-600">Sign in to your account</p>
                      </div>
                      
                      <div className="space-y-4">
                        <input
                          type="email"
                          placeholder="Email address"
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        />
                        <input
                          type="password"
                          placeholder="Password"
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        />
                        <button
                          onClick={() => setMobileStep('home')}
                          className="w-full py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-semibold"
                        >
                          Sign In
                        </button>
                      </div>
                      
                      <div className="text-center">
                        <button
                          onClick={() => setMobileStep('signup')}
                          className="text-green-600 hover:text-green-700 font-medium"
                        >
                          Don't have an account? Sign up
                        </button>
                      </div>
                    </div>
                  )}

                  {mobileStep === 'signup' && (
                    <div className="p-6 space-y-6">
                      <div className="text-center">
                        <h2 className="text-2xl font-bold text-gray-900 mb-2">Create Account</h2>
                        <p className="text-gray-600">Join CareEase today</p>
                      </div>
                      
                      <div className="space-y-4">
                        <input
                          type="text"
                          placeholder="Full name"
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        />
                        <input
                          type="email"
                          placeholder="Email address"
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        />
                        <input
                          type="password"
                          placeholder="Password"
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        />
                        <button
                          onClick={() => setMobileStep('home')}
                          className="w-full py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-semibold"
                        >
                          Create Account
                        </button>
                      </div>
                      
                      <div className="text-center">
                        <button
                          onClick={() => setMobileStep('login')}
                          className="text-green-600 hover:text-green-700 font-medium"
                        >
                          Already have an account? Sign in
                        </button>
                      </div>
                    </div>
                  )}

                  {mobileStep === 'map' && (
                    <div className="h-full">
                      <div className="p-4 bg-gray-50 border-b">
                        <div className="flex items-center space-x-2">
                          <MapPin className="h-5 w-5 text-green-600" />
                          <span className="font-medium">Current Location</span>
                        </div>
                        <p className="text-sm text-gray-600 mt-1">Sydney, NSW 2000</p>
                      </div>
                      
                      <div className="h-64 bg-gradient-to-br from-green-100 to-blue-100 flex items-center justify-center">
                        <div className="text-center">
                          <MapPin className="h-16 w-16 text-green-600 mx-auto mb-4" />
                          <p className="text-gray-600 font-medium">Interactive Map</p>
                          <p className="text-sm text-gray-500">Showing nearby vendors</p>
                        </div>
                      </div>
                      
                      <div className="p-4">
                        <button
                          onClick={() => setMobileStep('vendors')}
                          className="w-full py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-semibold"
                        >
                          Find Nearby Vendors
                        </button>
                      </div>
                    </div>
                  )}

                  {mobileStep === 'vendors' && (
                    <div className="h-full">
                      <div className="p-4 bg-gray-50 border-b">
                        <h3 className="font-semibold text-gray-900">Nearby Vendors</h3>
                        <p className="text-sm text-gray-600">5 vendors found within 5km</p>
                      </div>
                      
                      <div className="p-4 space-y-4">
                        {[
                          { name: 'Clean Laundry Co.', rating: 4.8, distance: '0.8km', price: '$49/week' },
                          { name: 'Fresh Wash Services', rating: 4.9, distance: '1.2km', price: '$69/week' },
                          { name: 'Premium Clean Solutions', rating: 4.7, distance: '2.1km', price: '$99/week' },
                          { name: 'Elite Wash & Dry', rating: 4.6, distance: '3.5km', price: '$49/week' },
                          { name: 'Spotless Laundry', rating: 4.5, distance: '4.2km', price: '$69/week' }
                        ].map((vendor, index) => (
                          <div key={index} className="bg-white border border-gray-200 rounded-lg p-4">
                            <div className="flex items-center justify-between mb-2">
                              <h4 className="font-medium text-gray-900">{vendor.name}</h4>
                              <div className="flex items-center">
                                <Star className="h-4 w-4 text-yellow-400 fill-current" />
                                <span className="text-sm text-gray-600 ml-1">{vendor.rating}</span>
                              </div>
                            </div>
                            <div className="flex items-center justify-between text-sm text-gray-600">
                              <span>{vendor.distance}</span>
                              <span className="font-semibold text-green-600">{vendor.price}</span>
                            </div>
                            <button
                              onClick={() => setMobileStep('subscription')}
                              className="w-full mt-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium"
                            >
                              View Details
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {mobileStep === 'subscription' && (
                    <div className="h-full">
                      <div className="p-4 bg-gray-50 border-b">
                        <h3 className="font-semibold text-gray-900">Choose Your Plan</h3>
                        <p className="text-sm text-gray-600">Fresh Wash Services</p>
                      </div>
                      
                      <div className="p-4 space-y-4">
                        <div className="bg-green-50 border-2 border-green-200 rounded-lg p-4">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-semibold text-gray-900">Silver Plan</h4>
                            <span className="bg-green-500 text-white px-2 py-1 rounded text-xs font-semibold">Popular</span>
                          </div>
                          <p className="text-2xl font-bold text-green-600 mb-2">$69<span className="text-sm text-gray-500">/week</span></p>
                          <ul className="text-sm text-gray-600 space-y-1">
                            <li>• 15KG load capacity</li>
                            <li>• 2 pickups per week</li>
                            <li>• Wash, dry, fold + press</li>
                            <li>• Priority support</li>
                          </ul>
                        </div>
                        
                        <div className="bg-white border border-gray-200 rounded-lg p-4">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-semibold text-gray-900">Bronze Plan</h4>
                          </div>
                          <p className="text-2xl font-bold text-blue-600 mb-2">$49<span className="text-sm text-gray-500">/week</span></p>
                          <ul className="text-sm text-gray-600 space-y-1">
                            <li>• 10KG load capacity</li>
                            <li>• 1 pickup per week</li>
                            <li>• Wash, dry, fold</li>
                            <li>• Basic support</li>
                          </ul>
                        </div>
                        
                        <div className="bg-white border border-gray-200 rounded-lg p-4">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-semibold text-gray-900">Platinum Plan</h4>
                          </div>
                          <p className="text-2xl font-bold text-purple-600 mb-2">$99<span className="text-sm text-gray-500">/week</span></p>
                          <ul className="text-sm text-gray-600 space-y-1">
                            <li>• 20KG load capacity</li>
                            <li>• 2 pickups per week</li>
                            <li>• All services included</li>
                            <li>• Express delivery</li>
                          </ul>
                        </div>
                        
                        <button
                          onClick={() => setMobileStep('payment')}
                          className="w-full py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-semibold"
                        >
                          Select Silver Plan
                        </button>
                      </div>
                    </div>
                  )}

                  {mobileStep === 'payment' && (
                    <div className="h-full">
                      <div className="p-4 bg-gray-50 border-b">
                        <h3 className="font-semibold text-gray-900">Payment</h3>
                        <p className="text-sm text-gray-600">Silver Plan - $69/week</p>
                      </div>
                      
                      <div className="p-4 space-y-4">
                        <div className="bg-white border border-gray-200 rounded-lg p-4">
                          <h4 className="font-medium text-gray-900 mb-3">Payment Method</h4>
                          <div className="space-y-3">
                            <div className="flex items-center space-x-3">
                              <input type="radio" name="payment" id="card" defaultChecked />
                              <label htmlFor="card" className="flex items-center">
                                <div className="w-8 h-5 bg-blue-600 rounded mr-2"></div>
                                <span className="text-sm">Credit/Debit Card</span>
                              </label>
                            </div>
                            <div className="flex items-center space-x-3">
                              <input type="radio" name="payment" id="paypal" />
                              <label htmlFor="paypal" className="flex items-center">
                                <div className="w-8 h-5 bg-yellow-400 rounded mr-2"></div>
                                <span className="text-sm">PayPal</span>
                              </label>
                            </div>
                            <div className="flex items-center space-x-3">
                              <input type="radio" name="payment" id="apple" />
                              <label htmlFor="apple" className="flex items-center">
                                <div className="w-8 h-5 bg-black rounded mr-2"></div>
                                <span className="text-sm">Apple Pay</span>
                              </label>
                            </div>
                          </div>
                        </div>
                        
                        <div className="bg-white border border-gray-200 rounded-lg p-4">
                          <h4 className="font-medium text-gray-900 mb-3">Card Details</h4>
                          <div className="space-y-3">
                            <input
                              type="text"
                              placeholder="Card number"
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                            />
                            <div className="grid grid-cols-2 gap-3">
                              <input
                                type="text"
                                placeholder="MM/YY"
                                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                              />
                              <input
                                type="text"
                                placeholder="CVV"
                                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                              />
                            </div>
                          </div>
                        </div>
                        
                        <div className="bg-gray-50 rounded-lg p-4">
                          <div className="flex justify-between text-sm mb-2">
                            <span>Plan:</span>
                            <span>Silver Plan</span>
                          </div>
                          <div className="flex justify-between text-sm mb-2">
                            <span>Weekly:</span>
                            <span>$69.00</span>
                          </div>
                          <div className="flex justify-between text-sm mb-2">
                            <span>Tax:</span>
                            <span>$6.90</span>
                          </div>
                          <div className="border-t pt-2 flex justify-between font-semibold">
                            <span>Total:</span>
                            <span>$75.90</span>
                          </div>
                        </div>
                        
                        <button
                          onClick={() => setMobileStep('order')}
                          className="w-full py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-semibold"
                        >
                          Pay $75.90
                        </button>
                      </div>
                    </div>
                  )}

                  {mobileStep === 'order' && (
                    <div className="h-full">
                      <div className="p-4 bg-gray-50 border-b">
                        <h3 className="font-semibold text-gray-900">Place Order</h3>
                        <p className="text-sm text-gray-600">Silver Plan Active</p>
                      </div>
                      
                      <div className="p-4 space-y-4">
                        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                          <div className="flex items-center mb-2">
                            <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                            <span className="font-medium text-green-800">Subscription Active</span>
                          </div>
                          <p className="text-sm text-green-700">You can now place orders up to 15KG, 2 times per week</p>
                        </div>
                        
                        <div className="bg-white border border-gray-200 rounded-lg p-4">
                          <h4 className="font-medium text-gray-900 mb-3">Order Details</h4>
                          <div className="space-y-3">
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">Pickup Address</label>
                              <input
                                type="text"
                                placeholder="Enter pickup address"
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">Delivery Address</label>
                              <input
                                type="text"
                                placeholder="Enter delivery address"
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">Estimated Weight</label>
                              <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent">
                                <option>5KG</option>
                                <option>10KG</option>
                                <option>15KG (Max)</option>
                              </select>
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">Services</label>
                              <div className="space-y-2">
                                <label className="flex items-center">
                                  <input type="checkbox" defaultChecked className="mr-2" />
                                  <span className="text-sm">Wash & Dry</span>
                                </label>
                                <label className="flex items-center">
                                  <input type="checkbox" defaultChecked className="mr-2" />
                                  <span className="text-sm">Fold</span>
                                </label>
                                <label className="flex items-center">
                                  <input type="checkbox" className="mr-2" />
                                  <span className="text-sm">Press (2 items included)</span>
                                </label>
                              </div>
                            </div>
                          </div>
                        </div>
                        
                        <div className="bg-gray-50 rounded-lg p-4">
                          <div className="flex justify-between text-sm mb-2">
                            <span>Weight:</span>
                            <span>10KG</span>
                          </div>
                          <div className="flex justify-between text-sm mb-2">
                            <span>Services:</span>
                            <span>Wash, Dry, Fold</span>
                          </div>
                          <div className="flex justify-between text-sm mb-2">
                            <span>Pickup:</span>
                            <span>Tomorrow 10:00 AM</span>
                          </div>
                          <div className="flex justify-between text-sm mb-2">
                            <span>Delivery:</span>
                            <span>Tomorrow 6:00 PM</span>
                          </div>
                          <div className="border-t pt-2 flex justify-between font-semibold">
                            <span>Total:</span>
                            <span className="text-green-600">Included in Plan</span>
                          </div>
                        </div>
                        
                        <button
                          onClick={() => setMobileStep('success')}
                          className="w-full py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-semibold"
                        >
                          Place Order
                        </button>
                      </div>
                    </div>
                  )}

                  {mobileStep === 'success' && (
                    <div className="h-full flex items-center justify-center p-6">
                      <div className="text-center">
                        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                          <CheckCircle className="h-10 w-10 text-green-600" />
                        </div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-2">Order Placed!</h2>
                        <p className="text-gray-600 mb-6">Your laundry will be picked up tomorrow at 10:00 AM</p>
                        <div className="space-y-3">
                          <button
                            onClick={() => setMobileStep('login')}
                            className="w-full py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-semibold"
                          >
                            Track Order
                          </button>
                          <button
                            onClick={() => setShowMobilePreview(false)}
                            className="w-full py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                          >
                            Close Preview
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {mobileStep === 'orders' && (
                    <div className="h-full">
                      <div className="p-4 bg-gray-50 border-b">
                        <h3 className="font-semibold text-gray-900">My Orders</h3>
                        <p className="text-sm text-gray-600">Track your laundry orders</p>
                      </div>
                      
                      <div className="p-4 space-y-4">
                        {[
                          { id: '1', vendor: 'Clean Laundry Co.', status: 'Delivered', date: 'Dec 15, 2024', items: '5 items', total: '$25.00' },
                          { id: '2', vendor: 'Fresh Wash Services', status: 'In Progress', date: 'Dec 12, 2024', items: '8 items', total: '$69.00' },
                          { id: '3', vendor: 'Premium Clean Solutions', status: 'Picked Up', date: 'Dec 10, 2024', items: '12 items', total: '$99.00' }
                        ].map((order) => (
                          <div key={order.id} className="bg-white border border-gray-200 rounded-lg p-4">
                            <div className="flex items-center justify-between mb-2">
                              <h4 className="font-medium text-gray-900">{order.vendor}</h4>
                              <span className={`px-2 py-1 rounded text-xs font-medium ${
                                order.status === 'Delivered' ? 'bg-green-100 text-green-800' : 
                                order.status === 'In Progress' ? 'bg-yellow-100 text-yellow-800' : 
                                'bg-blue-100 text-blue-800'
                              }`}>
                                {order.status}
                              </span>
                            </div>
                            <p className="text-sm text-gray-600 mb-2">{order.date} • {order.items}</p>
                            <div className="flex items-center justify-between">
                              <span className="font-semibold text-gray-900">{order.total}</span>
                              <button className="text-green-600 text-sm font-medium">View Details</button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {mobileStep === 'profile' && (
                    <div className="h-full">
                      <div className="p-4 bg-gray-50 border-b">
                        <h3 className="font-semibold text-gray-900">Profile</h3>
                        <p className="text-sm text-gray-600">Manage your account</p>
                      </div>
                      
                      <div className="p-4 space-y-4">
                        <div className="bg-white border border-gray-200 rounded-lg p-4">
                          <div className="flex items-center space-x-4 mb-4">
                            <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center">
                              <User className="h-8 w-8 text-white" />
                            </div>
                            <div>
                              <h4 className="font-medium text-gray-900">John Doe</h4>
                              <p className="text-sm text-gray-600">john.doe@email.com</p>
                              <p className="text-sm text-gray-600">+61 412 345 678</p>
                            </div>
                          </div>
                          <button className="w-full py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors">
                            Edit Profile
                          </button>
                        </div>
                        
                        <div className="bg-white border border-gray-200 rounded-lg">
                          <div className="p-4 border-b border-gray-100">
                            <h4 className="font-medium text-gray-900">Account Settings</h4>
                          </div>
                          <div className="space-y-0">
                            {[
                              { icon: CreditCard, label: 'Payment Methods', action: 'Manage' },
                              { icon: Bell, label: 'Notifications', action: 'Settings' },
                              { icon: ShieldIcon, label: 'Privacy & Security', action: 'Manage' },
                              { icon: HelpCircle, label: 'Help & Support', action: 'Contact' },
                              { icon: Settings, label: 'App Settings', action: 'Configure' }
                            ].map((item, index) => (
                              <div key={index} className="flex items-center justify-between p-4 border-b border-gray-100 last:border-b-0">
                                <div className="flex items-center space-x-3">
                                  <item.icon className="h-5 w-5 text-gray-600" />
                                  <span className="text-gray-900">{item.label}</span>
                                </div>
                                <span className="text-gray-500 text-sm">{item.action}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                        
                        <button className="w-full py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-semibold flex items-center justify-center space-x-2">
                          <LogOut className="h-4 w-4" />
                          <span>Sign Out</span>
                        </button>
                      </div>
                    </div>
                  )}

                  {mobileStep === 'payment' && (
                    <div className="h-full">
                      <div className="p-4 bg-gray-50 border-b">
                        <h3 className="font-semibold text-gray-900">Payment</h3>
                        <p className="text-sm text-gray-600">Manage your payment methods</p>
                      </div>
                      
                      <div className="p-4 space-y-4">
                        <div className="bg-white border border-gray-200 rounded-lg p-4">
                          <h4 className="font-medium text-gray-900 mb-3">Payment Methods</h4>
                          <div className="space-y-3">
                            <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                              <div className="flex items-center space-x-3">
                                <div className="w-8 h-5 bg-blue-600 rounded"></div>
                                <div>
                                  <p className="font-medium text-gray-900">**** **** **** 1234</p>
                                  <p className="text-sm text-gray-600">Expires 12/26</p>
                                </div>
                              </div>
                              <span className="text-green-600 text-sm font-medium">Default</span>
                            </div>
                            <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                              <div className="flex items-center space-x-3">
                                <div className="w-8 h-5 bg-yellow-400 rounded"></div>
                                <div>
                                  <p className="font-medium text-gray-900">PayPal Account</p>
                                  <p className="text-sm text-gray-600">john.doe@email.com</p>
                                </div>
                              </div>
                            </div>
                          </div>
                          <button className="w-full mt-3 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors">
                            Add Payment Method
                          </button>
                        </div>
                        
                        <div className="bg-white border border-gray-200 rounded-lg p-4">
                          <h4 className="font-medium text-gray-900 mb-3">Billing History</h4>
                          <div className="space-y-2">
                            {[
                              { date: 'Dec 15, 2024', description: 'One-time Order', amount: '$25.00', status: 'Paid' },
                              { date: 'Dec 8, 2024', description: 'Silver Plan', amount: '$69.00', status: 'Paid' },
                              { date: 'Dec 1, 2024', description: 'Silver Plan', amount: '$69.00', status: 'Paid' }
                            ].map((bill, index) => (
                              <div key={index} className="flex items-center justify-between py-2">
                                <div>
                                  <p className="text-sm font-medium text-gray-900">{bill.description}</p>
                                  <p className="text-xs text-gray-600">{bill.date}</p>
                                </div>
                                <div className="text-right">
                                  <p className="text-sm font-medium text-gray-900">{bill.amount}</p>
                                  <p className="text-xs text-green-600">{bill.status}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Bottom Navigation */}
                <div className="bg-white border-t border-gray-200 p-3 flex-shrink-0">
                  <div className="flex items-center justify-around">
                    {[
                      { id: 'home', icon: Home },
                      { id: 'orders', icon: Package },
                      { id: 'payment', icon: CreditCard },
                      { id: 'profile', icon: User }
                    ].map((tab) => (
                      <button
                        key={tab.id}
                        onClick={() => setMobileStep(tab.id)}
                        className={`p-3 rounded-full transition-all duration-200 ${
                          mobileStep === tab.id 
                            ? 'text-green-600 bg-green-100 scale-110' 
                            : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'
                        }`}
                      >
                        <tab.icon className="h-6 w-6" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Icon from '../components/ui/Icon';
import './HomePage.css'; 

const HomePage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [currentFeature, setCurrentFeature] = useState(0);
  const [showDemoVideo, setShowDemoVideo] = useState(false);
  const [hoveredPolicy, setHoveredPolicy] = useState(null);

  const features = [
    {
      icon: 'shield',
      title: 'Comprehensive Coverage',
      description: 'Protect what matters most with our wide range of insurance policies tailored to your needs.',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: 'barChart',
      title: 'Smart Analytics',
      description: 'Get real-time insights and personalized recommendations powered by AI technology.',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: 'clock',
      title: '24/7 Support',
      description: 'Instant help whenever you need it with our AI-powered virtual assistant.',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: 'zap',
      title: 'Instant Claims',
      description: 'File and track claims in minutes with our streamlined digital process.',
      color: 'from-orange-500 to-red-500'
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentFeature((prev) => (prev + 1) % features.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [features.length]);

  const stats = [
    { number: '50K+', label: 'Happy Customers' },
    { number: '99%', label: 'Satisfaction Rate' },
    { number: '24/7', label: 'Support Available' },
    { number: '5min', label: 'Average Claim Processing' }
  ];

  const handleExplorePolicies = () => {
    if (user) {
      navigate('/customer/policies');
    } else {
      navigate('/login', { state: { redirectTo: '/customer/policies' } });
    }
  };

  const handleAccessDashboard = () => {
    if (user) {
      const dashboardPath = user.role === 'admin' ? '/admin' : 
                           user.role === 'agent' ? '/agent' : '/customer';
      navigate(dashboardPath);
    } else {
      navigate('/login', { state: { redirectTo: '/customer' } });
    }
  };

  const handleWatchDemo = () => {
    setShowDemoVideo(true);
  };

  const policyTypes = [
    {
      id: 1,
      name: 'Health Insurance',
      description: 'Comprehensive health coverage for you and your family with premium benefits',
      icon: 'heart',
      features: ['Hospitalization Coverage', 'Doctor Visits', 'Prescription Drugs', 'Emergency Care', 'Dental & Vision'],
      gradient: 'from-green-400 to-blue-500',
      bgGradient: 'from-green-50 to-blue-50',
      price: 'Starting at $49/mo',
      popular: true
    },
    {
      id: 2,
      name: 'Auto Insurance',
      description: 'Complete protection for your vehicle and peace of mind on the road',
      icon: 'car',
      features: ['Collision Coverage', 'Liability Protection', 'Comprehensive', 'Roadside Assistance', 'Rental Car'],
      gradient: 'from-blue-400 to-purple-500',
      bgGradient: 'from-blue-50 to-purple-50',
      price: 'Starting at $29/mo',
      popular: false
    },
    {
      id: 3,
      name: 'Home Insurance',
      description: 'Safeguard your home and belongings from unexpected events and disasters',
      icon: 'home',
      features: ['Property Damage', 'Theft Protection', 'Liability Coverage', 'Natural Disasters', 'Personal Property'],
      gradient: 'from-orange-400 to-red-500',
      bgGradient: 'from-orange-50 to-red-50',
      price: 'Starting at $39/mo',
      popular: true
    },
    {
      id: 4,
      name: 'Life Insurance',
      description: 'Financial security for your loved ones when they need it most',
      icon: 'users',
      features: ['Term Life Insurance', 'Whole Life Plans', 'Family Protection', 'Tax Benefits', 'Cash Value'],
      gradient: 'from-purple-400 to-pink-500',
      bgGradient: 'from-purple-50 to-pink-50',
      price: 'Starting at $25/mo',
      popular: false
    },
    {
      id: 5,
      name: 'Travel Insurance',
      description: 'Comprehensive protection for your journeys near and far worldwide',
      icon: 'globe',
      features: ['Trip Cancellation', 'Medical Emergency', 'Lost Luggage', 'Travel Delay', 'Emergency Evacuation'],
      gradient: 'from-cyan-400 to-blue-500',
      bgGradient: 'from-cyan-50 to-blue-50',
      price: 'Starting at $15/trip',
      popular: true
    },
    {
      id: 6,
      name: 'Business Insurance',
      description: 'Complete coverage for your business needs and growth protection',
      icon: 'briefcase',
      features: ['Property Damage', 'Liability Coverage', 'Business Interruption', 'Workers Comp', 'Cyber Security'],
      gradient: 'from-gray-400 to-blue-500',
      bgGradient: 'from-gray-50 to-blue-50',
      price: 'Starting at $79/mo',
      popular: false
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Demo Video Modal */}
      {showDemoVideo && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
            <div className="flex justify-between items-center p-6 border-b">
              <h3 className="text-2xl font-bold text-gray-900">InsurePro Platform Demo</h3>
              <button 
                onClick={() => setShowDemoVideo(false)}
                className="text-gray-500 hover:text-gray-700 text-2xl"
              >
                ×
              </button>
            </div>
            <div className="p-6">
              <div className="aspect-video bg-gray-200 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <Icon name="play" className="w-16 h-16 text-blue-600 mx-auto mb-4" />
                  <p className="text-gray-600 mb-4">Demo video would play here</p>
                  <div className="text-sm text-gray-500">
                    <p>Terms & Conditions:</p>
                    <ul className="text-left max-w-md mx-auto mt-2 space-y-1">
                      <li>• This is a demonstration of our platform features</li>
                      <li>• Actual features may vary based on your plan</li>
                      <li>• All data shown is simulated for demo purposes</li>
                      <li>• Platform availability subject to service terms</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Navigation Bar */}
      <nav className="fixed w-full bg-white/80 backdrop-blur-md z-50 border-b border-gray-200/50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center space-x-3">
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-2 rounded-xl">
                <Icon name="shield" className="w-8 h-8 text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                InsurePro
              </span>
            </Link>
            
            <div className="flex items-center space-x-6">
              <Link to="/about" className="text-gray-600 hover:text-blue-600 transition-colors font-medium">
                About
              </Link>
              <Link to="/contact" className="text-gray-600 hover:text-blue-600 transition-colors font-medium">
                Contact
              </Link>
              {user ? (
                <button 
                  onClick={handleAccessDashboard}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-full hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  Go to Dashboard
                </button>
              ) : (
                <Link 
                  to="/login"
                  className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-full hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  Get Started
                </Link>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 pb-32 overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-400/10 via-purple-400/10 to-pink-400/10"></div>
        <div className="absolute top-0 left-0 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute top-0 right-0 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
        
        <div className="container mx-auto px-6 text-center relative z-10">
          {/* Animated Badge */}
          <div className="inline-flex items-center space-x-2 bg-white/80 backdrop-blur-md rounded-full px-4 py-2 mb-8 border border-gray-200/50 shadow-sm">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-sm font-medium text-gray-700">Trusted by 50,000+ customers worldwide</span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight">
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Smart Insurance,
            </span>
            <br />
            <span className="text-gray-900">Simplified</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto mb-12 leading-relaxed">
            Find the perfect policy, manage your claims, and secure your future with our 
            <span className="font-semibold text-blue-600"> AI-powered intuitive platform</span> that makes insurance effortless.
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6 mb-16">
            <button 
              onClick={handleExplorePolicies}
              className="group bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-2xl font-semibold text-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-2xl hover:shadow-3xl transform hover:scale-105 flex items-center space-x-3"
            >
              <Icon name="shield" className="w-6 h-6 group-hover:scale-110 transition-transform" />
              <span>Explore Policies</span>
            </button>
            
            <button 
              onClick={handleAccessDashboard}
              className="group bg-white/90 backdrop-blur-md text-gray-900 px-8 py-4 rounded-2xl font-semibold text-lg border border-gray-200/50 hover:border-blue-300 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:scale-105 flex items-center space-x-3"
            >
              <Icon name="logIn" className="w-6 h-6 group-hover:scale-110 transition-transform" />
              <span>{user ? 'Access Dashboard' : 'Get Started Free'}</span>
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-2xl mx-auto">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">{stat.number}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white relative">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Why Choose <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">InsurePro</span>?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We're revolutionizing the insurance experience with cutting-edge technology 
              and customer-centric solutions that put you first.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Animated Feature Showcase */}
            <div className="relative h-96">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-600 rounded-3xl shadow-2xl transform rotate-3"></div>
              <div className="absolute inset-0 bg-white rounded-3xl shadow-2xl transform -rotate-3 flex items-center justify-center p-8">
                <div className="text-center">
                  <div className={`w-20 h-20 bg-gradient-to-r ${features[currentFeature].color} rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg`}>
                    <Icon name={features[currentFeature].icon} className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{features[currentFeature].title}</h3>
                  <p className="text-gray-600">{features[currentFeature].description}</p>
                </div>
              </div>
            </div>

            {/* Features List */}
            <div className="space-y-8">
              {features.map((feature, index) => (
                <div 
                  key={index}
                  className={`flex items-start space-x-4 p-6 rounded-2xl transition-all duration-300 cursor-pointer ${
                    index === currentFeature 
                      ? 'bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-blue-200 transform scale-105' 
                      : 'bg-gray-50 hover:bg-gray-100'
                  }`}
                  onClick={() => setCurrentFeature(index)}
                >
                  <div className={`w-12 h-12 bg-gradient-to-r ${feature.color} rounded-xl flex items-center justify-center flex-shrink-0`}>
                    <Icon name={feature.icon} className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                    <p className="text-gray-600">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Policies Section */}
      <section className="py-20 relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 via-purple-50/50 to-pink-50/50"></div>
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 bg-white/80 backdrop-blur-md rounded-full px-4 py-2 mb-4 border border-gray-200/50 shadow-sm">
              <Icon name="star" className="w-4 h-4 text-yellow-500" />
              <span className="text-sm font-medium text-gray-700">Most Popular Choices</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Our <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Insurance Policies</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover comprehensive coverage options designed to protect every aspect of your life. 
              <span className="font-semibold text-blue-600"> Choose the perfect plan that fits your needs.</span>
            </p>
          </div>

          {/* Policy Categories Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {['All Policies', 'Most Popular', 'Health', 'Auto', 'Home', 'Life', 'Travel', 'Business'].map((category) => (
              <button
                key={category}
                className="px-6 py-3 rounded-full bg-white/80 backdrop-blur-md border border-gray-200/50 text-gray-700 hover:bg-blue-50 hover:border-blue-200 hover:text-blue-600 transition-all duration-300 font-medium shadow-sm hover:shadow-md"
              >
                {category}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {policyTypes.map((policy) => (
              <div 
                key={policy.id} 
                className="group relative"
                onMouseEnter={() => setHoveredPolicy(policy.id)}
                onMouseLeave={() => setHoveredPolicy(null)}
              >
                {/* Popular Badge */}
                {policy.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 z-20">
                    <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-4 py-1 rounded-full text-sm font-semibold shadow-lg flex items-center space-x-1">
                      <Icon name="star" className="w-3 h-3" />
                      <span>Most Popular</span>
                    </div>
                  </div>
                )}

                <div className={`
                  relative bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 
                  transform hover:-translate-y-2 border-2
                  ${hoveredPolicy === policy.id ? 'border-blue-200 scale-105' : 'border-transparent'}
                  ${policy.popular ? 'ring-2 ring-yellow-200' : ''}
                `}>
                  {/* Background Gradient Effect */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${policy.bgGradient} opacity-50 rounded-3xl`}></div>
                  
                  <div className="relative z-10">
                    {/* Icon with Gradient */}
                    <div className={`w-20 h-20 bg-gradient-to-r ${policy.gradient} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                      <Icon name={policy.icon} className="w-10 h-10 text-white" />
                    </div>
                    
                    {/* Policy Title */}
                    <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                      {policy.name}
                    </h3>
                    
                    {/* Description */}
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      {policy.description}
                    </p>

                    {/* Price */}
                    <div className="mb-6">
                      <div className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                        {policy.price}
                      </div>
                      <div className="text-sm text-gray-500">Flexible payment options available</div>
                    </div>

                    {/* Features List */}
                    <ul className="space-y-3 mb-8">
                      {policy.features.map((feature, index) => (
                        <li key={index} className="flex items-center text-gray-700 group-hover:text-gray-800 transition-colors">
                          <div className={`w-6 h-6 bg-gradient-to-r ${policy.gradient} rounded-full flex items-center justify-center mr-3 group-hover:scale-110 transition-transform`}>
                            <Icon name="check" className="w-3 h-3 text-white" />
                          </div>
                          <span className="text-sm font-medium">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Action Button */}
                    <button 
                      onClick={handleExplorePolicies}
                      className={`
                        w-full py-4 rounded-xl font-semibold transition-all duration-300 
                        bg-gradient-to-r from-blue-600 to-purple-600 text-white 
                        hover:from-blue-700 hover:to-purple-700 hover:shadow-lg
                        transform hover:scale-105 flex items-center justify-center space-x-2
                        group-hover:shadow-xl
                      `}
                    >
                      <span>Get Quote</span>
                      <Icon name="arrowRight" className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>

                    {/* Quick Info */}
                    <div className="flex justify-between items-center mt-4 text-xs text-gray-500">
                      <span className="flex items-center space-x-1">
                        <Icon name="clock" className="w-3 h-3" />
                        <span>Instant Approval</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Icon name="shield" className="w-3 h-3" />
                        <span>24/7 Support</span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="text-center mt-16">
            <div className="bg-white/80 backdrop-blur-md rounded-3xl p-8 shadow-xl border border-gray-200/50">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Not sure which policy is right for you?
              </h3>
              <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                Our AI-powered recommendation engine will analyze your needs and suggest the perfect coverage options tailored specifically for you.
              </p>
              <button 
                onClick={handleExplorePolicies}
                className="bg-gradient-to-r from-green-500 to-blue-600 text-white px-8 py-4 rounded-2xl font-semibold hover:from-green-600 hover:to-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                <Icon name="sparkles" className="w-5 h-5 inline mr-2" />
                Get Personalized Recommendation
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="container mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Ready to Secure Your Future?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied customers who trust us with their insurance needs. 
            Get started in under 5 minutes.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6">
            <button 
              onClick={() => navigate(user ? '/customer' : '/register')}
              className="bg-white text-blue-600 px-8 py-4 rounded-2xl font-semibold text-lg hover:bg-gray-100 transition-all duration-300 shadow-2xl hover:shadow-3xl transform hover:scale-105"
            >
              {user ? 'Go to Dashboard' : 'Create Your Account'}
            </button>
            
            <button 
              onClick={handleWatchDemo}
              className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-2xl font-semibold text-lg hover:bg-white/10 transition-all duration-300"
            >
              Watch Demo
            </button>
          </div>

          {/* Trust Badges */}
          <div className="flex justify-center items-center space-x-8 mt-12 opacity-80">
            <div className="text-white text-sm">⭐️⭐️⭐️⭐️⭐️ 4.9/5 Rating</div>
            <div className="w-px h-6 bg-white/50"></div>
            <div className="text-white text-sm">🔒 Bank-Level Security</div>
            <div className="w-px h-6 bg-white/50"></div>
            <div className="text-white text-sm">🚀 Instant Setup</div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-gray-900 text-white">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-3 mb-6 md:mb-0">
              <Icon name="shield" className="w-8 h-8 text-blue-400" />
              <span className="text-2xl font-bold">InsurePro</span>
            </div>
            
            <div className="flex space-x-6">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Contact</a>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center">
            <p className="text-gray-400">
              © 2025 InsurePro. All rights reserved. Built with ❤️ for a secure future.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
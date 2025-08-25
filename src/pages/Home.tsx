import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, TrendingUp, Users, Shield, Zap, Star, ArrowRight } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { sampleProducts, sampleUsers } from '../data/dummyData';

export const Home: React.FC = () => {
  const navigate = useNavigate();
  const featuredProducts = sampleProducts.slice(0, 8);
  const topSellers = sampleUsers.slice(0, 4);

  const handleMessage = (sellerId: string) => {
    navigate('/messages');
  };

  const features = [
    {
      icon: Shield,
      title: 'Verified Sellers',
      description: 'All sellers go through our verification process for your peace of mind',
    },
    {
      icon: Zap,
      title: 'Instant Messaging',
      description: 'Chat directly with sellers to negotiate prices and ask questions',
    },
    {
      icon: TrendingUp,
      title: 'Trending Products',
      description: 'Discover what\'s popular in your area and across the platform',
    },
    {
      icon: Users,
      title: 'Social Commerce',
      description: 'Like, save, and comment on products in a social shopping experience',
    },
  ];

  const stats = [
    { number: '50K+', label: 'Active Users' },
    { number: '100K+', label: 'Products Listed' },
    { number: '4.9', label: 'Average Rating' },
    { number: '24/7', label: 'Support' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-brand-primary via-brand-primary-hover to-blue-700 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 animate-fade-in">
              Social Commerce
              <span className="block text-blue-200">Made Simple</span>
            </h1>
            
            <p className="text-xl sm:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto animate-fade-in">
              Buy, sell, and discover amazing products in a social marketplace where trust and community come first.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in">
              <Link
                to="/feed"
                className="btn-brand bg-white text-brand-primary hover:bg-blue-50 text-lg px-8 py-4 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
              >
                Start Shopping
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
              
              <Link
                to="/search"
                className="btn-ghost text-white border-white hover:bg-white/10 text-lg px-8 py-4"
              >
                <Search className="w-5 h-5 mr-2" />
                Browse Products
              </Link>
            </div>
          </div>
        </div>
        
        {/* Decorative Elements */}
        <div className="absolute top-10 right-10 w-32 h-32 bg-white/10 rounded-full blur-xl" />
        <div className="absolute bottom-10 left-10 w-24 h-24 bg-blue-300/20 rounded-full blur-xl" />
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl lg:text-4xl font-bold text-brand-primary mb-2">
                  {stat.number}
                </div>
                <div className="text-neutral-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-neutral-800 mb-4">
              Why Choose Swaposell?
            </h2>
            <p className="text-xl text-neutral-600 max-w-2xl mx-auto">
              Experience the future of social commerce with features designed to build trust and community.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="card-elevated p-6 text-center group hover:shadow-lg transition-all duration-200">
                  <div className="w-16 h-16 bg-brand-secondary rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-200">
                    <Icon className="w-8 h-8 text-brand-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-neutral-800 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-neutral-600 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-neutral-800 mb-2">
                Trending Products
              </h2>
              <p className="text-neutral-600">
                Discover what's popular in our community right now
              </p>
            </div>
            
            <Link
              to="/feed"
              className="btn-brand flex items-center gap-2"
            >
              View All
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onLike={(id) => console.log('Like', id)}
                onSave={(id) => console.log('Save', id)}
                onMessage={handleMessage}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Top Sellers */}
      <section className="py-16 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-neutral-800 mb-2">
              Top Sellers
            </h2>
            <p className="text-neutral-600">
              Meet our most trusted and active community members
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {topSellers.map((seller) => (
              <div key={seller.id} className="card-elevated p-6 text-center group hover:shadow-lg transition-all duration-200">
                <div className="relative mb-4">
                  <img
                    src={seller.avatar}
                    alt={seller.name}
                    className="w-20 h-20 rounded-full mx-auto object-cover"
                  />
                  {seller.isVerified && (
                    <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-brand-primary text-white rounded-full flex items-center justify-center text-xs">
                      ✓
                    </div>
                  )}
                </div>
                
                <h3 className="font-semibold text-neutral-800 mb-1">{seller.name}</h3>
                <p className="text-sm text-neutral-600 mb-3">@{seller.username}</p>
                
                <div className="flex items-center justify-center gap-1 mb-2">
                  <Star className="w-4 h-4 fill-current text-warning" />
                  <span className="font-semibold text-neutral-800">{seller.trustScore}</span>
                </div>
                
                <p className="text-xs text-neutral-500 mb-4">{seller.totalSales} sales</p>
                
                <Link
                  to={`/profile/${seller.id}`}
                  className="btn-neutral text-sm w-full"
                >
                  View Profile
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-brand-primary to-brand-primary-hover">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            Ready to Start Selling?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Join thousands of sellers who trust Swaposell to grow their business
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/feed"
              className="btn-brand bg-white text-brand-primary hover:bg-blue-50 text-lg px-8 py-4"
            >
              Create Your First Listing
            </Link>
            <Link
              to="/search"
              className="btn-ghost text-white border-white hover:bg-white/10 text-lg px-8 py-4"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-neutral-900 text-neutral-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-brand-primary rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold">S</span>
                </div>
                <span className="text-xl font-bold text-white">Swaposell</span>
              </div>
              <p className="text-neutral-400 mb-4 max-w-md">
                The social marketplace where community and commerce come together. 
                Buy, sell, and discover with confidence.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold text-white mb-4">Company</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Press</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-white mb-4">Support</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Safety</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-neutral-700 mt-8 pt-8 text-center">
            <p className="text-neutral-400 text-sm">
              © 2024 Swaposell. All rights reserved. Made with ❤️ for the community.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

export function Footer() {
  const [email, setEmail] = useState('');

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for subscribing!');
    setEmail('');
  };

  const usefulLinks = [
    'Home',
    'About Us',
    'Services',
    'Portfolio',
    'Expertise',
    'Contact',
  ];

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Instagram, href: '#', label: 'Instagram' },
  ];

  return (
    <footer id="contact" className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mb-12">
          <div className="space-y-4">
            <h3 className="text-2xl md:text-3xl font-bold text-blue-400 mb-4">
              Hexaloop
            </h3>
            <p className="text-gray-300 leading-relaxed">
              A global software company delivering innovative digital solutions to help businesses transform their ideas into successful products.
            </p>
            <div className="flex space-x-4 pt-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center transition transform duration-200 ease-out hover:scale-110 hover:bg-blue-600/95 focus:outline-none focus:ring-2 focus:ring-blue-400"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-4 md:mb-6">Useful Links</h4>
            <ul className="space-y-2 md:space-y-3">
              {usefulLinks.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => {
                      const id = link.toLowerCase().replace(' ', '-');
                      document.getElementById(id === 'home' ? 'home' : id)?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="text-gray-300 hover:text-blue-400 transition transform duration-150 ease-out hover:translate-x-1"
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-4 md:mb-6">Contact Info</h4>
            <ul className="space-y-3 md:space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-blue-400 flex-shrink-0 mt-1" />
                <span className="text-gray-300">
                  Indore, Madhya Pradesh, India
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-blue-400 flex-shrink-0" />
                <a href="tel:+919876543210" className="text-gray-300 hover:text-blue-400 transition-colors">
                  +91 98765 43210
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-blue-400 flex-shrink-0" />
                <a href="mailto:info@hexaloop.com" className="text-gray-300 hover:text-blue-400 transition-colors">
                  info@hexaloop.com
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-4 md:mb-6">Newsletter</h4>
            <p className="text-gray-300 mb-4">
              Subscribe to get the latest updates and offers.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="space-y-3">
              <Input
                type="email"
                placeholder="Your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-400 focus:border-blue-400 transition"
              />
              <Button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition transform duration-150 active:scale-95"
              >
                Subscribe
              </Button>
            </form>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="text-center text-gray-400">
            <p>&copy; {new Date().getFullYear()} Hexaloop. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

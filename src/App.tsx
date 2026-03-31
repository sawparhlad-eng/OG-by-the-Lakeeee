import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Utensils, 
  Clock, 
  MapPin, 
  Phone, 
  Instagram, 
  MessageCircle, 
  Calendar, 
  Users, 
  ChevronRight, 
  Star,
  Menu as MenuIcon,
  X,
  ArrowRight
} from 'lucide-react';

// --- Types ---
interface MenuItem {
  name: string;
  price: string;
  description: string;
  category: 'Starters' | 'Main Course' | 'Pizza & Pasta' | 'Desserts' | 'Mocktails';
  image: string;
}

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'Menu', href: '#menu' },
    { name: 'Ambience', href: '#ambience' },
    { name: 'Book a Table', href: '#booking' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#" className={`text-2xl font-serif font-bold tracking-tighter transition-colors ${isScrolled ? 'text-bali-green' : 'text-white'}`}>
          OG <span className="text-accent italic">by the Lake</span>
        </a>

        {/* Desktop Nav */}
        <div className={`hidden md:flex items-center space-x-8 ${isScrolled ? 'text-bali-green' : 'text-white'}`}>
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="text-sm font-medium hover:text-accent transition-colors">
              {link.name}
            </a>
          ))}
          <a href="#booking" className="btn-primary py-2 px-6 text-sm">Reserve Now</a>
        </div>

        {/* Mobile Toggle */}
        <button className={`md:hidden transition-colors ${isScrolled ? 'text-bali-green' : 'text-white'}`} onClick={() => setIsMobileMenuOpen(true)}>
          <MenuIcon size={24} />
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 bg-bali-green text-bali-sand z-[60] flex flex-col p-8"
          >
            <div className="flex justify-between items-center mb-12">
              <span className="text-2xl font-serif font-bold">OG</span>
              <button onClick={() => setIsMobileMenuOpen(false)}><X size={32} /></button>
            </div>
            <div className="flex flex-col space-y-8 text-3xl font-serif">
              {navLinks.map((link) => (
                <a key={link.name} href={link.href} onClick={() => setIsMobileMenuOpen(false)} className="hover:text-accent transition-colors">
                  {link.name}
                </a>
              ))}
            </div>
            <div className="mt-auto pt-8 border-t border-bali-sand/20">
              <p className="text-sm opacity-60 mb-4">Contact Us</p>
              <p className="text-xl">+91 8444838101</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://scontent.fccu2-3.fna.fbcdn.net/v/t39.30808-6/535109503_122215750700058358_166753588802139369_n.png?_nc_cat=100&ccb=1-7&_nc_sid=2a1932&_nc_ohc=vMaEFzXW5dQQ7kNvwFqHMQ6&_nc_oc=Adovevec9AqC5usaoKZvbzf4LIzi5Uq--uUURZuI-Ahxkw68Kgw3CEfDmOeM82k7BMar8Lrt3fqGMH3_KWjZngO7&_nc_zt=23&_nc_ht=scontent.fccu2-3.fna&_nc_gid=XR1g6tSaFypB40FWEgOwQw&_nc_ss=7a3a8&oh=00_Afw0JLTRin5skZf6H_DYwgT-2mQMGqNNdhkcu2Yu2i7FNg&oe=69D1E9B7" 
          alt="Lakeside Dining" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      <div className="relative z-10 text-center text-white px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block px-4 py-1 bg-accent rounded-full text-xs font-bold uppercase tracking-widest mb-6">
            Kolkata's Premier Lakeside Escape
          </span>
          <h1 className="text-6xl md:text-8xl font-serif mb-6 leading-tight">
            Sip, Savour & <br />
            <span className="italic">Socialize</span>
          </h1>
          <p className="text-lg md:text-xl mb-10 opacity-90 max-w-2xl mx-auto font-light leading-relaxed">
            Experience the serene Bali-themed ambience where North Indian, Chinese, and Italian flavors meet the ripple of the water.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="#booking" className="btn-primary w-full sm:w-auto flex items-center justify-center gap-2">
              Book a Table <ArrowRight size={18} />
            </a>
            <a href="#menu" className="btn-outline border-white text-white hover:bg-white hover:text-bali-green w-full sm:w-auto">
              Explore Menu
            </a>
          </div>
        </motion.div>
      </div>

      {/* Floating Info */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-full max-w-5xl px-6 hidden lg:block">
        <div className="glass-card rounded-2xl p-6 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center text-accent">
              <Star size={24} fill="currentColor" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider opacity-60">Rating</p>
              <p className="font-bold">4.3 (4.2K Reviews)</p>
            </div>
          </div>
          <div className="h-10 w-px bg-bali-green/10" />
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center text-accent">
              <MapPin size={24} />
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider opacity-60">Location</p>
              <p className="font-bold">Topsia, Kolkata</p>
            </div>
          </div>
          <div className="h-10 w-px bg-bali-green/10" />
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center text-accent">
              <Clock size={24} />
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider opacity-60">Hours</p>
              <p className="font-bold">Opens at 3:00 PM</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const MenuSection = () => {
  const menuItems: MenuItem[] = [
    { name: 'Gunpowder Chicken Skewers', price: '₹445', description: 'Spicy, flavorful chicken skewers with a South Indian twist.', category: 'Starters', image: 'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&q=80&w=500' },
    { name: 'Truffle Ravioli', price: '₹695', description: 'Handmade ravioli stuffed with earthy truffles and creamy cheese.', category: 'Pizza & Pasta', image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&q=80&w=500' },
    { name: 'Chicken Ala Kiev', price: '₹595', description: 'Classic breaded chicken breast stuffed with cold garlic butter.', category: 'Main Course', image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&q=80&w=500' },
    { name: 'Mushroom Risotto', price: '₹545', description: 'Creamy Italian rice dish cooked with wild mushrooms and parmesan.', category: 'Main Course', image: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&q=80&w=500' },
    { name: 'Veg Pizza Hawaii', price: '₹495', description: 'Tropical delight with pineapple, bell peppers, and mozzarella.', category: 'Pizza & Pasta', image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=500' },
    { name: 'Chocolate Bomb', price: '₹325', description: 'Decadent chocolate dessert that melts in your mouth.', category: 'Desserts', image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&q=80&w=500' },
  ];

  const [activeCategory, setActiveCategory] = useState<string>('All');
  const categories = ['All', 'Starters', 'Main Course', 'Pizza & Pasta', 'Desserts'];

  const filteredMenu = activeCategory === 'All' 
    ? menuItems 
    : menuItems.filter(item => item.category === activeCategory);

  return (
    <section id="menu" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4">Our Signature Menu</h2>
          <p className="text-bali-green/60 max-w-2xl mx-auto">
            A curated fusion of North Indian, Chinese, and Italian cuisines, crafted with passion and precision.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map(cat => (
            <button 
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${activeCategory === cat ? 'bg-bali-green text-white shadow-lg' : 'bg-bali-sand text-bali-green hover:bg-bali-green/10'}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredMenu.map((item) => (
              <motion.div 
                key={item.name}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="group"
              >
                <div className="relative h-64 rounded-2xl overflow-hidden mb-4 shadow-md">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-bold text-accent">
                    {item.price}
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-1">{item.name}</h3>
                <p className="text-sm text-bali-green/60 line-clamp-2">{item.description}</p>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="text-center mt-16">
          <button className="btn-outline">View Full Menu</button>
        </div>
      </div>
    </section>
  );
};

const BookingForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '2',
    occasion: 'Casual Dining'
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const response = await fetch('https://formspree.io/f/xojpwrej', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setIsSubmitted(true);
        setFormData({ name: '', email: '', phone: '', date: '', time: '', guests: '2', occasion: 'Casual Dining' });
      } else {
        alert('Something went wrong. Please try again or contact us directly.');
      }
    } catch (error) {
      console.error('Submission error:', error);
      alert('Failed to send reservation. Please check your connection.');
    }
  };

  return (
    <section id="booking" className="py-24 bg-bali-sand relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-bali-green/5 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-4xl md:text-6xl mb-6 leading-tight">
            Reserve Your <br />
            <span className="italic text-accent">Lakeside Escape</span>
          </h2>
          <p className="text-lg text-bali-green/70 mb-8 max-w-md">
            Whether it's a romantic sunset date or a lively party with friends, we've got the perfect spot for you.
          </p>
          
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-bali-green text-white flex items-center justify-center shrink-0">
                <Phone size={20} />
              </div>
              <div>
                <p className="font-bold">Call for Private Parties</p>
                <p className="text-bali-green/60">+91 8444838101 | +91 9831006395</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-bali-green text-white flex items-center justify-center shrink-0">
                <MapPin size={20} />
              </div>
              <div>
                <p className="font-bold">Find Us</p>
                <p className="text-bali-green/60">11A, 1J, E Topsia Rd, Kolkata- 700046</p>
              </div>
            </div>
          </div>
        </div>

        <div className="glass-card rounded-3xl p-8 md:p-10 relative">
          {isSubmitted ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-12"
            >
              <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Star size={40} fill="currentColor" />
              </div>
              <h3 className="text-2xl font-bold mb-2">Reservation Received!</h3>
              <p className="text-bali-green/60 mb-8">We'll contact you shortly to confirm your booking.</p>
              <button onClick={() => setIsSubmitted(false)} className="btn-primary">Book Another</button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider opacity-60">Full Name</label>
                  <input 
                    required
                    name="name"
                    type="text" 
                    placeholder="John Doe"
                    className="w-full bg-white border border-bali-green/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent/20 transition-all"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider opacity-60">Phone Number</label>
                  <input 
                    required
                    name="phone"
                    type="tel" 
                    placeholder="+91 98765 43210"
                    className="w-full bg-white border border-bali-green/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent/20 transition-all"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider opacity-60">Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-bali-green/40" size={18} />
                    <input 
                      required
                      name="date"
                      type="date" 
                      className="w-full bg-white border border-bali-green/10 rounded-xl pl-12 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent/20 transition-all"
                      value={formData.date}
                      onChange={(e) => setFormData({...formData, date: e.target.value})}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider opacity-60">Time</label>
                  <div className="relative">
                    <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-bali-green/40" size={18} />
                    <input 
                      required
                      name="time"
                      type="time" 
                      className="w-full bg-white border border-bali-green/10 rounded-xl pl-12 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent/20 transition-all"
                      value={formData.time}
                      onChange={(e) => setFormData({...formData, time: e.target.value})}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider opacity-60">Guests</label>
                  <div className="relative">
                    <Users className="absolute left-4 top-1/2 -translate-y-1/2 text-bali-green/40" size={18} />
                    <select 
                      name="guests"
                      className="w-full bg-white border border-bali-green/10 rounded-xl pl-12 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent/20 transition-all appearance-none"
                      value={formData.guests}
                      onChange={(e) => setFormData({...formData, guests: e.target.value})}
                    >
                      <option>1</option>
                      <option>2</option>
                      <option>4</option>
                      <option>6</option>
                      <option>10+</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider opacity-60">Occasion</label>
                <select 
                  name="occasion"
                  className="w-full bg-white border border-bali-green/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent/20 transition-all appearance-none"
                  value={formData.occasion}
                  onChange={(e) => setFormData({...formData, occasion: e.target.value})}
                >
                  <option>Casual Dining</option>
                  <option>Birthday Party</option>
                  <option>Anniversary</option>
                  <option>Corporate Event</option>
                  <option>Sunset Date</option>
                </select>
              </div>

              <button type="submit" className="btn-primary w-full py-4 text-lg">
                Confirm Reservation
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

const Ambience = () => {
  const images = [
    "https://scontent.fccu2-3.fna.fbcdn.net/v/t39.30808-6/535109503_122215750700058358_166753588802139369_n.png?_nc_cat=100&ccb=1-7&_nc_sid=2a1932&_nc_ohc=vMaEFzXW5dQQ7kNvwFqHMQ6&_nc_oc=Adovevec9AqC5usaoKZvbzf4LIzi5Uq--uUURZuI-Ahxkw68Kgw3CEfDmOeM82k7BMar8Lrt3fqGMH3_KWjZngO7&_nc_zt=23&_nc_ht=scontent.fccu2-3.fna&_nc_gid=XR1g6tSaFypB40FWEgOwQw&_nc_ss=7a3a8&oh=00_Afw0JLTRin5skZf6H_DYwgT-2mQMGqNNdhkcu2Yu2i7FNg&oe=69D1E9B7",
    "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=1000",
    "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=1000",
    "https://images.unsplash.com/photo-1537047902294-62a40c20a6ae?auto=format&fit=crop&q=80&w=1000"
  ];

  return (
    <section id="ambience" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-xl">
            <h2 className="text-4xl md:text-5xl mb-4">Lakeside Serenity</h2>
            <p className="text-bali-green/60">
              Our Bali-themed cafe offers a unique blend of classy indoor atmosphere and breezy outdoor seating, perfect for catching the golden hour.
            </p>
          </div>
          <a href="https://instagram.com/ogbythelake" target="_blank" className="flex items-center gap-2 text-accent font-bold hover:underline">
            Follow us on Instagram <Instagram size={20} />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 h-[600px]">
          <div className="md:col-span-2 h-full rounded-3xl overflow-hidden shadow-lg">
            <img src={images[0]} alt="Ambience 1" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" referrerPolicy="no-referrer" />
          </div>
          <div className="flex flex-col gap-4 h-full">
            <div className="h-1/2 rounded-3xl overflow-hidden shadow-lg">
              <img src={images[1]} alt="Ambience 2" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" referrerPolicy="no-referrer" />
            </div>
            <div className="h-1/2 rounded-3xl overflow-hidden shadow-lg">
              <img src={images[2]} alt="Ambience 3" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" referrerPolicy="no-referrer" />
            </div>
          </div>
          <div className="h-full rounded-3xl overflow-hidden shadow-lg">
            <img src={images[3]} alt="Ambience 4" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" referrerPolicy="no-referrer" />
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-bali-green text-bali-sand pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <h2 className="text-3xl font-serif font-bold mb-6">OG <span className="italic text-accent">by the Lake</span></h2>
            <p className="opacity-60 max-w-sm mb-8">
              Kolkata's ultimate dining escape where every meal is a work of art, crafted with detailed passion and precision.
            </p>
            <div className="flex gap-4">
              <a href="https://instagram.com/ogbythelake" target="_blank" className="w-10 h-10 rounded-full border border-bali-sand/20 flex items-center justify-center hover:bg-accent hover:border-accent transition-all">
                <Instagram size={20} />
              </a>
              <a href="https://wa.me/9123668750" target="_blank" className="w-10 h-10 rounded-full border border-bali-sand/20 flex items-center justify-center hover:bg-accent hover:border-accent transition-all">
                <MessageCircle size={20} />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4 opacity-60 text-sm">
              <li><a href="#" className="hover:text-accent">Home</a></li>
              <li><a href="#menu" className="hover:text-accent">Menu</a></li>
              <li><a href="#ambience" className="hover:text-accent">Ambience</a></li>
              <li><a href="#booking" className="hover:text-accent">Book a Table</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6">Visit Us</h4>
            <ul className="space-y-4 opacity-60 text-sm">
              <li className="flex gap-2">
                <MapPin size={16} className="shrink-0" />
                <span>11A, 1J, E Topsia Rd, Mirania Gardens, Topsia, Kolkata</span>
              </li>
              <li className="flex gap-2">
                <Clock size={16} className="shrink-0" />
                <span>Opens Daily: 3:00 PM - 11:00 PM</span>
              </li>
              <li className="flex gap-2">
                <Phone size={16} className="shrink-0" />
                <span>+91 8444838101</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-bali-sand/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs opacity-40">
          <p>© 2026 OG by the Lake. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const WhatsAppButton = () => {
  return (
    <a 
      href="https://wa.me/9123668750" 
      target="_blank" 
      rel="noopener noreferrer"
      className="fixed bottom-8 right-8 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform active:scale-95 group"
    >
      <MessageCircle size={32} />
      <span className="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-white text-bali-green px-4 py-2 rounded-lg text-sm font-bold shadow-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
        Chat with us on WhatsApp
      </span>
    </a>
  );
};

export default function App() {
  return (
    <div className="antialiased">
      <Navbar />
      <Hero />
      <MenuSection />
      <Ambience />
      <BookingForm />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

import { useState, useEffect } from "react";
import {
  Wheat, Truck, ShieldCheck, Star, Phone, Mail, MapPin,
  ChevronRight, Menu, X, Leaf, Package, Users, Award,
  ArrowRight, CheckCircle, Clock, Globe, 
} from "lucide-react";

const NAV_LINKS = ["Home", "Products", "About", "Services", "Contact"];

const PRODUCTS = [
  { icon: Wheat, label: "Grains & Pulses", desc: "Premium quality wheat, rice, dal, and lentils sourced directly from farms.", color: "bg-amber-50 text-amber-700", tag: "Best Seller" },
  { icon: Leaf, label: "Spices & Masalas", desc: "Authentic Nepali and Indian spices, ground fresh for maximum aroma.", color: "bg-green-50 text-green-700", tag: "Organic" },
  { icon: Package, label: "Packaged Foods", desc: "Branded staples, cooking oils, flour, sugar — bulk and retail packs.", color: "bg-orange-50 text-orange-700", tag: "Wholesale" },
  { icon: Truck, label: "Cold Chain Items", desc: "Dairy, paneer, frozen goods maintained at optimal temperature.", color: "bg-blue-50 text-blue-700", tag: "Fresh" },
];

const STATS = [
  { value: "15+", label: "Years in Business" },
  { value: "2000+", label: "Happy Clients" },
  { value: "500+", label: "Products" },
  { value: "27", label: "Districts Served" },
];

const TESTIMONIALS = [
  { name: "Ramesh Shrestha", role: "Restaurant Owner, Thamel", text: "Krishna Suppliers has been our backbone for 8 years. Never a quality compromise, never a missed delivery.", stars: 5 },
  { name: "Sunita Tamang", role: "Hotel Manager, Pokhara", text: "Best wholesale pricing in the valley. Their spice range is unmatched — guests always notice the difference.", stars: 5 },
  { name: "Bikash Karki", role: "Grocery Chain, Lalitpur", text: "Reliable, prompt, and honest. Exactly what you need in a food supplier. Highly recommended.", stars: 5 },
];

const WHY = [
  { icon: ShieldCheck, title: "Quality Assured", desc: "Every batch tested and certified before dispatch." },
  { icon: Clock, title: "On-Time Delivery", desc: "GPS-tracked fleet ensuring punctual delivery across Nepal." },
  { icon: Globe, title: "Wide Network", desc: "Pan-Nepal reach with 27 districts covered." },
  { icon: Award, title: "Trusted Brand", desc: "15+ years of trust built one delivery at a time." },
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeNav, setActiveNav] = useState("Home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen font-sans bg-white text-gray-900">
      {/* Google Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=DM+Sans:wght@400;500;600&display=swap');
        * { font-family: 'DM Sans', sans-serif; }
        .font-display { font-family: 'Playfair Display', serif; }
        @keyframes fade-up { from { opacity:0; transform:translateY(28px);} to { opacity:1; transform:translateY(0);} }
        @keyframes fade-in { from { opacity:0;} to { opacity:1;} }
        .anim-fade-up { animation: fade-up 0.7s ease both; }
        .anim-fade-up-2 { animation: fade-up 0.7s 0.15s ease both; }
        .anim-fade-up-3 { animation: fade-up 0.7s 0.3s ease both; }
        .anim-fade-in { animation: fade-in 1s ease both; }
        .hero-grain::before { content:''; position:absolute; inset:0; background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E"); opacity:0.4; pointer-events:none; }
        .card-hover { transition: transform 0.22s ease, box-shadow 0.22s ease; }
        .card-hover:hover { transform: translateY(-5px); box-shadow: 0 20px 40px rgba(0,0,0,0.09); }
      `}</style>

      {/* NAVBAR */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? "bg-white/95 backdrop-blur-sm shadow-sm" : "bg-transparent"}`}>
        <div className="max-w-7xl mx-auto px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-orange-500 to-amber-400 flex items-center justify-center">
              <Wheat size={18} className="text-white" />
            </div>
            <span className="font-display text-xl font-bold text-gray-900 tracking-tight">Krishna <span className="text-orange-500">Foods</span></span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map(link => (
              <button key={link} onClick={() => setActiveNav(link)}
                className={`text-sm font-medium transition-colors ${activeNav === link ? "text-orange-500" : "text-gray-600 hover:text-gray-900"}`}>
                {link}
              </button>
            ))}
          </div>
          <div className="hidden md:flex items-center gap-3">
            <a href="tel:+977980000000" className="flex items-center gap-1.5 text-sm text-gray-600 hover:text-orange-500 transition-colors">
              <Phone size={14} /> +977 980-0000000
            </a>
            <button className="bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold px-5 py-2 rounded-full transition-colors">
              Get a Quote
            </button>
          </div>
          <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
        {menuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 px-5 py-4 flex flex-col gap-4">
            {NAV_LINKS.map(link => (
              <button key={link} onClick={() => { setActiveNav(link); setMenuOpen(false); }}
                className="text-left text-sm font-medium text-gray-700 hover:text-orange-500">
                {link}
              </button>
            ))}
            <button className="bg-orange-500 text-white text-sm font-semibold px-5 py-2 rounded-full w-fit">
              Get a Quote
            </button>
          </div>
        )}
      </nav>

      {/* HERO */}
      <section className="relative hero-grain min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-amber-50 via-orange-50 to-white">
        {/* Decorative circles */}
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-orange-100 opacity-60" />
        <div className="absolute bottom-10 -left-16 w-64 h-64 rounded-full bg-amber-100 opacity-50" />
        <div className="absolute top-1/2 right-1/4 w-32 h-32 rounded-full bg-orange-200 opacity-30" />

        <div className="relative max-w-7xl mx-auto px-5 pt-28 pb-20 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="anim-fade-up inline-flex items-center gap-2 bg-orange-100 text-orange-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-6">
              <Leaf size={12} /> Nepal's Trusted Food Supplier Since 2009
            </div>
            <h1 className="anim-fade-up-2 font-display text-5xl md:text-6xl font-bold leading-tight text-gray-900 mb-6">
              Delivering <span className="text-orange-500">Freshness</span> Across Nepal
            </h1>
            <p className="anim-fade-up-3 text-lg text-gray-500 leading-relaxed mb-8 max-w-md">
              From farm to your doorstep — we supply premium grains, spices, dairy, and packaged goods to restaurants, hotels, and retailers nationwide.
            </p>
            <div className="anim-fade-up-3 flex flex-wrap gap-4">
              <button className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-7 py-3.5 rounded-full flex items-center gap-2 transition-all hover:gap-3">
                Explore Products <ArrowRight size={16} />
              </button>
              <button className="border border-gray-200 hover:border-orange-300 text-gray-700 font-semibold px-7 py-3.5 rounded-full transition-colors">
                Contact Us
              </button>
            </div>
            <div className="mt-10 flex items-center gap-6">
              <div className="flex -space-x-2">
                {["S","R","B","K"].map((l, i) => (
                  <div key={i} className={`w-8 h-8 rounded-full border-2 border-white flex items-center justify-center text-xs font-bold text-white ${["bg-orange-400","bg-amber-500","bg-green-500","bg-blue-400"][i]}`}>{l}</div>
                ))}
              </div>
              <span className="text-sm text-gray-500"><span className="font-semibold text-gray-800">2,000+</span> happy clients across Nepal</span>
            </div>
          </div>

          {/* Hero Visual */}
          <div className="anim-fade-in hidden md:flex justify-center items-center relative">
            <div className="relative w-80 h-80">
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-orange-400 to-amber-300 rotate-6 opacity-20" />
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-orange-300 to-amber-200 rotate-3 opacity-30" />
              <div className="relative rounded-3xl bg-white shadow-xl overflow-hidden w-full h-full flex flex-col items-center justify-center p-8">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-orange-500 to-amber-400 flex items-center justify-center mb-4 shadow-lg">
                  <Wheat size={44} className="text-white" />
                </div>
                <p className="font-display text-2xl font-bold text-gray-800 text-center">Krishna Food</p>
                <p className="text-orange-500 font-semibold text-sm">Suppliers Pvt. Ltd.</p>
                <div className="mt-5 grid grid-cols-2 gap-2 w-full">
                  {["Grains","Spices","Dairy","Oils"].map(p => (
                    <div key={p} className="bg-orange-50 rounded-xl py-1.5 text-center text-xs font-semibold text-orange-700">{p}</div>
                  ))}
                </div>
              </div>
            </div>
            {/* Floating badges */}
            <div className="absolute -top-4 -left-6 bg-white rounded-2xl shadow-lg px-4 py-2.5 flex items-center gap-2">
              <ShieldCheck size={16} className="text-green-500" />
              <span className="text-xs font-semibold text-gray-700">FSSAI Certified</span>
            </div>
            <div className="absolute -bottom-4 -right-4 bg-white rounded-2xl shadow-lg px-4 py-2.5 flex items-center gap-2">
              <Truck size={16} className="text-orange-500" />
              <span className="text-xs font-semibold text-gray-700">Pan-Nepal Delivery</span>
            </div>
          </div>
        </div>
      </section>

      {/* STATS BAR */}
      <section className="bg-orange-500 py-10">
        <div className="max-w-5xl mx-auto px-5 grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
          {STATS.map(s => (
            <div key={s.label}>
              <p className="font-display text-4xl font-bold">{s.value}</p>
              <p className="text-orange-100 text-sm mt-1 font-medium">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5">
          <div className="text-center mb-14">
            <span className="text-orange-500 text-sm font-semibold uppercase tracking-widest">What We Offer</span>
            <h2 className="font-display text-4xl font-bold text-gray-900 mt-2">Our Product Range</h2>
            <p className="text-gray-500 mt-3 max-w-lg mx-auto">Sourced from trusted farms, quality-checked, and delivered fresh — catering to every food business need.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PRODUCTS.map(({ icon: Icon, label, desc, color, tag }) => (
              <div key={label} className="card-hover rounded-2xl border border-gray-100 bg-white p-6 group cursor-pointer">
                <div className="flex justify-between items-start mb-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${color}`}>
                    <Icon size={22} />
                  </div>
                  <span className="text-xs font-semibold bg-amber-50 text-amber-700 px-2.5 py-1 rounded-full">{tag}</span>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{label}</h3>
                <p className="text-sm text-gray-500 leading-relaxed mb-4">{desc}</p>
                <div className="flex items-center text-orange-500 text-sm font-semibold gap-1 group-hover:gap-2 transition-all">
                  Learn more <ChevronRight size={14} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-5 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-orange-500 text-sm font-semibold uppercase tracking-widest">Why Choose Us</span>
            <h2 className="font-display text-4xl font-bold text-gray-900 mt-2 mb-6">Built on Trust, <br />Driven by Quality</h2>
            <p className="text-gray-500 leading-relaxed mb-8">
              For over 15 years, Krishna Food Suppliers has been the backbone of food businesses across Nepal. Our commitment to freshness, reliability, and fair pricing keeps our partners coming back.
            </p>
            <ul className="space-y-3">
              {["No compromise on food safety standards","Direct farm partnerships for best pricing","Dedicated account manager for every client","Flexible order quantities for all sizes"].map(p => (
                <li key={p} className="flex items-start gap-3 text-sm text-gray-600">
                  <CheckCircle size={17} className="text-green-500 mt-0.5 flex-shrink-0" />
                  {p}
                </li>
              ))}
            </ul>
            <button className="mt-8 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-7 py-3 rounded-full flex items-center gap-2 transition-all hover:gap-3">
              About Our Story <ArrowRight size={16} />
            </button>
          </div>
          <div className="grid grid-cols-2 gap-5">
            {WHY.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="card-hover bg-white rounded-2xl p-6 border border-gray-100">
                <div className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center mb-4">
                  <Icon size={20} className="text-orange-500" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-1.5">{title}</h4>
                <p className="text-xs text-gray-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5">
          <div className="text-center mb-14">
            <span className="text-orange-500 text-sm font-semibold uppercase tracking-widest">Client Reviews</span>
            <h2 className="font-display text-4xl font-bold text-gray-900 mt-2">What Our Partners Say</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map(({ name, role, text, stars }) => (
              <div key={name} className="card-hover bg-gray-50 rounded-2xl p-7 border border-gray-100">
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: stars }).map((_, i) => (
                    <Star key={i} size={14} className="text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-5 italic">"{text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 font-bold text-sm">
                    {name.split(" ").map(n => n[0]).join("")}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">{name}</p>
                    <p className="text-xs text-gray-400">{role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-orange-500 to-amber-400 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-72 h-72 rounded-full bg-white opacity-5" />
        <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full bg-white opacity-5" />
        <div className="relative max-w-3xl mx-auto px-5 text-center text-white">
          <h2 className="font-display text-4xl font-bold mb-4">Ready to Order in Bulk?</h2>
          <p className="text-orange-100 text-lg mb-8">Get competitive wholesale pricing tailored to your business. Let's talk today.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="bg-white text-orange-600 font-bold px-8 py-3.5 rounded-full hover:bg-orange-50 transition-colors flex items-center gap-2">
              <Phone size={16} /> Call Now
            </button>
            <button className="border-2 border-white text-white font-bold px-8 py-3.5 rounded-full hover:bg-white/10 transition-colors flex items-center gap-2">
              <Mail size={16} /> Email Us
            </button>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 grid md:grid-cols-2 gap-16 items-start">
          <div>
            <span className="text-orange-500 text-sm font-semibold uppercase tracking-widest">Get In Touch</span>
            <h2 className="font-display text-4xl font-bold text-gray-900 mt-2 mb-6">Contact Krishna<br />Food Suppliers</h2>
            <div className="space-y-5">
              {[
                { icon: MapPin, label: "Address", value: "Kalimati, Kathmandu, Bagmati Province, Nepal" },
                { icon: Phone, label: "Phone", value: "+977 980-0000000 / 01-XXXXXXX" },
                { icon: Mail, label: "Email", value: "krishna@foodsuppliers.com.np" },
                { icon: Clock, label: "Hours", value: "Sun – Fri: 7:00 AM – 6:00 PM" },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center flex-shrink-0">
                    <Icon size={18} className="text-orange-500" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 font-medium uppercase tracking-wide">{label}</p>
                    <p className="text-gray-800 font-medium mt-0.5">{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100">
            <h3 className="font-semibold text-gray-900 text-lg mb-6">Send Us a Message</h3>
            <div className="space-y-4">
              {[
                { label: "Your Name", placeholder: "Ramesh Sharma", type: "text" },
                { label: "Business / Company", placeholder: "Hotel Sunrise", type: "text" },
                { label: "Phone Number", placeholder: "+977 98XXXXXXXX", type: "tel" },
                { label: "Email Address", placeholder: "ramesh@example.com", type: "email" },
              ].map(f => (
                <div key={f.label}>
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5 block">{f.label}</label>
                  <input type={f.type} placeholder={f.placeholder}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-800 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-300 bg-white transition" />
                </div>
              ))}
              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5 block">Message / Requirements</label>
                <textarea rows={3} placeholder="We need 500kg of basmati rice and 50kg of turmeric..."
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-800 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-300 bg-white transition resize-none" />
              </div>
              <button className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 rounded-full transition-colors flex items-center justify-center gap-2">
                Send Enquiry <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-900 text-gray-400 py-14">
        <div className="max-w-7xl mx-auto px-5">
          <div className="grid md:grid-cols-4 gap-10 mb-10">
            <div className="col-span-2 md:col-span-1">
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center">
                  <Wheat size={16} className="text-white" />
                </div>
                <span className="font-display text-white font-bold text-lg">Krishna Foods</span>
              </div>
              <p className="text-sm leading-relaxed text-gray-500">
                Nepal's trusted food supplier since 2009 — delivering quality, freshness, and reliability.
              </p>
              {/* <div className="flex gap-3 mt-5">
                {[Facebook, Instagram, Twitter].map((Icon, i) => (
                  <button key={i} className="w-8 h-8 rounded-full bg-gray-800 hover:bg-orange-500 flex items-center justify-center transition-colors">
                    <Icon size={14} className="text-gray-400 hover:text-white" />
                  </button>
                ))}
              </div> */}
            </div>
            {[
              { title: "Products", links: ["Grains & Pulses","Spices & Masalas","Packaged Foods","Dairy & Cold Chain","Cooking Oils"] },
              { title: "Company", links: ["About Us","Our Story","Careers","Quality Standards","Blog"] },
              { title: "Support", links: ["Contact Us","Track Order","Wholesale Enquiry","FAQs","Privacy Policy"] },
            ].map(col => (
              <div key={col.title}>
                <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">{col.title}</h4>
                <ul className="space-y-2.5">
                  {col.links.map(link => (
                    <li key={link}><a href="#" className="text-sm hover:text-orange-400 transition-colors">{link}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-gray-800 pt-6 flex flex-col md:flex-row justify-between items-center gap-3 text-xs">
            <p>© 2024 Krishna Food Suppliers Pvt. Ltd. All rights reserved.</p>
            <p>Made with ❤ in Kathmandu, Nepal</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

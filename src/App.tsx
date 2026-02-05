import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MapPin, Clock, Phone, Star, ChefHat, 
  ShoppingBag, ArrowRight, Menu, X, Instagram, 
  CheckCircle2, Croissant, Cake, Utensils
} from 'lucide-react';

// --- Data ---
const DATA = {
  phone: "+62 812-2224-0242",
  address: "Jl. Babakan Irigasi, Babakan Tarogong, Kec. Bojongloa Kaler, Kota Bandung",
  mapsLink: "https://goo.gl/maps/XYZ", // Placeholder link
  logoUrl: "https://maps.app.goo.gl/6Tp4EhZ75BdU62Cw7" 
};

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
    { name: 'Beranda', href: '#home' },
    { name: 'Tentang Kami', href: '#about' },
    { name: 'Menu Andalan', href: '#menu' },
    { name: 'Layanan', href: '#services' },
    { name: 'Lokasi', href: '#contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'glass-nav py-3' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Logo Section */}
        <a href="#home" className="flex items-center gap-3 group">
          <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-bakery-500 shadow-lg bg-white relative">
            {/* Fallback image logic handled loosely for demo */}
            <img 
              src={DATA.logoUrl} 
              alt="Krisnasari Logo" 
              className="w-full h-full object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).src = "https://placehold.co/100x100/a67c52/FFFFFF?text=KB";
              }}
            />
          </div>
          <div className={`flex flex-col ${isScrolled ? 'text-bakery-800' : 'text-bakery-800 md:text-white'}`}>
            <span className="font-serif text-xl font-bold tracking-wide leading-none">Krisnasari</span>
            <span className="text-xs uppercase tracking-widest opacity-80">Bakery & Cake</span>
          </div>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 items-center">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className={`text-sm font-medium tracking-wide transition-colors hover:text-bakery-500 ${isScrolled ? 'text-bakery-700' : 'text-white'}`}
            >
              {link.name}
            </a>
          ))}
          <a 
            href={`https://wa.me/6281222240242`}
            target="_blank"
            rel="noreferrer"
            className="px-5 py-2 bg-bakery-500 hover:bg-bakery-600 text-white text-sm font-medium rounded-full transition-all shadow-md flex items-center gap-2"
          >
            <Phone size={16} />
            Pesan Sekarang
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-bakery-600"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-bakery-200 overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-bakery-800 font-medium py-2 border-b border-bakery-100"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=2072&auto=format&fit=crop" 
          alt="Bakery Background" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
      </div>

      <div className="container mx-auto px-6 relative z-10 pt-20">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <div className="flex items-center gap-2 mb-4">
            <span className="px-3 py-1 bg-bakery-500/90 text-white text-xs font-bold uppercase tracking-widest rounded-sm backdrop-blur-sm">
              Sejak Dulu
            </span>
            <div className="flex text-yellow-400">
              {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
            </div>
            <span className="text-white/80 text-sm font-medium">4.8/5 Rating Pelanggan</span>
          </div>

          <h1 className="font-serif text-5xl md:text-7xl font-bold text-white leading-tight mb-6">
            Legenda Rasa <br/>
            <span className="text-bakery-500 italic">Autentik Bandung</span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-xl font-light">
            Menghadirkan kehangatan roti segar dan kue premium setiap pagi. 
            Kualitas bahan terjaga, cita rasa tak tergantikan.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#menu" className="px-8 py-4 bg-bakery-500 hover:bg-bakery-600 text-white font-semibold rounded-full transition-all shadow-lg hover:shadow-bakery-500/30 flex items-center justify-center gap-2">
              <ShoppingBag size={20} />
              Lihat Menu
            </a>
            <a href="#about" className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 text-white font-semibold rounded-full transition-all flex items-center justify-center gap-2">
              Tentang Kami
              <ArrowRight size={20} />
            </a>
          </div>
        </motion.div>
      </div>

      {/* Floating Badge */}
      <motion.div 
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-10 right-10 md:right-20 hidden md:block"
      >
        <div className="w-32 h-32 bg-white rounded-full p-2 shadow-2xl flex items-center justify-center relative border-4 border-bakery-100">
          <div className="text-center">
            <span className="block text-3xl font-bold text-bakery-700">600+</span>
            <span className="text-xs text-bakery-500 font-bold uppercase leading-tight">Kg Pisang<br/>Per Hari</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

const Features = () => {
  const features = [
    {
      icon: <Clock className="text-bakery-500" size={32} />,
      title: "Fresh from the Oven",
      desc: "Produksi dimulai sejak 05.30 pagi setiap hari. Perputaran barang cepat menjamin kesegaran produk."
    },
    {
      icon: <ChefHat className="text-bakery-500" size={32} />,
      title: "Bahan Premium",
      desc: "Prinsip Pak Risno: Lebih baik harga naik sedikit daripada mengorbankan kualitas bahan."
    },
    {
      icon: <CheckCircle2 className="text-bakery-500" size={32} />,
      title: "Legendaris & Terpercaya",
      desc: "Reputasi tinggi dengan rating 4.8/5. Menjadi pilihan utama oleh-oleh khas Bandung."
    }
  ];

  return (
    <section className="py-20 bg-white relative">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-10">
          {features.map((f, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              className="p-8 bg-bakery-50 rounded-2xl border border-bakery-100 hover:shadow-xl transition-shadow group"
            >
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm mb-6 group-hover:scale-110 transition-transform">
                {f.icon}
              </div>
              <h3 className="font-serif text-xl font-bold text-bakery-800 mb-3">{f.title}</h3>
              <p className="text-gray-600 leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const AboutSection = () => {
  return (
    <section id="about" className="py-20 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center gap-16">
          <div className="md:w-1/2 relative">
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-bakery-500 rounded-tl-3xl z-0" />
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-bakery-200 rounded-br-3xl z-0" />
            <img 
              src="https://lh3.googleusercontent.com/gps-cs-s/AHVAweovT9RiVN8T76Q6_6o4BIeMD18HiaLRy8h87FESYpooGDnJ3w6T6E-yaF9Jio3nCBD4gl3QAAIJ7q1ygkkLH0cyVlcdVnKKfTws0irdRvwWvhyH99ekQO6EnmeJ77meUwQxiWir=s1360-w1360-h1020-rw" 
              alt="Kitchen Process" 
              className="relative z-10 rounded-xl shadow-2xl w-full object-cover h-[500px]"
            />
            {/* Quote Card */}
            <div className="absolute bottom-10 -left-10 z-20 bg-white p-6 rounded-lg shadow-xl max-w-xs border-l-4 border-bakery-500 hidden lg:block">
              <p className="text-bakery-800 italic font-serif">"Kualitas adalah kunci loyalitas. Kami tidak main-main dengan bahan baku."</p>
              <p className="text-xs font-bold text-bakery-500 mt-2 uppercase tracking-wider">— Filosofi Pak Risno</p>
            </div>
          </div>
          
          <div className="md:w-1/2">
            <span className="text-bakery-500 font-bold tracking-widest uppercase text-sm mb-2 block">Tentang Kami</span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-bakery-900 mb-6">
              Lebih dari Sekadar <br/> Toko Roti
            </h2>
            <p className="text-gray-600 mb-6 text-lg leading-relaxed">
              Krisnasari Bakery bukan sekadar nama, melainkan warisan kuliner di Bojongloa Kaler. Dikenal karena konsistensi rasa, kami bangga menyajikan produk yang diolah dari hati.
            </p>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Mulai dari pisang pilihan yang disortir ketat hingga adonan yang dibuat fresh setiap subuh, setiap gigitan produk kami adalah bukti dedikasi. Meskipun tren berubah, resep klasik kami tetap menjadi primadona.
            </p>
            
            <div className="grid grid-cols-2 gap-6">
              <div>
                <h4 className="font-bold text-2xl text-bakery-700">11+</h4>
                <p className="text-sm text-gray-500">Varian Roti Favorit</p>
              </div>
              <div>
                <h4 className="font-bold text-2xl text-bakery-700">06.00</h4>
                <p className="text-sm text-gray-500">WIB Buka Setiap Hari</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const ProductHighlight = () => {
  return (
    <section className="py-20 bg-bakery-800 text-white relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-bakery-700/50 skew-x-12 transform origin-top-right" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="md:w-1/2 mb-10 md:mb-0">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-yellow-500/20 text-yellow-400 rounded-full mb-6 border border-yellow-500/30">
              <Star size={16} fill="currentColor" />
              <span className="text-xs font-bold uppercase tracking-wider">Best Seller #1</span>
            </div>
            <h2 className="font-serif text-5xl font-bold mb-6 leading-tight">
              Pisang Bolen <br/> <span className="text-bakery-400">Krisnasari</span>
            </h2>
            <p className="text-bakery-100 text-lg mb-8 max-w-md">
              Produk ikonik kami. Mengolah 600kg pisang pilihan setiap hari untuk menghasilkan bolen dengan tekstur berlapis sempurna, renyah di luar, lembut dan manis di dalam.
            </p>
            <ul className="space-y-4 mb-8">
              {['Pisang Pilihan Terbaik', 'Resep Kulit Berlapis Autentik', 'Fresh From The Oven'].map((item, i) => (
                <li key={i} className="flex items-center gap-3">
                  <div className="bg-bakery-500 p-1 rounded-full">
                    <CheckCircle2 size={14} className="text-white" />
                  </div>
                  <span className="font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="md:w-5/12 relative">
             {/* Image Frame */}
            <div className="relative rounded-2xl p-2 border-2 border-bakery-500/30 bg-bakery-900/50 backdrop-blur-sm">
                <img 
                  src="https://lh3.googleusercontent.com/gps-cs-s/AHVAwer1zL7u3xpO--lmRUzQ-BPsBImBilo6Fcumb4Xpiqx478rlVvUp9P7g9DpTzYSCbF1jYe7wGbo--9Vfwa96xatnU21wDELr12NjhYgeup7_beT9Hw-sU-YXwGMHNkf3G8F_U_Ee=s1360-w1360-h1020-rw" 
                  alt="Pisang Bolen Premium" 
                  className="rounded-xl w-full shadow-2xl transform hover:scale-105 transition-transform duration-500"
                />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const MenuSection = () => {
  const categories = [
    {
      title: "Kue Premium",
      items: [
        { name: "Marmer Cake", price: "Rp60.000", desc: "Tekstur lembut, motif cantik, rasa klasik.", img: "https://lh3.googleusercontent.com/gps-cs-s/AHVAweqyziFm0cMZDWmiBU43zSTlpLeuZo6GXdxcvGC3BWIJ_w_siUenB_NQOK3_5xILcAZFgwwAJUkwpem372OreZ9cEtzm3do1h0cZ_9kcJpQxg4v919TMniraHT4xmp6ywUULttEIZw=s1360-w1360-h1020-rw" },
        { name: "Lapis Legit", price: "Premium", desc: "Kaya rempah, lapisan presisi, menggunakan butter pilihan.", img: "https://lh3.googleusercontent.com/gps-cs-s/AHVAwepG8jst2hijpdwUEi2jShjfGTXgE87lsR0UB0iuLzJW9pUZgAeoBVb7x064L15jO2Hv_Lvr0RXgPjgtcReYHHlvckX2HsOy3eN6_o_RRQjEL5AOBXaFGKmGOSnqOP2LBVjmayJEoQ=s1360-w1360-h1020-rw" },
      ]
    },
    {
      title: "Roti & Kudapan",
      items: [
        { name: "Aneka Roti Manis", price: "Best Value", desc: "Lebih dari 11 varian rasa (Coklat, Keju, dll).", img: "https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=800&auto=format&fit=crop" },
        { name: "Brownies Panggang", price: "Custom", desc: "Nyoklat banget, cocok untuk hantaran.", img: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=80&w=800&auto=format&fit=crop" },
      ]
    },
  ];

  return (
    <section id="menu" className="py-24 bg-bakery-50">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-bakery-500 font-bold tracking-widest uppercase text-sm">Pilihan Menu</span>
          <h2 className="font-serif text-4xl font-bold text-bakery-900 mt-2 mb-4">Koleksi Rasa Krisnasari</h2>
          <p className="text-gray-600">Dari jajanan pasar subuh hingga kue tart custom untuk momen spesial Anda.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {categories.map((cat, idx) => (
            <div key={idx}>
              <h3 className="font-serif text-2xl font-bold text-bakery-800 mb-8 flex items-center gap-3 border-b border-bakery-200 pb-4">
                {idx === 0 ? <Cake className="text-bakery-500" /> : <Croissant className="text-bakery-500" />}
                {cat.title}
              </h3>
              <div className="space-y-8">
                {cat.items.map((item, i) => (
                  <motion.div 
                    key={i}
                    whileHover={{ scale: 1.02 }}
                    className="flex gap-4 group bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-all"
                  >
                    <div className="w-24 h-24 flex-shrink-0 overflow-hidden rounded-lg">
                      <img src={item.img} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    </div>
                    <div className="flex-1 flex flex-col justify-center">
                      <div className="flex justify-between items-start mb-1">
                        <h4 className="font-bold text-bakery-800 text-lg">{item.name}</h4>
                        <span className="text-bakery-600 font-bold text-sm bg-bakery-100 px-2 py-1 rounded">{item.price}</span>
                      </div>
                      <p className="text-gray-500 text-sm leading-snug">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Services Box */}
        <div id="services" className="mt-20 bg-white rounded-3xl p-10 shadow-xl border border-bakery-100 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-bakery-400 via-bakery-500 to-bakery-400" />
          <h3 className="font-serif text-3xl font-bold text-bakery-800 mb-8">Layanan Spesial Acara</h3>
          <div className="grid md:grid-cols-3 gap-8 text-left">
            {[
              { title: "Snack Box", desc: "Pilihan kue basah & roti untuk rapat/acara." },
              { title: "Hampers & Oleh-oleh", desc: "Pisang bolen & marmer cake dalam kemasan cantik." },
              { title: "Custom Cakes", desc: "Kue ulang tahun desain sesuai permintaan." }
            ].map((svc, i) => (
              <div key={i} className="flex items-start gap-4">
                <div className="bg-bakery-50 p-3 rounded-full text-bakery-500">
                  <Utensils size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-bakery-800 mb-1">{svc.title}</h4>
                  <p className="text-sm text-gray-600">{svc.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10">
             <a 
                href="https://wa.me/6281222240242"
                className="inline-flex items-center gap-2 px-8 py-3 bg-bakery-800 text-white rounded-full hover:bg-bakery-700 transition-colors font-medium"
             >
               Konsultasi Pesanan Besar
               <ArrowRight size={16} />
             </a>
          </div>
        </div>
      </div>
    </section>
  );
};

const ContactSection = () => {
  return (
    <section id="contact" className="py-0 flex flex-col md:flex-row">
      {/* Map Placeholder */}
      <div className="md:w-1/2 bg-gray-200 min-h-[400px] relative">
         {/* In a real scenario, embed Google Maps iframe here */}
         <img 
            src="https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?q=80&w=1931&auto=format&fit=crop" 
            className="w-full h-full object-cover grayscale opacity-60"
            alt="Map location"
         />
         <div className="absolute inset-0 flex items-center justify-center">
            <a 
              href={DATA.mapsLink} 
              target="_blank" 
              rel="noreferrer"
              className="px-6 py-3 bg-white shadow-xl rounded-full text-bakery-800 font-bold flex items-center gap-2 hover:scale-105 transition-transform"
            >
              <MapPin className="text-bakery-500" />
              Buka di Google Maps
            </a>
         </div>
      </div>

      {/* Info */}
      <div className="md:w-1/2 bg-bakery-900 text-white p-12 md:p-20 flex flex-col justify-center">
        <h2 className="font-serif text-4xl font-bold mb-8">Kunjungi Kami</h2>
        
        <div className="space-y-8">
          <div className="flex gap-4">
            <MapPin className="text-bakery-500 shrink-0 mt-1" />
            <div>
              <h4 className="font-bold text-lg mb-1">Alamat Outlet</h4>
              <p className="text-bakery-200 leading-relaxed">{DATA.address}</p>
            </div>
          </div>
          
          <div className="flex gap-4">
            <Clock className="text-bakery-500 shrink-0 mt-1" />
            <div>
              <h4 className="font-bold text-lg mb-1">Jam Operasional</h4>
              <p className="text-bakery-200">Setiap Hari: 06.00 - 20.00 WIB</p>
              <p className="text-xs text-bakery-400 mt-1">*Produksi dimulai pukul 05.30 untuk stok segar.</p>
            </div>
          </div>

          <div className="flex gap-4">
            <Phone className="text-bakery-500 shrink-0 mt-1" />
            <div>
              <h4 className="font-bold text-lg mb-1">Kontak Pemesanan</h4>
              <p className="text-bakery-200 text-xl font-mono">{DATA.phone}</p>
              <div className="flex gap-2 mt-4">
                <span className="px-3 py-1 bg-green-600/20 text-green-400 text-xs rounded border border-green-600/30">GoFood</span>
                <span className="px-3 py-1 bg-orange-600/20 text-orange-400 text-xs rounded border border-orange-600/30">ShopeeFood</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-bakery-950 text-bakery-300 py-12 border-t border-bakery-900">
      <div className="container mx-auto px-6 text-center">
        <div className="mb-6">
           <span className="font-serif text-2xl font-bold text-white tracking-wide">Krisnasari Bakery</span>
        </div>
        <p className="text-sm opacity-100 max-w-lg mx-auto mb-8">
          Menyajikan roti dan kue berkualitas sejak lama di Bandung. Rasa autentik, bahan premium, harga bersahabat.
        </p>
        <div className="flex justify-center gap-6 mb-8">
          <a href="#" className="hover:text-bakery-500 transition-colors"><Instagram /></a>
          {/* Add other social icons if needed */}
        </div>
        <div className="text-xs text-bakery-500/50">
          &copy; {new Date().getFullYear()} Krisnasari Bakery. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

function App() {
  return (
    <div className="antialiased overflow-x-hidden">
      <Navbar />
      <Hero />
      <Features />
      <AboutSection />
      <ProductHighlight />
      <MenuSection />
      <ContactSection />
      <Footer />
    </div>
  );
}

export default App;
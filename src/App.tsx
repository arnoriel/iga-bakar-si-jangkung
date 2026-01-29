import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Flame, 
  MapPin, 
  Clock, 
  Phone, 
  Instagram, 
  Star, 
  Utensils, 
  ChefHat, 
  Info,
  ArrowRight,
  Menu as MenuIcon,
  X} from 'lucide-react';

// --- Data Constants ---

const MENU_ITEMS = [
  {
    category: "Signature Dishes",
    items: [
      { 
        id: 1,
        name: "Iga Bakar Sapi", 
        price: "Rp 40.000 - Rp 75.000", 
        desc: "Daging sapi presto super empuk, tanpa tulang, disajikan panas mendesis di atas cobek dengan bumbu rahasia manis gurih.", 
        tags: ["Best Seller", "Cobek Panas"],
        image: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=2069&auto=format&fit=crop" 
      },
      { 
        id: 2,
        name: "Iga Bakar Kambing", 
        price: "Rp 40.000 - Rp 75.000", 
        desc: "Iga kambing lembut tanpa bau prengus, dimasak dengan rempah pilihan dan kecap manis spesial.", 
        tags: ["Recommended"],
        image: "https://images.unsplash.com/photo-1603073163308-9654c3fb70b5?q=80&w=2027&auto=format&fit=crop"
      },
      { 
        id: 3,
        name: "Krengsengan", 
        price: "Rp 45.000", 
        desc: "Olahan daging dengan bumbu rempah pekat (petis) dan cabai yang menggugah selera makan.", 
        tags: ["Pedas", "Gurih"],
        image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=2070&auto=format&fit=crop"
      },
    ]
  },
  {
    category: "Kuah & Segar",
    items: [
      { 
        id: 4,
        name: "Tengkleng Sapi/Kambing", 
        price: "Rp 40.000", 
        desc: "Kuah kaldu gurih, asin, dan sedikit creamy dengan susu segar yang menghangatkan tubuh.", 
        tags: ["Creamy", "Hangat"],
        image: "https://images.unsplash.com/photo-1572656631137-7935297eff55?q=80&w=2070&auto=format&fit=crop"
      },
      { 
        id: 5,
        name: "Mie Kocok Special", 
        price: "Rp 35.000", 
        desc: "Mie kocok khas Bandung dengan kikil yang melimpah, tauge segar, dan kuah kaldu sapi bening.", 
        tags: ["Authentic"],
        image: "https://images.unsplash.com/photo-1591814468924-caf88d1232e1?q=80&w=2070&auto=format&fit=crop"
      },
      { 
        id: 6,
        name: "Es Campur Pak Oyen", 
        price: "Rp 18.000", 
        desc: "Pencuci mulut legendaris. Campuran alpukat, kelapa muda, nangka, dan pacar cina dengan susu kental manis.", 
        tags: ["Dessert", "Segar"],
        image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?q=80&w=2727&auto=format&fit=crop"
      },
    ]
  }
];

const BRANCHES = [
  { name: "Pusat Cipaganti", address: "Jl. Cipaganti No.75G, Pasteur" },
  { name: "Paskal Food Market", address: "Paskal Hyper Square" },
  { name: "Yogya Riau Junction", address: "Jl. Riau No. 17" },
  { name: "Lengkong Kecil", address: "Jl. Lengkong Kecil" },
];

// --- Components ---

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-lg py-4' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className={`font-serif text-2xl font-bold tracking-wider ${scrolled ? 'text-jangkung-clay' : 'text-white'}`}>
          SI JANGKUNG
        </div>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 items-center">
          {['Tentang', 'Menu', 'Lokasi', 'Ulasan'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className={`text-sm font-medium hover:text-jangkung-primary transition-colors ${scrolled ? 'text-gray-800' : 'text-gray-200'}`}>
              {item}
            </a>
          ))}
          <a href="#lokasi" className="bg-jangkung-primary hover:bg-orange-700 text-white px-5 py-2 rounded-full text-sm font-medium transition-transform transform hover:scale-105">
            Kunjungi Kami
          </a>
        </div>

        {/* Mobile Toggle */}
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-jangkung-primary">
          {isOpen ? <X /> : <MenuIcon className={scrolled ? 'text-gray-800' : 'text-white'} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-full left-0 w-full bg-white shadow-xl py-6 flex flex-col items-center gap-4"
          >
             {['Tentang', 'Menu', 'Lokasi', 'Ulasan'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setIsOpen(false)} className="text-gray-800 font-medium text-lg">
                {item}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=2069&auto=format&fit=crop" 
          alt="Grilled Ribs Background" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-jangkung-dark"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block py-1 px-3 border border-jangkung-accent text-jangkung-accent text-xs tracking-[0.2em] uppercase mb-4 rounded-full">
            Est. 2005
          </span>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-white font-bold leading-tight mb-6">
            Legenda Iga Bakar<br /> <span className="text-jangkung-primary">Tanpa Tulang</span>
          </h1>
          <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light leading-relaxed">
            Rasakan sensasi daging iga presto super empuk yang disajikan mendesis di atas cobek panas. Ikon kuliner Bandung yang tak terlupakan.
          </p>
          
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <a href="#menu" className="group bg-jangkung-primary hover:bg-orange-700 text-white px-8 py-4 rounded-full font-medium transition-all flex items-center justify-center gap-2">
              Lihat Menu Spesial <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="#lokasi" className="group border border-white/30 hover:bg-white/10 text-white px-8 py-4 rounded-full font-medium transition-all backdrop-blur-sm">
              Lokasi & Jam Buka
            </a>
          </div>
        </motion.div>
      </div>

      {/* Floating Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50"
      >
        <div className="w-px h-16 bg-gradient-to-b from-transparent via-white to-transparent mx-auto"></div>
        <p className="text-[10px] uppercase tracking-widest mt-2">Scroll</p>
      </motion.div>
    </section>
  );
};

const AboutSection = () => {
  return (
    <section id="tentang" className="py-24 bg-jangkung-cream relative">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-jangkung-primary/10 rounded-full z-0"></div>
            <img 
              src="https://images.unsplash.com/photo-1514326640560-7d063ef2aed5?q=80&w=2080&auto=format&fit=crop" 
              alt="Clay pot cooking" 
              className="relative z-10 rounded-2xl shadow-2xl grayscale-[20%] hover:grayscale-0 transition-all duration-500 w-full h-96 object-cover"
            />
            <div className="absolute -bottom-10 -right-10 bg-white p-6 rounded-xl shadow-xl z-20 hidden md:block max-w-xs">
              <p className="font-serif italic text-jangkung-clay text-lg">"Si Jangkung berasal dari postur tubuh pemiliknya yang tinggi."</p>
            </div>
          </motion.div>

          <motion.div
             initial={{ opacity: 0, x: 50 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.6 }}
          >
            <h3 className="text-jangkung-primary font-bold tracking-wider uppercase mb-2">Cerita Kami</h3>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-jangkung-dark mb-6">Lebih dari Sekedar Iga Bakar</h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              Berdiri sejak <strong>2005</strong> di Jalan Cipaganti, Iga Bakar Si Jangkung telah menjadi destinasi wajib bagi pecinta kuliner. Berbeda dengan tempat lain, kami menyajikan iga yang <strong>sudah dipisahkan dari tulangnya</strong>, dipotong dadu, dan ditumis kembali dengan bumbu rahasia (kecap manis, bawang merah, cabai rawit) di atas <strong>cobek tanah liat panas</strong>.
            </p>
            <ul className="space-y-4 mb-8">
              {[
                "Daging Presto Super Empuk",
                "Penyajian Unik Menggunakan Cobek",
                "Perpaduan Rasa Manis, Gurih, & Pedas"
              ].map((item, idx) => (
                <li key={idx} className="flex items-center gap-3 text-gray-700 font-medium">
                  <div className="w-6 h-6 rounded-full bg-jangkung-primary/20 flex items-center justify-center text-jangkung-primary">
                    <Flame size={14} fill="currentColor" />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const MenuSection = () => {
  return (
    <section id="menu" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-jangkung-dark mb-4">Menu Andalan</h2>
          <div className="w-24 h-1 bg-jangkung-primary mx-auto"></div>
          <p className="mt-4 text-gray-500 max-w-lg mx-auto">Nikmati cita rasa legendaris yang telah memikat ribuan lidah.</p>
        </div>

        <div className="space-y-20">
          {MENU_ITEMS.map((category, idx) => (
            <div key={idx}>
              <motion.h3 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="font-serif text-3xl font-bold text-jangkung-clay mb-10 flex items-center gap-3 border-l-4 border-jangkung-primary pl-4"
              >
                {idx === 0 ? <Flame className="text-jangkung-primary" /> : <Utensils className="text-jangkung-primary" />}
                {category.category}
              </motion.h3>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {category.items.map((item, i) => (
                  <motion.div 
                    key={item.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl overflow-hidden border border-gray-100 transition-all duration-300 transform hover:-translate-y-2"
                  >
                    {/* Image Area */}
                    <div className="relative h-56 w-full overflow-hidden">
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60"></div>
                      
                      {/* Tags on Image */}
                      <div className="absolute bottom-4 left-4 flex flex-wrap gap-2">
                         {item.tags.map((tag) => (
                          <span key={tag} className="text-[10px] uppercase font-bold tracking-wider py-1 px-3 bg-jangkung-primary text-white rounded-full shadow-md">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Content Area */}
                    <div className="p-6">
                      <div className="flex justify-between items-start mb-3">
                        <h4 className="font-bold text-xl text-gray-800 group-hover:text-jangkung-primary transition-colors line-clamp-1">{item.name}</h4>
                      </div>
                      <p className="text-jangkung-primary font-bold font-mono text-sm mb-3">{item.price}</p>
                      <p className="text-gray-500 text-sm leading-relaxed mb-4 line-clamp-3">{item.desc}</p>
                      
                      <button className="w-full mt-2 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-600 group-hover:bg-jangkung-dark group-hover:text-white group-hover:border-transparent transition-all">
                        Lihat Detail
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center bg-jangkung-cream p-8 rounded-2xl border border-orange-100">
          <div className="inline-flex items-center gap-2 text-jangkung-clay font-bold mb-2">
            <Info size={18} /> Info Tambahan
          </div>
          <p className="text-gray-600 mb-4">
            Tersedia juga versi <strong>Frozen</strong> untuk oleh-oleh (Rp 57.000 - Rp 60.000).
          </p>
          <div className="flex flex-wrap justify-center gap-4">
             <span className="px-4 py-2 bg-white rounded-full shadow-sm text-sm text-gray-600 flex items-center gap-2">
               <div className="w-2 h-2 rounded-full bg-green-500"></div>Nasi Putih dijual terpisah
             </span>
             <span className="px-4 py-2 bg-white rounded-full shadow-sm text-sm text-gray-600 flex items-center gap-2">
               <div className="w-2 h-2 rounded-full bg-blue-500"></div>Minuman: Rp 3.600 - Rp 18.000
             </span>
          </div>
        </div>
      </div>
    </section>
  );
};

const ExperienceSection = () => {
  const facilities = [
    { icon: <ChefHat />, title: "Live Cooking", desc: "Aroma pembakaran di area depan yang menggugah selera." },
    { icon: <Utensils />, title: "Casual Vibe", desc: "Suasana warung tenda semi-permanen yang santai & hangat." },
    { icon: <Clock />, title: "Siap Antre", desc: "Sangat ramai saat weekend & jam makan siang (bisa s/d 2 jam)." },
    { icon: <MapPin />, title: "Parkir Terbatas", desc: "Area pinggir jalan raya Cipaganti yang sibuk." },
  ];

  return (
    <section className="py-24 bg-jangkung-dark text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')]"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="mb-16">
           <h2 className="font-serif text-4xl font-bold mb-4">Suasana & Fasilitas</h2>
           <p className="text-gray-400 max-w-2xl">Pengalaman makan yang otentik, riuh, dan penuh rasa.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {facilities.map((fac, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white/5 backdrop-blur-sm p-6 rounded-xl border border-white/10 hover:border-jangkung-primary/50 transition-colors"
            >
              <div className="w-12 h-12 bg-jangkung-primary/20 rounded-full flex items-center justify-center text-jangkung-primary mb-4">
                {fac.icon}
              </div>
              <h4 className="font-serif text-xl font-bold mb-2">{fac.title}</h4>
              <p className="text-gray-400 text-sm leading-relaxed">{fac.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ReviewSection = () => {
  return (
    <section id="ulasan" className="py-24 bg-jangkung-cream">
      <div className="container mx-auto px-6 text-center">
        <div className="flex justify-center gap-1 mb-6">
          {[1,2,3,4,5].map(i => <Star key={i} className="fill-jangkung-accent text-jangkung-accent w-6 h-6" />)}
        </div>
        <h2 className="font-serif text-3xl md:text-5xl font-bold text-jangkung-dark mb-10">
          "Wow enak bgt! Bumbunya meresap ke dalem..."
        </h2>
        
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8 text-left">
           <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 relative">
             <span className="text-6xl font-serif text-jangkung-primary/20 absolute top-4 left-4">“</span>
             <p className="text-gray-600 italic relative z-10 mb-4">
               Aku pilih yg sapi, dagingnya empuk jd pasti mereka presto dulu. Enakan pake nasi rasanya lebih balance. Wajib coba kalau ke Bandung!
             </p>
             <div className="font-bold text-gray-800">- Happy Customer</div>
           </div>
           
           <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 relative">
             <span className="text-6xl font-serif text-jangkung-primary/20 absolute top-4 left-4">“</span>
             <p className="text-gray-600 italic relative z-10 mb-4">
               Kambingnya gak bau sama sekali. Tengklengnya juga juara, kuahnya creamy seger. Tips: dateng awal biar dapet parkir!
             </p>
             <div className="font-bold text-gray-800">- Local Guide</div>
           </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer id="lokasi" className="bg-jangkung-dark text-white pt-20 pb-10 border-t border-white/10">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12 mb-16">
          
          {/* Contact Info */}
          <div>
            <h3 className="font-serif text-2xl font-bold mb-6 text-jangkung-primary">Iga Bakar Si Jangkung</h3>
            <div className="space-y-4 text-gray-400">
              <div className="flex items-start gap-3">
                <MapPin className="shrink-0 mt-1 text-white" />
                <p>Jl. Cipaganti No.75G, Pasteur, Kec. Sukajadi, Kota Bandung</p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="shrink-0 text-white" />
                <p>+62 811-2205-513</p>
              </div>
              <div className="flex items-center gap-3">
                <Instagram className="shrink-0 text-white" />
                <a href="https://instagram.com/igabakarsijangkung" className="hover:text-jangkung-primary transition-colors">@igabakarsijangkung</a>
              </div>
            </div>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-bold text-lg mb-6 text-white">Jam Operasional</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li className="flex justify-between border-b border-white/10 pb-2">
                <span>Senin - Kamis</span>
                <span>11.00 – 21.30</span>
              </li>
              <li className="flex justify-between border-b border-white/10 pb-2">
                <span>Jumat</span>
                <span className="text-jangkung-accent">12.30 – 21.30</span>
              </li>
              <li className="flex justify-between border-b border-white/10 pb-2">
                <span>Sabtu - Minggu</span>
                <span>11.00 – 21.00</span>
              </li>
            </ul>
          </div>

          {/* Branches */}
          <div>
            <h4 className="font-bold text-lg mb-6 text-white">Lokasi Cabang</h4>
            <ul className="space-y-3">
              {BRANCHES.map((branch, idx) => (
                <li key={idx} className="flex items-start gap-2 text-gray-400 text-sm">
                   <div className="w-1.5 h-1.5 rounded-full bg-jangkung-primary mt-1.5"></div>
                   <div>
                     <strong className="text-gray-300 block">{branch.name}</strong>
                     <span className="text-xs text-gray-500">{branch.address}</span>
                   </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center text-gray-600 text-sm">
          <p>&copy; {new Date().getFullYear()} Iga Bakar Si Jangkung. All rights reserved.</p>
          <p className="mt-2 text-xs">Unofficial Landing Page Concept.</p>
        </div>
      </div>
    </footer>
  );
};

function App() {
  return (
    <div className="font-sans antialiased">
      <Navbar />
      <Hero />
      <AboutSection />
      <ExperienceSection />
      <MenuSection />
      <ReviewSection />
      <Footer />
    </div>
  );
}

export default App;
// @ts-ignore;
import React, { useState, useEffect, useRef } from 'react';
// @ts-ignore;
import { Waves, Wind, Heart, Calendar, MapPin, Clock, ChevronRight, Menu, X, ChevronDown, Phone, Mail, ArrowRight, Diamond, Feather, BookOpen, Scale, Infinity, Ring, Church, Wine, Cake, PartyPopper, Flower2, Palmtree, Droplets, Moon, Sun, Cloud, Home as HomeIcon, Users, Image as ImageIcon } from 'lucide-react';

export default function HomePage(props) {
  const {
    $w
  } = props;
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const heroRef = useRef(null);
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, {
      passive: true
    });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  const navigateTo = pageId => {
    if ($w?.utils?.navigateTo) {
      $w.utils.navigateTo({
        pageId,
        params: {}
      });
    }
    setMenuOpen(false);
  };
  const scrollToSection = id => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
    setMenuOpen(false);
  };
  const parallaxOffset = scrollY * 0.15;
  return <div className="min-h-screen bg-[#FDFBF8] text-[#1A1A1A] overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 transition-all duration-500" style={{
      background: scrollY > 50 ? 'rgba(253,251,248,0.9)' : 'transparent',
      backdropFilter: scrollY > 50 ? 'blur(20px)' : 'none'
    }}>
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <button onClick={() => scrollToSection('hero')} className="font-serif text-xl tracking-wide text-[#1A1A1A] hover:text-[#B69871] transition-colors">
            陈律 & 林律
          </button>
          <div className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollToSection('story')} className="text-sm tracking-widest uppercase text-[#6B6B6B] hover:text-[#B69871] transition-colors">我们的故事</button>
            <button onClick={() => scrollToSection('schedule')} className="text-sm tracking-widest uppercase text-[#6B6B6B] hover:text-[#B69871] transition-colors">婚礼日程</button>
            <button onClick={() => navigateTo('gallery')} className="text-sm tracking-widest uppercase text-[#6B6B6B] hover:text-[#B69871] transition-colors">相册</button>
            <button onClick={() => navigateTo('rsvp')} className="text-sm tracking-widest uppercase text-[#6B6B6B] hover:text-[#B69871] transition-colors">出席确认</button>
          </div>
          <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden p-2">
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
        {/* Mobile Menu */}
        {menuOpen && <div className="md:hidden bg-[#FDFBF8]/95 backdrop-blur-xl border-t border-[rgba(182,152,113,0.15)]">
            <div className="px-6 py-6 flex flex-col gap-4">
              <button onClick={() => scrollToSection('story')} className="text-left text-sm tracking-widest uppercase text-[#6B6B6B] hover:text-[#B69871]">我们的故事</button>
              <button onClick={() => scrollToSection('schedule')} className="text-left text-sm tracking-widest uppercase text-[#6B6B6B] hover:text-[#B69871]">婚礼日程</button>
              <button onClick={() => navigateTo('gallery')} className="text-left text-sm tracking-widest uppercase text-[#6B6B6B] hover:text-[#B69871]">相册</button>
              <button onClick={() => navigateTo('rsvp')} className="text-left text-sm tracking-widest uppercase text-[#6B6B6B] hover:text-[#B69871]">出席确认</button>
            </div>
          </div>}
      </nav>

      {/* Hero Section */}
      <section id="hero" ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Floating decorative elements */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-[15%] left-[10%] float-slow opacity-20">
            <Waves size={80} className="text-[#6A8EA8]" />
          </div>
          <div className="absolute top-[25%] right-[15%] float-slow-reverse opacity-15">
            <Wind size={60} className="text-[#B69871]" />
          </div>
          <div className="absolute bottom-[20%] left-[20%] float-slow opacity-15" style={{
          animationDelay: '2s'
        }}>
            <Droplets size={50} className="text-[#6A8EA8]" />
          </div>
          <div className="absolute bottom-[30%] right-[10%] float-slow-reverse opacity-20" style={{
          animationDelay: '1s'
        }}>
            <Palmtree size={70} className="text-[#B69871]" />
          </div>
          <div className="absolute top-[60%] left-[5%] float-slow opacity-10" style={{
          animationDelay: '3s'
        }}>
            <Cloud size={90} className="text-[#6A8EA8]" />
          </div>
          <div className="absolute top-[10%] right-[40%] float-slow-reverse opacity-15" style={{
          animationDelay: '1.5s'
        }}>
            <Moon size={40} className="text-[#B69871]" />
          </div>
        </div>

        {/* Skeleton border frame */}
        <div className="absolute inset-8 md:inset-16 border border-[rgba(182,152,113,0.15)] rounded-3xl pointer-events-none" />
        <div className="absolute inset-10 md:inset-20 border border-[rgba(182,152,113,0.08)] rounded-2xl pointer-events-none" />

        {/* Main content */}
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          {/* Save the Date Badge */}
          <div className="fade-in-up mb-8">
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-[#B69871]/30 bg-[#B69871]/5">
              <Calendar size={14} className="text-[#B69871]" />
              <span className="font-mono text-xs tracking-widest uppercase text-[#B69871]">Save the Date</span>
            </div>
          </div>

          {/* Names */}
          <h1 className="fade-in-up-delay-1 font-serif text-5xl md:text-7xl lg:text-8xl leading-tight mb-4">
            <span className="block">陈律</span>
            <span className="block text-[#B69871] italic text-3xl md:text-4xl my-2">&</span>
            <span className="block">林律</span>
          </h1>

          {/* Theme */}
          <div className="fade-in-up-delay-2 mt-8 mb-10">
            <p className="font-serif text-xl md:text-2xl text-[#6B6B6B] italic tracking-wide">
              就你我 · 就要爱
            </p>
            <div className="w-16 h-px bg-[#B69871] mx-auto mt-4" />
          </div>

          {/* Date & Location */}
          <div className="fade-in-up-delay-3 flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12 text-sm text-[#6B6B6B]">
            <div className="flex items-center gap-2">
              <Calendar size={16} className="text-[#B69871]" />
              <span className="font-mono tracking-wider">2026.09.20</span>
            </div>
            <div className="hidden md:block w-px h-4 bg-[rgba(182,152,113,0.3)]" />
            <div className="flex items-center gap-2">
              <MapPin size={16} className="text-[#B69871]" />
              <span>厦门 · 鼓浪屿</span>
            </div>
          </div>

          {/* Wax Seal */}
          <div className="fade-in-up-delay-4 mt-16">
            <button onClick={() => scrollToSection('story')} className="wax-seal wax-seal-interactive w-20 h-20 rounded-full flex items-center justify-center mx-auto transition-transform">
              <Heart size={28} className="text-white" fill="white" />
            </button>
            <p className="font-mono text-xs text-[#9A9A9A] mt-4 tracking-widest uppercase">Scroll to Explore</p>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section id="story" className="py-32 md:py-48 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-20">
            <span className="font-mono text-xs tracking-widest uppercase text-[#B69871] mb-4 block">Our Story</span>
            <h2 className="font-serif text-4xl md:text-5xl mb-6">我们的故事</h2>
            <div className="w-12 h-px bg-[#B69871] mx-auto" />
          </div>

          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="scroll-reveal">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#B69871]/10 flex items-center justify-center flex-shrink-0 mt-1">
                    <Scale size={18} className="text-[#B69871]" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl mb-2">法庭初遇</h3>
                    <p className="text-[#6B6B6B] text-sm leading-relaxed">
                      2019年的一个庭审日，作为对方律师的我们，在唇枪舌剑中发现了彼此对法律的共同敬畏。那场官司我们各为其主，却在休庭时的咖啡间里，找到了共鸣的频率。
                    </p>
                  </div>
                </div>
              </div>

              <div className="scroll-reveal">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#6A8EA8]/10 flex items-center justify-center flex-shrink-0 mt-1">
                    <BookOpen size={18} className="text-[#6A8EA8]" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl mb-2">并肩同行</h3>
                    <p className="text-[#6B6B6B] text-sm leading-relaxed">
                      从法学院的同学到律所的合伙人，我们用七年时间证明了：最好的爱情，是彼此成就。无数个加班的夜晚，案卷堆里抬头相视一笑，便是最深的默契。
                    </p>
                  </div>
                </div>
              </div>

              <div className="scroll-reveal">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#B69871]/10 flex items-center justify-center flex-shrink-0 mt-1">
                    <Diamond size={18} className="text-[#B69871]" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl mb-2">海滨之约</h3>
                    <p className="text-[#6B6B6B] text-sm leading-relaxed">
                      2024年深秋，在厦门的海边，他单膝跪地，浪花作证。没有盛大的排场，只有潮汐与心跳同频。"用一生为你辩护"——这是最动人的誓言。
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-[3/4] rounded-3xl overflow-hidden skeleton-border">
                <img src="https://images.unsplash.com/photo-1519741497674-611481863552?w=600&h=800&fit=crop&q=80" alt="Wedding couple" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 rounded-2xl overflow-hidden border-4 border-[#FDFBF8] shadow-lg hidden md:block">
                <img src="https://images.unsplash.com/photo-1529636798458-92182e662785?w=200&h=200&fit=crop&q=80" alt="Beach detail" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Schedule Section */}
      <section id="schedule" className="py-32 md:py-48 px-6 bg-[#F5F0EB]/30">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-20">
            <span className="font-mono text-xs tracking-widest uppercase text-[#B69871] mb-4 block">Schedule</span>
            <h2 className="font-serif text-4xl md:text-5xl mb-6">婚礼日程</h2>
            <div className="w-12 h-px bg-[#B69871] mx-auto" />
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Center line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-px timeline-line transform -translate-x-1/2 hidden md:block" />

            <div className="space-y-12">
              {[{
              time: '14:00',
              title: '宾客签到',
              desc: '鼓浪屿音乐厅前厅',
              icon: Users,
              side: 'left'
            }, {
              time: '15:00',
              title: '仪式开始',
              desc: '海滨草坪证婚仪式',
              icon: Church,
              side: 'right'
            }, {
              time: '16:00',
              title: '茶歇时光',
              desc: '海景露台自由交流',
              icon: Wine,
              side: 'left'
            }, {
              time: '17:30',
              title: '晚宴入席',
              desc: '海景宴会厅',
              icon: Cake,
              side: 'right'
            }, {
              time: '19:00',
              title: '派对开始',
              desc: '海滨露台 After Party',
              icon: PartyPopper,
              side: 'left'
            }, {
              time: '21:00',
              title: '烟花落幕',
              desc: '海边烟火告别',
              icon: Flower2,
              side: 'right'
            }].map((item, index) => <div key={index} className={`scroll-reveal relative flex items-center ${item.side === 'right' ? 'md:flex-row-reverse' : ''}`}>
                  <div className={`flex-1 ${item.side === 'right' ? 'md:text-left' : 'md:text-right'} text-center md:text-inherit`}>
                    <div className={`glass-card rounded-3xl p-6 md:p-8 inline-block text-left max-w-sm`}>
                      <div className="flex items-center gap-3 mb-3">
                        <span className="font-mono text-lg text-[#B69871] font-medium">{item.time}</span>
                        <item.icon size={16} className="text-[#6A8EA8]" />
                      </div>
                      <h3 className="font-serif text-xl mb-2">{item.title}</h3>
                      <p className="text-sm text-[#6B6B6B]">{item.desc}</p>
                    </div>
                  </div>
                  <div className="hidden md:flex w-8 h-8 rounded-full bg-[#B69871] items-center justify-center flex-shrink-0 mx-8 z-10">
                    <div className="w-3 h-3 rounded-full bg-white" />
                  </div>
                  <div className="flex-1 hidden md:block" />
                </div>)}
            </div>
          </div>
        </div>
      </section>

      {/* Venue Info */}
      <section className="py-32 md:py-48 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative aspect-square rounded-3xl overflow-hidden skeleton-border">
              <img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&h=800&fit=crop&q=80" alt="Beach venue" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <div className="glass-card rounded-2xl p-4">
                  <div className="flex items-center gap-3">
                    <MapPin size={20} className="text-[#B69871]" />
                    <div>
                      <p className="font-medium text-sm">厦门 · 鼓浪屿</p>
                      <p className="text-xs text-[#6B6B6B]">福建省厦门市思明区鼓浪屿音乐厅</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <div>
                <span className="font-mono text-xs tracking-widest uppercase text-[#B69871] mb-4 block">Venue</span>
                <h2 className="font-serif text-4xl md:text-5xl mb-6">婚礼场地</h2>
                <p className="text-[#6B6B6B] leading-relaxed">
                  我们选择鼓浪屿作为婚礼举办地，这座充满历史韵味的小岛，既有法式的浪漫优雅，又有海滨的自由气息。音乐厅前的草坪直面大海，让潮汐成为最好的婚礼伴奏。
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#6A8EA8]/10 flex items-center justify-center flex-shrink-0">
                    <Sun size={18} className="text-[#6A8EA8]" />
                  </div>
                  <div>
                    <h4 className="font-medium mb-1">天气贴士</h4>
                    <p className="text-sm text-[#6B6B6B]">九月厦门平均气温 26-30°C，建议穿着轻便透气的正装</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#B69871]/10 flex items-center justify-center flex-shrink-0">
                    <Feather size={18} className="text-[#B69871]" />
                  </div>
                  <div>
                    <h4 className="font-medium mb-1">着装建议</h4>
                    <p className="text-sm text-[#6B6B6B]">海滨正式休闲风，浅色系列与海景更配</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#6A8EA8]/10 flex items-center justify-center flex-shrink-0">
                    <Infinity size={18} className="text-[#6A8EA8]" />
                  </div>
                  <div>
                    <h4 className="font-medium mb-1">交通指南</h4>
                    <p className="text-sm text-[#6B6B6B]">厦门高崎机场/厦门站 → 轮渡码头 → 鼓浪屿三丘田码头</p>
                  </div>
                </div>
              </div>

              <button onClick={() => navigateTo('rsvp')} className="group inline-flex items-center gap-3 px-8 py-4 bg-[#1A1A1A] text-white rounded-full hover:bg-[#B69871] transition-colors duration-300">
                <span className="text-sm tracking-wider">确认出席</span>
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 md:py-48 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-[#1A1A1A]" />
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-[20%] left-[10%] float-slow">
            <Waves size={120} className="text-[#6A8EA8]" />
          </div>
          <div className="absolute bottom-[20%] right-[10%] float-slow-reverse">
            <Moon size={100} className="text-[#B69871]" />
          </div>
        </div>
        
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <Ring size={48} className="text-[#B69871] mx-auto mb-8" />
          <h2 className="font-serif text-4xl md:text-6xl text-white mb-6">
            期待与您相见
          </h2>
          <p className="text-[#9A9A9A] mb-10 max-w-xl mx-auto leading-relaxed">
            您的到来将是我们最大的荣幸。在这个特别的日子里，愿与您分享我们的喜悦，让海风传递我们的幸福。
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button onClick={() => navigateTo('rsvp')} className="px-8 py-4 bg-[#B69871] text-white rounded-full hover:bg-[#8B7355] transition-colors text-sm tracking-wider">
              RSVP 出席确认
            </button>
            <button onClick={() => navigateTo('gallery')} className="px-8 py-4 border border-white/20 text-white rounded-full hover:bg-white/10 transition-colors text-sm tracking-wider">
              浏览相册
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-[rgba(182,152,113,0.1)]">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <p className="font-serif text-lg">陈律 & 林律</p>
            <p className="font-mono text-xs text-[#9A9A9A] mt-1">2026.09.20 · 厦门鼓浪屿</p>
          </div>
          <div className="flex items-center gap-6">
            <button className="w-10 h-10 rounded-full border border-[rgba(182,152,113,0.2)] flex items-center justify-center hover:bg-[#B69871]/10 transition-colors">
              <Phone size={16} className="text-[#6B6B6B]" />
            </button>
            <button className="w-10 h-10 rounded-full border border-[rgba(182,152,113,0.2)] flex items-center justify-center hover:bg-[#B69871]/10 transition-colors">
              <Mail size={16} className="text-[#6B6B6B]" />
            </button>
          </div>
        </div>
      </footer>
    </div>;
}
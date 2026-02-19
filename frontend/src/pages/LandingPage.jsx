import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../App";
import axios from "axios";
import { API } from "../App";
import { 
  Code, 
  Megaphone, 
  Share2, 
  Globe, 
  Smartphone,
  Trophy,
  Gift,
  Briefcase,
  GraduationCap,
  ChevronRight,
  X,
  User,
  Mail,
  Lock,
  Phone,
  Building,
  Sparkles,
  Zap,
  Target,
  Users,
  TrendingUp,
  Star,
  ArrowRight,
  Menu,
  LogOut
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../components/ui/dialog";

const LandingPage = () => {
  const { user, login, register, logout } = useAuth();
  const navigate = useNavigate();
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const [rewards, setRewards] = useState([]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const fetchRewards = async () => {
      try {
        const response = await axios.get(`${API}/rewards`);
        setRewards(response.data);
      } catch (error) {
        console.error("Failed to fetch rewards:", error);
      }
    };
    fetchRewards();
  }, []);

  const eventCategories = [
    { id: "coding", name: "Coding Challenges", icon: Code, color: "#6366F1", desc: "Algorithm battles & DSA problems" },
    { id: "marketing", name: "Marketing Tasks", icon: Megaphone, color: "#EC4899", desc: "Growth hacking & campaigns" },
    { id: "social_media", name: "Social Media", icon: Share2, color: "#F59E0B", desc: "Viral content creation" },
    { id: "web_dev", name: "Web Development", icon: Globe, color: "#10B981", desc: "Build stunning websites" },
    { id: "app_dev", name: "App Development", icon: Smartphone, color: "#8B5CF6", desc: "Mobile app challenges" },
  ];

  return (
    <div className="min-h-screen bg-[#FFFBF0]">
      {/* Navbar */}
      <nav className="navbar-glass fixed top-0 left-0 right-0 z-50 px-4 md:px-8 py-4" data-testid="navbar">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-[#E10098] border-3 border-[#1A1A2E] flex items-center justify-center">
              <span className="text-white font-bold text-lg">ध</span>
            </div>
            <span className="font-bold text-xl text-[#1A1A2E] hidden sm:block">धंधाTHON</span>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6">
            <a href="#about" className="text-[#1A1A2E] hover:text-[#E10098] font-medium transition-colors">About</a>
            <a href="#events" className="text-[#1A1A2E] hover:text-[#E10098] font-medium transition-colors">Events</a>
            <a href="#rewards" className="text-[#1A1A2E] hover:text-[#E10098] font-medium transition-colors">Rewards</a>
            
            {user ? (
              <div className="flex items-center gap-4">
                <Button 
                  onClick={() => navigate("/tasks")}
                  className="bg-[#E10098] hover:bg-[#C00080] text-white font-bold border-4 border-[#1A1A2E] shadow-[4px_4px_0px_0px_rgba(26,26,46,1)] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(26,26,46,1)] transition-all"
                  data-testid="enter-contest-btn"
                >
                  Enter Contest
                </Button>
                <Button
                  variant="ghost"
                  onClick={logout}
                  className="text-[#1A1A2E] hover:text-[#E10098]"
                  data-testid="logout-btn"
                >
                  <LogOut className="w-5 h-5" />
                </Button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Button 
                  variant="ghost"
                  onClick={() => setShowLogin(true)}
                  className="text-[#1A1A2E] hover:text-[#E10098] font-semibold"
                  data-testid="login-btn"
                >
                  Login
                </Button>
                <Button 
                  onClick={() => setShowRegister(true)}
                  className="bg-[#E10098] hover:bg-[#C00080] text-white font-bold border-4 border-[#1A1A2E] shadow-[4px_4px_0px_0px_rgba(26,26,46,1)] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(26,26,46,1)] transition-all"
                  data-testid="register-btn"
                >
                  Register Now
                </Button>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <Button 
            variant="ghost" 
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="mobile-menu-btn"
          >
            <Menu className="w-6 h-6" />
          </Button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-[#FFFBF0] border-b-4 border-[#1A1A2E] p-4">
            <div className="flex flex-col gap-4">
              <a href="#about" className="text-[#1A1A2E] font-medium">About</a>
              <a href="#events" className="text-[#1A1A2E] font-medium">Events</a>
              <a href="#rewards" className="text-[#1A1A2E] font-medium">Rewards</a>
              {user ? (
                <>
                  <Button 
                    onClick={() => navigate("/tasks")}
                    className="bg-[#E10098] text-white font-bold border-4 border-[#1A1A2E]"
                    data-testid="mobile-enter-contest-btn"
                  >
                    Enter Contest
                  </Button>
                  <Button variant="ghost" onClick={logout} data-testid="mobile-logout-btn">Logout</Button>
                </>
              ) : (
                <>
                  <Button variant="ghost" onClick={() => setShowLogin(true)} data-testid="mobile-login-btn">Login</Button>
                  <Button 
                    onClick={() => setShowRegister(true)}
                    className="bg-[#E10098] text-white font-bold border-4 border-[#1A1A2E]"
                    data-testid="mobile-register-btn"
                  >
                    Register Now
                  </Button>
                </>
              )}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="hero-section hero-pattern pt-24 pb-16 md:pt-32 md:pb-24 relative" data-testid="hero-section">
        {/* Decorative Elements */}
        <div className="absolute top-20 left-4 md:left-20 w-16 h-16 md:w-24 md:h-24 bg-[#50C878] border-4 border-[#1A1A2E] rounded-full animate-float opacity-80"></div>
        <div className="absolute top-40 right-4 md:right-32 w-12 h-12 md:w-20 md:h-20 bg-[#E10098] border-4 border-[#1A1A2E] rotate-45 animate-float" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-20 left-8 md:left-40 w-10 h-10 md:w-16 md:h-16 bg-[#1A1A2E] rounded-full animate-float" style={{ animationDelay: '2s' }}></div>
        
        {/* Circuit Pattern Overlay */}
        <div className="absolute inset-0 opacity-5">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <pattern id="circuit" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
              <path d="M10 10h80v80H10z" fill="none" stroke="#1A1A2E" strokeWidth="2"/>
              <circle cx="10" cy="10" r="3" fill="#1A1A2E"/>
              <circle cx="90" cy="10" r="3" fill="#1A1A2E"/>
              <circle cx="10" cy="90" r="3" fill="#1A1A2E"/>
              <circle cx="90" cy="90" r="3" fill="#1A1A2E"/>
              <path d="M50 10v30M10 50h30M60 50h30M50 60v30" stroke="#1A1A2E" strokeWidth="2"/>
            </pattern>
            <rect width="100%" height="100%" fill="url(#circuit)"/>
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
          {/* Main Hero Content */}
          <div className="text-center">
            {/* Badge */}
            <div className="inline-block mb-6 md:mb-8 animate-bounce-in">
              <span className="bg-[#50C878] text-[#1A1A2E] px-4 md:px-6 py-2 font-bold border-4 border-[#1A1A2E] shadow-[4px_4px_0px_0px_rgba(26,26,46,1)] transform -rotate-2 inline-block text-sm md:text-base">
                🚀 India's Biggest Coding Contest
              </span>
            </div>

            {/* Main Title - Truck Art Style Frame */}
            <div className="truck-art-frame inline-block p-4 md:p-8 mb-6 md:mb-8 animate-slide-up">
              <h1 className="hindi-text leading-none">
                <span className="block text-[#1A1A2E]" style={{ fontSize: 'clamp(3rem, 12vw, 10rem)' }}>धंधा</span>
                <span className="block text-[#E10098] tracking-[0.2em] md:tracking-[0.3em]" style={{ fontSize: 'clamp(2rem, 8vw, 6rem)', textShadow: '4px 4px 0 #1A1A2E' }}>THON</span>
              </h1>
            </div>

            {/* Tagline */}
            <p className="text-lg md:text-2xl text-[#1A1A2E] font-medium mb-8 md:mb-12 max-w-2xl mx-auto animate-slide-up px-4" style={{ animationDelay: '0.2s' }}>
              Code. Create. Conquer. <br className="md:hidden" />
              <span className="text-[#E10098] font-bold">Win Big!</span>
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-slide-up px-4" style={{ animationDelay: '0.4s' }}>
              <Button 
                onClick={() => user ? navigate("/tasks") : setShowRegister(true)}
                className="w-full sm:w-auto px-8 md:px-12 py-4 md:py-6 bg-[#E10098] text-white text-lg md:text-xl font-bold border-4 border-[#1A1A2E] shadow-[8px_8px_0px_0px_rgba(26,26,46,1)] hover:translate-y-[4px] hover:shadow-[4px_4px_0px_0px_rgba(26,26,46,1)] transition-all uppercase tracking-widest"
                data-testid="hero-cta-btn"
              >
                {user ? "Enter Contest" : "Join the Dhanda"}
                <ChevronRight className="ml-2 w-5 h-5 md:w-6 md:h-6" />
              </Button>
              <a 
                href="#events"
                className="w-full sm:w-auto px-8 md:px-12 py-4 md:py-6 bg-[#FFFBF0] text-[#1A1A2E] text-lg md:text-xl font-bold border-4 border-[#1A1A2E] shadow-[8px_8px_0px_0px_rgba(26,26,46,1)] hover:translate-y-[4px] hover:shadow-[4px_4px_0px_0px_rgba(26,26,46,1)] transition-all uppercase tracking-widest inline-flex items-center justify-center"
                data-testid="explore-events-btn"
              >
                Explore Events
              </a>
            </div>

            {/* Stats Marquee */}
            <div className="mt-12 md:mt-16 overflow-hidden border-y-4 border-[#1A1A2E] bg-[#1A1A2E] py-3 md:py-4">
              <div className="animate-marquee whitespace-nowrap flex">
                {[...Array(2)].map((_, i) => (
                  <div key={i} className="flex items-center gap-8 md:gap-16 mx-4 md:mx-8">
                    <span className="text-[#FFB700] font-bold text-base md:text-xl">🏆 ₹5 Lakhs+ in Prizes</span>
                    <span className="text-white font-bold text-base md:text-xl">💻 500+ Participants</span>
                    <span className="text-[#50C878] font-bold text-base md:text-xl">🎯 50+ Challenges</span>
                    <span className="text-[#E10098] font-bold text-base md:text-xl">🚀 Top Startups Hiring</span>
                    <span className="text-[#FFB700] font-bold text-base md:text-xl">⭐ 100+ Colleges</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 md:py-24 bg-[#FFFBF0] lotus-pattern" data-testid="about-section">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-12 md:mb-16">
            <span className="inline-block bg-[#FFB700] text-[#1A1A2E] px-4 py-1 font-bold border-2 border-[#1A1A2E] transform -rotate-1 mb-4 text-sm">
              WHO WE ARE
            </span>
            <h2 className="text-4xl md:text-6xl font-bold text-[#1A1A2E] mb-4" style={{ fontFamily: 'Rozha One, serif' }}>
              ServeSmile
            </h2>
            <div className="w-32 h-2 bg-[#E10098] mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            {/* Left - Content */}
            <div className="space-y-6">
              <div className="bg-[#FFFBF0] border-4 border-[#1A1A2E] p-6 md:p-8 shadow-[8px_8px_0px_0px_rgba(26,26,46,1)]">
                <p className="text-base md:text-lg text-[#1A1A2E] leading-relaxed">
                  <span className="text-2xl md:text-3xl font-bold text-[#E10098]">ServeSmile</span> is a national movement toward structured economic empowerment.
                </p>
                <p className="text-base md:text-lg text-[#1A1A2E] leading-relaxed mt-4">
                  In an increasingly fragmented marketplace, ServeSmile unifies buyers, sellers, and professionals into one transparent, growth-driven ecosystem.
                </p>
              </div>

              <div className="bg-[#FFB700] border-4 border-[#1A1A2E] p-6 md:p-8 shadow-[8px_8px_0px_0px_rgba(26,26,46,1)]">
                <p className="text-base md:text-lg text-[#1A1A2E] leading-relaxed font-medium">
                  The platform is engineered to circulate value within communities, strengthen local businesses, and generate sustainable income pathways.
                </p>
              </div>

              <div className="bg-[#1A1A2E] border-4 border-[#1A1A2E] p-6 md:p-8 shadow-[8px_8px_0px_0px_rgba(225,0,152,1)]">
                <p className="text-base md:text-lg text-[#FFFBF0] leading-relaxed italic">
                  "ServeSmile is not simply a platform. It is an evolving economic infrastructure built for the future."
                </p>
              </div>
            </div>

            {/* Right - Features */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Users, title: "Community First", desc: "Unified ecosystem", color: "#E10098" },
                { icon: TrendingUp, title: "Growth Driven", desc: "Scalable models", color: "#50C878" },
                { icon: Target, title: "Transparent", desc: "Clear pathways", color: "#FFB700" },
                { icon: Sparkles, title: "Sustainable", desc: "Long-term value", color: "#6366F1" },
              ].map((feature, index) => (
                <div 
                  key={index}
                  className="bg-[#FFFBF0] border-4 border-[#1A1A2E] p-4 md:p-6 shadow-[6px_6px_0px_0px_rgba(26,26,46,1)] hover:-translate-y-1 hover:shadow-[8px_8px_0px_0px_rgba(26,26,46,1)] transition-all"
                >
                  <div 
                    className="w-12 h-12 md:w-14 md:h-14 flex items-center justify-center border-3 border-[#1A1A2E] mb-3"
                    style={{ backgroundColor: feature.color }}
                  >
                    <feature.icon className="w-6 h-6 md:w-7 md:h-7 text-white" strokeWidth={3} />
                  </div>
                  <h3 className="font-bold text-[#1A1A2E] text-base md:text-lg">{feature.title}</h3>
                  <p className="text-[#1A1A2E] opacity-70 text-sm">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Events Section */}
      <section id="events" className="py-16 md:py-24 bg-[#1A1A2E]" data-testid="events-section">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-12 md:mb-16">
            <span className="inline-block bg-[#E10098] text-white px-4 py-1 font-bold border-2 border-[#FFB700] transform rotate-1 mb-4 text-sm">
              PICK YOUR BATTLE
            </span>
            <h2 className="text-4xl md:text-6xl font-bold text-[#FFFBF0] mb-4" style={{ fontFamily: 'Rozha One, serif' }}>
              Contest Categories
            </h2>
            <p className="text-[#FFB700] text-base md:text-lg max-w-xl mx-auto">
              Choose your arena. Show your skills. Win massive rewards.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 stagger-children">
            {eventCategories.map((category, index) => (
              <div 
                key={category.id}
                className="bg-[#FFFBF0] border-4 border-[#1A1A2E] p-6 md:p-8 shadow-[8px_8px_0px_0px] hover:-translate-y-2 hover:shadow-[12px_12px_0px_0px] transition-all cursor-pointer group animate-slide-up opacity-0"
                style={{ 
                  boxShadowColor: category.color,
                  boxShadow: `8px 8px 0px 0px ${category.color}`
                }}
                onClick={() => user ? navigate(`/tasks?category=${category.id}`) : setShowRegister(true)}
                data-testid={`category-${category.id}`}
              >
                <div 
                  className="w-16 h-16 md:w-20 md:h-20 flex items-center justify-center border-4 border-[#1A1A2E] mb-4 md:mb-6 group-hover:rotate-6 transition-transform"
                  style={{ backgroundColor: category.color }}
                >
                  <category.icon className="w-8 h-8 md:w-10 md:h-10 text-white" strokeWidth={2.5} />
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-[#1A1A2E] mb-2">{category.name}</h3>
                <p className="text-[#1A1A2E] opacity-70 mb-4 text-sm md:text-base">{category.desc}</p>
                <div className="flex items-center text-[#E10098] font-bold group-hover:translate-x-2 transition-transform text-sm md:text-base">
                  View Challenges <ArrowRight className="ml-2 w-4 h-4 md:w-5 md:h-5" />
                </div>
              </div>
            ))}

            {/* Register CTA Card */}
            <div 
              className="bg-[#FFB700] border-4 border-[#1A1A2E] p-6 md:p-8 shadow-[8px_8px_0px_0px_rgba(26,26,46,1)] flex flex-col justify-center items-center text-center animate-slide-up opacity-0"
            >
              <Zap className="w-12 h-12 md:w-16 md:h-16 text-[#1A1A2E] mb-4" strokeWidth={2} />
              <h3 className="text-xl md:text-2xl font-bold text-[#1A1A2E] mb-2">Ready to Start?</h3>
              <p className="text-[#1A1A2E] mb-4 text-sm md:text-base">Register now and begin your journey!</p>
              <Button 
                onClick={() => user ? navigate("/tasks") : setShowRegister(true)}
                className="bg-[#1A1A2E] text-[#FFB700] font-bold border-4 border-[#1A1A2E] hover:bg-[#E10098] hover:text-white transition-colors text-sm md:text-base"
                data-testid="events-register-btn"
              >
                {user ? "Browse Tasks" : "Register Now"}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Rewards Section */}
      <section id="rewards" className="py-16 md:py-24 bg-[#FFB700] relative overflow-hidden" data-testid="rewards-section">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-10 left-10 w-24 h-24 md:w-32 md:h-32 border-4 border-[#1A1A2E] rounded-full animate-rotate opacity-20"></div>
          <div className="absolute bottom-10 right-10 w-32 h-32 md:w-40 md:h-40 border-4 border-[#E10098] animate-rotate opacity-20" style={{ animationDirection: 'reverse' }}></div>
          <div className="absolute top-1/2 left-1/4 w-16 h-16 md:w-20 md:h-20 bg-[#50C878] rounded-full animate-float opacity-30"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
          <div className="text-center mb-12 md:mb-16">
            <span className="inline-block bg-[#E10098] text-white px-4 py-1 font-bold border-2 border-[#1A1A2E] transform -rotate-2 mb-4 text-sm">
              GRAB THE GLORY
            </span>
            <h2 className="text-4xl md:text-6xl font-bold text-[#1A1A2E] mb-4" style={{ fontFamily: 'Rozha One, serif' }}>
              Massive Rewards
            </h2>
            <p className="text-[#1A1A2E] text-base md:text-lg max-w-xl mx-auto font-medium">
              Over ₹5 Lakhs worth of prizes. iPhones, MacBooks, Cash & Internships!
            </p>
          </div>

          {/* Mithai Box Style Rewards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {(rewards.length > 0 ? rewards : [
              { id: "1", title: "iPhone 15 Pro Max", description: "Grand Prize", rank: 1, image_url: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400" },
              { id: "2", title: "MacBook Air M3", description: "Second Prize", rank: 2, image_url: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400" },
              { id: "3", title: "Cash Prize ₹50,000", description: "Third Prize", rank: 3, image_url: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=400" },
              { id: "4", title: "Internship Opportunity", description: "Top 10 Winners", rank: 4, image_url: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=400" },
              { id: "5", title: "Mentorship Program", description: "Top 20 Winners", rank: 5, image_url: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=400" },
            ]).map((reward, index) => (
              <div 
                key={reward.id}
                className="mithai-box reward-card group"
                style={{ animationDelay: `${index * 0.1}s` }}
                data-testid={`reward-${reward.rank}`}
              >
                {/* Rank Badge */}
                <div className="absolute -top-4 -right-4 w-12 h-12 md:w-14 md:h-14 bg-[#E10098] border-4 border-[#1A1A2E] rounded-full flex items-center justify-center font-bold text-white text-lg md:text-xl z-10 group-hover:animate-bounce">
                  #{reward.rank}
                </div>

                {/* Image */}
                <div className="w-full h-32 md:h-40 bg-[#1A1A2E] border-4 border-[#1A1A2E] mb-4 overflow-hidden">
                  {reward.image_url ? (
                    <img 
                      src={reward.image_url} 
                      alt={reward.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <Gift className="w-12 h-12 md:w-16 md:h-16 text-[#FFB700]" />
                    </div>
                  )}
                </div>

                {/* Content */}
                <h3 className="text-lg md:text-xl font-bold text-[#1A1A2E] mb-1">{reward.title}</h3>
                <p className="text-[#E10098] font-medium text-sm md:text-base">{reward.description}</p>

                {/* Decorative Corner */}
                <div className="absolute bottom-0 left-0 w-8 h-8 md:w-12 md:h-12 bg-[#50C878] clip-triangle"></div>
              </div>
            ))}

            {/* Special Prize Card */}
            <div className="mithai-box bg-[#1A1A2E] text-center group reward-card">
              <div className="absolute -top-4 -right-4 w-12 h-12 md:w-14 md:h-14 bg-[#FFB700] border-4 border-[#1A1A2E] rounded-full flex items-center justify-center font-bold text-[#1A1A2E] text-lg z-10">
                <Star className="w-6 h-6 md:w-7 md:h-7" fill="#1A1A2E" />
              </div>
              <div className="py-6 md:py-8">
                <Trophy className="w-16 h-16 md:w-20 md:h-20 text-[#FFB700] mx-auto mb-4 animate-pulse-glow" />
                <h3 className="text-xl md:text-2xl font-bold text-[#FFFBF0] mb-2">+ Many More!</h3>
                <p className="text-[#FFB700] text-sm md:text-base">Goodies, Swag Kits, Course Vouchers & More surprises!</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer-truck py-12 md:py-16 text-[#FFFBF0]" data-testid="footer">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid md:grid-cols-3 gap-8 md:gap-12 mb-8">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-[#E10098] border-3 border-[#FFB700] flex items-center justify-center">
                  <span className="text-white font-bold text-2xl">ध</span>
                </div>
                <span className="font-bold text-2xl text-[#FFB700]" style={{ fontFamily: 'Rozha One, serif' }}>धंधाTHON</span>
              </div>
              <p className="text-[#FFFBF0] opacity-80 text-sm md:text-base">
                India's most exciting coding contest. Where talent meets opportunity.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-bold text-[#FFB700] mb-4 text-base md:text-lg">Quick Links</h4>
              <ul className="space-y-2 text-sm md:text-base">
                <li><a href="#about" className="hover:text-[#FFB700] transition-colors">About ServeSmile</a></li>
                <li><a href="#events" className="hover:text-[#FFB700] transition-colors">Contest Categories</a></li>
                <li><a href="#rewards" className="hover:text-[#FFB700] transition-colors">Rewards</a></li>
                <li><button onClick={() => setShowRegister(true)} className="hover:text-[#FFB700] transition-colors">Register</button></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-bold text-[#FFB700] mb-4 text-base md:text-lg">Contact</h4>
              <ul className="space-y-2 text-sm md:text-base">
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-[#E10098]" />
                  <span>hello@servesmile.com</span>
                </li>
                <li className="flex items-center gap-2">
                  <Globe className="w-4 h-4 text-[#E10098]" />
                  <span>www.servesmile.com</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t-2 border-[#FFB700] pt-6 md:pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-[#FFFBF0] opacity-60 text-xs md:text-sm text-center md:text-left">
              © 2024 ServeSmile. All rights reserved. Made with ❤️ in India
            </p>
            <div className="flex items-center gap-4">
              <span className="text-[#FFB700] font-bold text-xs md:text-sm tracking-widest">KEEP DISTANCE 🚗</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Login Modal */}
      <AuthModal 
        isOpen={showLogin} 
        onClose={() => setShowLogin(false)} 
        type="login" 
        onSwitch={() => { setShowLogin(false); setShowRegister(true); }}
        onSubmit={login}
      />

      {/* Register Modal */}
      <AuthModal 
        isOpen={showRegister} 
        onClose={() => setShowRegister(false)} 
        type="register" 
        onSwitch={() => { setShowRegister(false); setShowLogin(true); }}
        onSubmit={register}
      />
    </div>
  );
};

// Auth Modal Component
const AuthModal = ({ isOpen, onClose, type, onSwitch, onSubmit }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    college: "",
    phone: ""
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    if (type === "login") {
      await onSubmit(formData.email, formData.password);
    } else {
      await onSubmit(formData);
    }
    
    setLoading(false);
    onClose();
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-[#FFFBF0] border-4 border-[#1A1A2E] shadow-[12px_12px_0px_0px_rgba(26,26,46,1)] max-w-md p-0 overflow-hidden" data-testid={`${type}-modal`}>
        {/* Header */}
        <div className="bg-[#FFB700] border-b-4 border-[#1A1A2E] p-4 md:p-6">
          <DialogTitle className="text-2xl md:text-3xl font-bold text-[#1A1A2E]" style={{ fontFamily: 'Rozha One, serif' }}>
            {type === "login" ? "Welcome Back!" : "Join धंधाTHON"}
          </DialogTitle>
          <p className="text-[#1A1A2E] opacity-80 text-sm mt-1">
            {type === "login" ? "Login to continue your journey" : "Register to start competing"}
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-4 md:p-6 space-y-4">
          {type === "register" && (
            <div>
              <label className="block text-[#1A1A2E] font-bold mb-2 text-sm">Full Name</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#1A1A2E] opacity-50" />
                <Input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  required
                  className="pl-10 bg-white border-4 border-[#1A1A2E] focus:ring-0 focus:border-[#E10098] h-12"
                  data-testid="register-name-input"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-[#1A1A2E] font-bold mb-2 text-sm">Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#1A1A2E] opacity-50" />
              <Input
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your@email.com"
                required
                className="pl-10 bg-white border-4 border-[#1A1A2E] focus:ring-0 focus:border-[#E10098] h-12"
                data-testid={`${type}-email-input`}
              />
            </div>
          </div>

          <div>
            <label className="block text-[#1A1A2E] font-bold mb-2 text-sm">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#1A1A2E] opacity-50" />
              <Input
                name="password"
                type="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
                required
                className="pl-10 bg-white border-4 border-[#1A1A2E] focus:ring-0 focus:border-[#E10098] h-12"
                data-testid={`${type}-password-input`}
              />
            </div>
          </div>

          {type === "register" && (
            <>
              <div>
                <label className="block text-[#1A1A2E] font-bold mb-2 text-sm">College</label>
                <div className="relative">
                  <Building className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#1A1A2E] opacity-50" />
                  <Input
                    name="college"
                    value={formData.college}
                    onChange={handleChange}
                    placeholder="Your college name"
                    required
                    className="pl-10 bg-white border-4 border-[#1A1A2E] focus:ring-0 focus:border-[#E10098] h-12"
                    data-testid="register-college-input"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[#1A1A2E] font-bold mb-2 text-sm">Phone</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#1A1A2E] opacity-50" />
                  <Input
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 9876543210"
                    required
                    className="pl-10 bg-white border-4 border-[#1A1A2E] focus:ring-0 focus:border-[#E10098] h-12"
                    data-testid="register-phone-input"
                  />
                </div>
              </div>
            </>
          )}

          <Button
            type="submit"
            disabled={loading}
            className="w-full py-4 md:py-6 bg-[#E10098] text-white text-base md:text-lg font-bold border-4 border-[#1A1A2E] shadow-[6px_6px_0px_0px_rgba(26,26,46,1)] hover:translate-y-[2px] hover:shadow-[4px_4px_0px_0px_rgba(26,26,46,1)] transition-all uppercase tracking-wider disabled:opacity-50"
            data-testid={`${type}-submit-btn`}
          >
            {loading ? "Loading..." : (type === "login" ? "Login" : "Register")}
          </Button>

          <p className="text-center text-[#1A1A2E] text-sm">
            {type === "login" ? "Don't have an account?" : "Already have an account?"}{" "}
            <button
              type="button"
              onClick={onSwitch}
              className="text-[#E10098] font-bold hover:underline"
              data-testid={`${type}-switch-btn`}
            >
              {type === "login" ? "Register" : "Login"}
            </button>
          </p>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default LandingPage;

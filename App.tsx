import React, { useEffect, useState, useCallback } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { InsightCard } from './components/InsightCard';
import { CertificateSection } from './components/CertificateSection';
import { Footer } from './components/Footer';
import { generatePortfolioContent, REAL_CERTIFICATES } from './services/geminiService';
import { PortfolioData } from './types';

// Updated to use the specific LinkedIn profile picture provided
const PROFILE_IMAGE_URL = "https://media.licdn.com/dms/image/v2/D4E03AQFM1BACxKaM3w/profile-displayphoto-shrink_800_800/profile-displayphoto-shrink_800_800/0/1670580251125?e=1767225600&v=beta&t=q842iZ89jVVYBgheLYbtF4TEJZk69Vzn0qgqxxf-LFk";

// Fallback data
const FALLBACK_DATA: PortfolioData = {
  name: "Emmanuel Solomon",
  role: "Senior Software Engineer & Data Analyst",
  tagline: "Bridging Data Science and Software Engineering.",
  about: "I bridge the gap between complex data and actionable strategy. With specialized expertise in Python automation, machine learning, and full-stack engineering, I build scalable systems that drive efficiency. I don’t just write code; I architect solutions that transform raw information into powerful business intelligence.",
  profileImage: PROFILE_IMAGE_URL,
  projects: [
    {
      id: "1",
      title: "Algorithmic Trading Bot",
      category: "Engineering",
      description: "A Python-based trading bot utilizing machine learning for predictive market analysis on AWS.",
      imageUrl: "https://image.pollinations.ai/prompt/futuristic%20financial%20trading%20dashboard%20with%20glowing%20neon%20green%20and%20red%20candlestick%20charts%20dark%20background%20cyberpunk%20style%20high%20detail%204k?width=800&height=600&nologo=true",
      readTime: "6 min read",
      date: "Mar 2025"
    },
    {
      id: "2",
      title: "Advanced Data Visualization",
      category: "Data Science",
      description: "Leveraging Tableau and Python to create interactive dashboards for complex datasets.",
      imageUrl: "https://image.pollinations.ai/prompt/isometric%203d%20data%20visualization%20floating%20graphs%20and%20charts%20glowing%20blue%20and%20purple%20neon%20lines%20dark%20glass%20texture%20futuristic?width=800&height=600&nologo=true",
      readTime: "5 min read",
      date: "Feb 2025"
    },
    {
      id: "3",
      title: "Browser Automation Suite",
      category: "Automation",
      description: "Building scalable web scrapers using Selenium and Beautiful Soup for market research.",
      imageUrl: "https://image.pollinations.ai/prompt/abstract%20representation%20of%20web%20crawling%20spider%20bot%20network%20digital%20connections%20glowing%20cyan%20nodes%20dark%20cyber%20background?width=800&height=600&nologo=true",
      readTime: "4 min read",
      date: "Jan 2025"
    }
  ],
  certificates: REAL_CERTIFICATES,
  socials: [
    { platform: "LinkedIn", url: "https://www.linkedin.com/in/emmanuel-solomon-71ba01259/" },
    { platform: "GitHub", url: "https://github.com/Emmanuel-Solomon" },
    { platform: "Twitter", url: "https://twitter.com" }
  ]
};

const App: React.FC = () => {
  const [data, setData] = useState<PortfolioData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [categories, setCategories] = useState<string[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const generatedData = await generatePortfolioContent();
      // Enforce the static profile image URL
      setData({ ...generatedData, profileImage: PROFILE_IMAGE_URL });
    } catch (error) {
      console.error("Failed to fetch from Gemini, using fallback", error);
      setData(FALLBACK_DATA);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  useEffect(() => {
    if (data) {
      const uniqueCategories = Array.from(new Set(data.projects.map(p => p.category)));
      setCategories(['All', ...uniqueCategories]);
    }
  }, [data]);

  const filteredProjects = data?.projects.filter(p => 
    activeCategory === 'All' || p.category === activeCategory
  );

  return (
    <div className="min-h-screen flex flex-col bg-background text-primary selection:bg-cyan selection:text-black font-sans relative">
      {/* Global Background Grid */}
      <div className="fixed inset-0 bg-cyber-grid pointer-events-none z-0 opacity-40"></div>
      
      <div className="relative z-10 flex flex-col min-h-screen">
        <Header />
        
        <main className="flex-grow">
          <Hero 
            data={data} 
            loading={loading} 
            onRegenerate={fetchData} 
          />

          {/* Anchor for Work link */}
          <div id="work" className="scroll-mt-32"></div>

          {/* Filter Section */}
          {!loading && data && (
            <section className="px-6 max-w-7xl mx-auto mb-16 sticky top-20 z-40">
               <div className="bg-surface/80 backdrop-blur-md border border-white/5 p-4 rounded-sm flex flex-wrap gap-6 items-center justify-center md:justify-start">
                 <span className="text-secondary font-mono text-xs hidden md:block uppercase tracking-widest mr-4 border-r border-white/10 pr-4">
                   // FILTER_SYSTEM
                 </span>
                 {categories.map(cat => (
                   <button
                     key={cat}
                     onClick={() => setActiveCategory(cat)}
                     className={`text-xs font-mono font-bold uppercase tracking-widest transition-all duration-300 relative px-2 py-1 ${
                       activeCategory === cat 
                       ? 'text-cyan shadow-[0_0_10px_rgba(0,240,255,0.3)]' 
                       : 'text-gray-500 hover:text-white'
                     }`}
                   >
                     [{cat}]
                   </button>
                 ))}
               </div>
            </section>
          )}

          {/* Grid Section */}
          <section id="insights" className="px-6 max-w-7xl mx-auto pb-32">
            {loading ? (
               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                 {[1, 2, 3].map(i => (
                   <div key={i} className="animate-pulse flex flex-col gap-4 border border-white/5 p-4 bg-surface/50">
                     <div className="bg-white/5 w-full aspect-[16/10]"></div>
                     <div className="h-4 bg-white/5 w-1/3"></div>
                     <div className="h-8 bg-white/5 w-3/4"></div>
                   </div>
                 ))}
               </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredProjects?.map((project) => (
                  <InsightCard key={project.id} project={project} />
                ))}
              </div>
            )}
            
            {filteredProjects?.length === 0 && (
               <div className="text-center py-20 text-secondary font-mono">
                 // ERR: NO_MODULES_FOUND
               </div>
            )}
          </section>

          {/* Certificates Section */}
          {!loading && data && data.certificates && (
            <CertificateSection certificates={data.certificates} />
          )}

        </main>

        {data && <Footer socials={data.socials} />}
      </div>
    </div>
  );
};

export default App;
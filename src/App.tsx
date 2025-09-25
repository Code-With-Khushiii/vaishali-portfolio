import React, { useState, useEffect } from 'react';
import { ChevronDown, User, Target, TrendingUp, Calendar, Mail, Phone, Linkedin, FileText, Star, Award, Users, Lightbulb, Rocket, ExternalLink, X } from 'lucide-react';

function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [isVisible, setIsVisible] = useState(false);
  const [selectedProject, setSelectedProject] = useState<number | null>(null);

  useEffect(() => {
    setIsVisible(true);

    const handleScroll = () => {
      const sections = ['hero', 'overview', 'journey', 'projects', 'skills', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;

          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Projects ordered from most recent to oldest
  const projects = [
    {
      title: "Primer Design for Detection and Differentiation of HRSV Strains A & B",
      subtitle: "Genomics & PCR",
      category: "Research Project",
      introduction: "Designed strain-specific primers targeting the G protein gene to differentiate HRSV-A and HRSV-B, improving clinical diagnostics and epidemiological surveillance.",
      problem: "Difficulty distinguishing strains slows diagnostics and outbreak tracking.",
      objective: "Develop primers for accurate and fast strain differentiation.",
      methodology: ["Primer design targeting conserved regions", "Validated with SYBR Green assays", "Tested across multiple samples"],
      results: ["Improved diagnostic sensitivity (>90%)", "Supported outbreak management", "Enhanced surveillance workflows"],
      conclusion: "Enabled reliable molecular diagnostics for respiratory infections."
    },
    {
      title: "Interactions of Breast Cancer Genes with Receptors via Docking",
      subtitle: "Molecular Docking & Bioinformatics",
      category: "Computational Project",
      introduction: "Analyzed receptor–gene interactions (ER, PR, HER2, RAD51, XRCC3) with BRCA1/BRCA2 to identify molecular drivers of cancer progression.",
      problem: "Limited structural insights hinder therapeutic development.",
      objective: "Identify molecular drivers and drug targets through docking.",
      methodology: ["Modeled PDB structures using SWISS-MODEL", "Docking with CLUSPRO, HDOCK", "Analyzed protein-protein interactions"],
      results: ["Identified key ER–BRCA2 interactions", "Revealed mutations linked to cancer", "Provided structural insights for drug discovery"],
      conclusion: "Advanced understanding of breast cancer progression mechanisms."
    },
    {
      title: "Immunological Tolerance",
      subtitle: "Immunology Research",
      category: "Immunology",
      introduction: "Investigated immune dysfunction in genetic and autoimmune diseases, identifying mechanisms of tolerance breakdown and disease progression.",
      problem: "Lack of clear strategies for restoring immune balance in autoimmune diseases.",
      objective: "Benchmark therapies to restore tolerance.",
      methodology: ["Analyzed immune dysfunction pathways", "Reviewed 10+ immune therapies", "Evaluated tolerance breakdown mechanisms"],
      results: ["Identified key mechanisms of tolerance failure", "Highlighted promising therapeutic approaches", "Created comparative framework for therapies"],
      conclusion: "Supported new strategies for immune therapy development."
    }
  ];

  return (
    <div className="min-h-screen bg-cream">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-cream/90 backdrop-blur-md border-b border-brown/20">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="text-2xl font-display text-black tracking-wide">Vaishali Jain</div>
            <div className="hidden md:flex space-x-8">
              {[
                { id: 'hero', label: 'Home' },
                { id: 'overview', label: 'Overview' },
                { id: 'journey', label: 'Journey' },
                { id: 'projects', label: 'Projects' },
                { id: 'skills', label: 'Skills' },
                { id: 'contact', label: 'Contact' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`text-sm font-light tracking-wide transition-colors duration-300 ${activeSection === item.id ? 'text-black font-medium' : 'text-brown hover:text-black'
                    }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="pt-32 pb-20 bg-cream">
        <div className="max-w-6xl mx-auto px-6">
          <div className={`text-center transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <div className="mb-12">
              <img
                src="https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop"
                alt="vaishali jain"
                className="w-40 h-40 rounded-full mx-auto mb-8 object-cover border-4 border-brown/30 shadow-lg"
              />
            </div>
            <h1 className="text-6xl md:text-7xl font-display text-black mb-8 tracking-wide">
              VAISHALI JAIN
            </h1>
            <div className="text-xl text-brown mb-4 font-light tracking-widest">
              Research Associate | Molecular Biologist | Genomics & NGS Specialist
            </div>
            <div className="w-24 h-0.5 bg-brown mx-auto mb-12"></div>
            <p className="text-lg text-brown mb-12 max-w-4xl mx-auto leading-relaxed font-light">
              Molecular Biologist with 2+ years of experience in genomics and NGS, specializing in RNA/DNA extraction, RNA-seq library preparation, and CRISPR workflows. Proficient in Illumina
              NovaSeqX, Oxford Nanopore, and automation platforms, achieving &gt;85% sequencing success rates and advancing applied research and drug discovery.
            </p>
            <p className="text-lg text-brown mb-12 max-w-4xl mx-auto leading-relaxed font-light">
              Simplicity, clarity, and empathy
              are my cornerstones.
              Let's make product magic - the kind that feels obvious in hindsight.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <button
                onClick={() => scrollToSection('projects')}
                className="bg-black text-white px-10 py-4 font-light tracking-wide hover:bg-brown transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                🎯 VIEW WORK THAT SPEAKS
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="border border-black text-black px-10 py-4 font-light tracking-wide hover:bg-black hover:text-white transition-all duration-300"
              >
                🤝 START A CONVERSATION
              </button>
            </div>
          </div>
          <div className="text-center mt-20">
            <ChevronDown
              className="w-6 h-6 text-brown/60 mx-auto animate-bounce cursor-pointer hover:text-black transition-colors"
              onClick={() => scrollToSection('overview')}
            />
          </div>
        </div>
      </section>

      {/* Product Overview */}
      <section id="overview" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-display text-black mb-8 tracking-wide">OVERVIEW</h2>
          </div>
          <div className="grid lg:grid-cols-1 gap-16 items-center mb-20 w-full max-w-4xl lg:max-w-6xl">
            <div className="space-y-6">
              <div className="bg-cream p-8 mx-auto rounded-sm">
                <p className="text-lg text-brown leading-relaxed font-light">
                  Experienced in NGS, CRISPR workflows, and high-throughput automation, Vaishali combines
                  technical expertise with collaboration skills to accelerate drug discovery and applied
                  genomics research.

                </p>
              </div>
            </div> </div>
          <div className="grid md:grid-cols-3 gap-12">
            {/* Problem */}
            <div className="text-center">
              <div className="w-16 h-16 bg-black mx-auto mb-6 flex items-center justify-center">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-display text-black mb-4 tracking-wide">PROBLEM</h3>
              <p className="text-brown leading-relaxed font-light">
                Genomic research often faces challenges with low-quality nucleic acid samples,
                inefficient workflows, and variability in sequencing results. These issues slow
                drug discovery and reduce reproducibility in applied biology studies.
              </p>
            </div>

            {/* Solution */}
            <div className="text-center">
              <div className="w-16 h-16 bg-black mx-auto mb-6 flex items-center justify-center">
                <Lightbulb className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-display text-black mb-4 tracking-wide">SOLUTION</h3>
              <p className="text-brown leading-relaxed font-light">
                I specialize in optimizing RNA/DNA extractions, high-throughput automation,
                and RNA-seq library preparation. By leveraging Illumina and Oxford Nanopore
                platforms, I ensure high-quality inputs, reliable sequencing, and improved
                reproducibility across workflows.
              </p>
            </div>

            {/* Impact */}
            <div className="text-center">
              <div className="w-16 h-16 bg-black mx-auto mb-6 flex items-center justify-center">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-display text-black mb-4 tracking-wide">IMPACT</h3>
              <div className="text-brown space-y-2 font-light">
                <p>Delivered &gt;85% sequencing success rates across RNA-seq libraries.</p>
                <p>Improved diagnostic sensitivity to &gt;90% in pathogen detection assays.</p>
                <p>Accelerated drug discovery workflows through automation and CRISPR-based experiments.</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Journey Timeline */}
      <section id="journey" className="py-24 bg-cream">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-display text-black mb-8 tracking-wide">MY JOURNEY</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-8"></div>
            <p className="text-lg text-brown max-w-2xl mx-auto font-light">
              From Builder to PM With a Purpose
            </p>
          </div>

          <div className="relative max-w-4xl mx-auto">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-brown/30"></div>

            {[{
              year: '2019-2022',
              title: 'B.Sc. Biotechnology – Osmania University',
              description: 'GPA: 3.8 | Focused on biology, immunology, genetics, and biochemistry.'
            }, {
              year: '2024',
              title: 'Graduate Research Assistant – Northeastern University',
              description: 'Gene delivery experiments, SEAP assays, automated fluorescence image analysis.'
            }, {
              year: '2025',
              title: 'Research Associate – Empress Therapeutics',
              description: 'RNA-seq library prep, CRISPRi knockdowns, cross-functional NGS workflow optimization.'
            }
            ].map((item, index) => (
              <div key={index} className="relative flex items-start mb-16">
                <div className={`w-4 h-4 ${item.color} rounded-full border-4 border-white shadow-lg relative z-10`}></div>
                <div className="ml-12 bg-white p-8 rounded-sm shadow-sm hover:shadow-md transition-shadow duration-300 flex-1">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm font-medium text-brown bg-cream px-4 py-1 tracking-wide">{item.year}</span>
                  </div>
                  <h3 className="text-xl font-display text-black mb-4 tracking-wide">{item.title}</h3>
                  <p className="text-brown leading-relaxed font-light">{item.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-16 bg-white p-8 rounded-sm max-w-2xl mx-auto">
            <p className="text-lg text-brown font-light italic">
              I didn't become a molecular biologist.<br />
              I built myself into one – through curiosity, persistence, and a passion for advancing science.
            </p>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-display text-black mb-8 tracking-wide">PROJECTS</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-8"></div>
            <p className="text-lg text-brown max-w-2xl mx-auto font-light">
              A collection of work that showcases my approach to molecular biology, genomics, and applied research.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-cream p-6 rounded-sm hover:shadow-lg transition-all duration-300 cursor-pointer transform hover:-translate-y-1"
                onClick={() => setSelectedProject(index)}
              >
                <div className="mb-4">
                  <span className="text-xs font-medium text-brown bg-white px-3 py-1 tracking-wide">
                    {project.category}
                  </span>
                </div>
                <h3 className="text-xl font-display text-black mb-3 tracking-wide leading-tight">
                  {project.title}
                </h3>
                <p className="text-sm text-brown mb-4 font-light">
                  {project.subtitle}
                </p>
                <p className="text-brown leading-relaxed font-light text-sm line-clamp-3">
                  {project.introduction}
                </p>
                <div className="mt-4 flex items-center text-brown hover:text-black transition-colors">
                  <span className="text-sm font-light">View Details</span>
                  <ExternalLink className="w-4 h-4 ml-2" />
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-brown font-light">
              Interested in learning more about any of these projects?
              <button
                onClick={() => scrollToSection('contact')}
                className="text-black ml-1 font-regular italic"
              >
                Reach out for detailed case studies and insights.
              </button>
            </p>
          </div>
        </div>
      </section>

      {/* Project Modal */}
      {selectedProject !== null && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white max-w-4xl max-h-[90vh] overflow-y-auto rounded-sm">
            <div className="sticky top-0 bg-white border-b border-brown/20 p-6 flex items-center justify-between">
              <h2 className="text-2xl font-display text-black tracking-wide">
                {projects[selectedProject].title}
              </h2>
              <button
                onClick={() => setSelectedProject(null)}
                className="text-brown hover:text-black transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 space-y-8">
              <div>
                <span className="text-sm font-medium text-brown bg-cream px-3 py-1 tracking-wide">
                  {projects[selectedProject].category}
                </span>
                <p className="text-brown font-light mt-2">
                  {projects[selectedProject].subtitle}
                </p>
              </div>

              <div>
                <h3 className="text-lg font-display text-black mb-3 tracking-wide">INTRODUCTION</h3>
                <p className="text-brown leading-relaxed font-light">
                  {projects[selectedProject].introduction}
                </p>
              </div>

              <div>
                <h3 className="text-lg font-display text-black mb-3 tracking-wide">PROBLEM STATEMENT</h3>
                <p className="text-brown leading-relaxed font-light">
                  {projects[selectedProject].problem}
                </p>
              </div>

              <div>
                <h3 className="text-lg font-display text-black mb-3 tracking-wide">OBJECTIVE</h3>
                <p className="text-brown leading-relaxed font-light">
                  {projects[selectedProject].objective}
                </p>
              </div>

              <div>
                <h3 className="text-lg font-display text-black mb-3 tracking-wide">METHODOLOGY</h3>
                <ul className="space-y-2">
                  {projects[selectedProject].methodology.map((item, index) => (
                    <li key={index} className="text-brown leading-relaxed font-light flex items-start">
                      <span className="text-brown mr-3">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-display text-black mb-3 tracking-wide">RESULTS</h3>
                <ul className="space-y-2">
                  {projects[selectedProject].results.map((item, index) => (
                    <li key={index} className="text-brown leading-relaxed font-light flex items-start">
                      <span className="text-brown mr-3">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-display text-black mb-3 tracking-wide">CONCLUSION</h3>
                <p className="text-brown leading-relaxed font-light">
                  {projects[selectedProject].conclusion}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Skills Section */}
      <section id="skills" className="py-24 bg-cream">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-display text-black mb-8 tracking-wide">SKILLS</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-8"></div>
            <p className="text-lg text-brown max-w-2xl mx-auto font-light mb-12">
              Core competencies that drive excellence in molecular biology and genomics research.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
            {[
              { icon: User, title: 'Molecular & Cellular', skills: ['RNA/DNA extraction', 'PCR/RT-PCR', 'CRISPR knockdown', 'SEAP assay', 'Cell culture'] },
              { icon: Award, title: 'Genomics & Sequencing', skills: ['RNA-seq library prep', 'Illumina NovaSeqX', 'Oxford Nanopore', 'Bacterial WGS'] },
              { icon: Rocket, title: 'Automation & Platforms', skills: ['Hamilton STAR', 'Agilent Bravo', 'Flow Cytometry', 'BioAnalyzer'] },
              { icon: Users, title: 'Bioinformatics Tools', skills: ['Python', 'Bash', 'GraphPad Prism', 'FIJI/ImageJ', 'FloJo', 'NCBI BLAST'] }
            ].map((category, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-black mx-auto mb-8 flex items-center justify-center">
                  <category.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-display text-black mb-6 tracking-wide">{category.title.toUpperCase()}</h3>
                <ul className="space-y-3">
                  {category.skills.map((skill, skillIndex) => (
                    <li key={skillIndex} className="text-sm text-brown font-light">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-black text-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-display mb-8 tracking-wide">CONTACT</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-8"></div>
            <p className="text-xl text-white/80 max-w-3xl mx-auto font-light">
              Let's connect – whether it's to collaborate on genomics research, discuss sequencing workflows, or explore innovations in molecular biology.
            </p>

          </div>

          <div className="flex flex-col items-center space-y-8 max-w-md mx-auto">
            <div className="flex items-center">
              <Phone className="w-6 h-6 text-brown mr-6" />
              <a
                href="tel:+14085815468"
                className="text-white/80 font-light hover:text-white transition-colors"
              >
                +1-617-459-1570
              </a>
            </div>
            <div className="flex items-center">
              <Linkedin className="w-6 h-6 text-brown mr-6" />
              <a
                href="https://www.linkedin.com/in/vaishali-jain-187665263/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/80 font-light hover:text-white transition-colors"
              >
                LinkedIn
              </a>
            </div>
            {/* <div className="flex items-center">
              <FileText className="w-6 h-6 text-brown mr-6" />
              <a
                href="https://drive.google.com/file/d/16lQPIZ7PqscvQqo6UboYAWQVLU5p9wAm/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/80 font-light hover:text-white transition-colors"
              >
                Resume
              </a>
            </div> */}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-brown text-white/80 py-8">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <p>© 2025 Vaishali Jain. Designed for meaningful research journeys.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
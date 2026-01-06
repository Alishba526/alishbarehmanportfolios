
import { ExternalLink, Github, ChevronLeft, ChevronRight } from 'lucide-react';
import { useRef } from 'react';

export const Projects = () => {
  const projects = [
    {
      title: 'FOOD E-Commerce Platform',
      description:
        'A full-featured Foods online platform with cart, checkout, and payment integration',
      technologies: [
        'React.js',
        'TypeScript',
        'Tailwind CSS',
        'Supabase',
        'Authentication',
        'Web Dashboard',
        'Payment Integration',
        'Online Food Ordering',
      ],
      images: ['/images/E1.png', '/images/EF2.png', '/images/EF3.png', '/images/EF4.png'],
      liveUrl: 'https://food-e-commerces.vercel.app/',
    },

    {
      title: 'Courier Website',
      description:
        'A web platform for managing courier services with real-time tracking and notifications',
      technologies: [
        'React',
        'TypeScript',
        'Firebase',
        'Material-UI',
        'Database Management',
        'Real-time Tracking',
        'Notifications',
        'Tailwind CSS',
      ],
      images: [
        '/images/co1.png',
        '/images/co2.png',
        '/images/co3.png',
        '/images/co4.png',
        '/images/co5.png',
        '/images/co6.png',
        '/images/co7.png',
      ],
      liveUrl: 'https://courier-website-one.vercel.app/',
    },

    {
      title: 'Water Management System',
      description: 'Water management system with 3D animations and interactive UI ',
      technologies: [
        'React',
        'Tailwind CSS',
        '3D Animations',
        'Contact Form',
        'Responsive UI',
        'Smooth Transitions',
        'Database',
      ],
      images: ['/images/w1.png', '/images/w2.png', '/images/w3.png', '/images/w4.png'],
      liveUrl: 'https://peppy-frangollo-468e82.netlify.app/',
    },

    {
      title: 'E-Commerce Website',
      description:
        'A full-featured E-Commerce platform with cart, checkout, and secure payment integration',
      technologies: [
        'React',
        'JavaScript',
        'Tailwind CSS',
        'Supabase',
        'Contact System',
        'Payment Integration',
      ],
      images: ['/images/ec1.png', '/images/ec2.png', '/images/ec3.png', '/images/ec4.png'],
      liveUrl: 'https://sania-e-commerces.vercel.app/',
    },

    {
      title: 'Online Foods Website',
      description:
        'Fully responsive food website with modern UI/UX and complete functionality',
      technologies: [
        'HTML5',
        'CSS3',
        'JavaScript',
        'UI/UX Design',
        'Responsive Design',
        'Contact Form',
      ],
      images: [
        '/images/f1.png',
        '/images/f2.png',
        '/images/f3.png',
        '/images/f4.png',
        '/images/f5.png',
        '/images/f6.png',
        '/images/f7.png',
      ],
      liveUrl: 'https://foodwebsite-opal.vercel.app/#contact',
      githubUrl: '#',
    },

    {
      title: 'Online Appointments Tracker',
      description: 'Track appointments, clients, and services with analytics',
      technologies: [
        'React',
        'TypeScript',
        'Supabase',
        'Dashboard',
        'Responsive UI',
        'Authentication',
      ],
      images: [
        '/images/b1.png',
        '/images/b2.png',
        '/images/b3.png',
        '/images/b4.png',
        '/images/b5.png',
        '/images/b6.png',
        '/images/b7.png',
      ],
      liveUrl: 'https://incomparable-medovik-c6f3eb.netlify.app/',
    },

    {
      title: 'Axis Insulation Website',
      description:
        'Official website for Axis Insulation, showcasing advanced thermal barrier coatings and insulation products.',
      technologies: [
        'HTML',
        'CSS',
        'JavaScript',
        'Responsive Design',
        'Industrial Insulation',
      ],
      images: [
        '/images/axisinsulation.png',
      ],
      liveUrl: 'https://axisinsulation.com/',
    },

    // ⭐ NEW AGENTIC AI PROJECT ⭐
    {
      title: 'Agentic AI Automation System',
      description:
        'An intelligent agentic AI system capable of automated workflows, decision-making, task execution, and natural language interactions.',
      technologies: [
        'Next.js',
        'TypeScript',
        'OpenAI API',
        'AI Agents',
        'Vector Database',
        'Automation',
        'Tailwind CSS',
      ],
      images: [
        '/images/agenttextimage.png',
        '/images/doctoragent.png',
        '/images/ai3.png',
      ],
      liveUrl: 'https://doc-ease-web.lovable.app/',
    },

    // 8th Item (placeholder if needed)
    {
      title: 'Portfolio Website v2',
      description: 'A modern, animated, high-performance portfolio website.',
      technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Animations', 'Framer Motion'],
      images: ['/images/portfolio.png', '/images/portfolio.png'],
      liveUrl: 'https://alishbarehman.vercel.app/',
    },

    // 9th Item
   
  ];

  return (
    <section
      id="projects"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-background transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-accent to-blue-500 bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-accent to-blue-500 mx-auto rounded-full mb-4" />
          <p className="text-text-muted text-lg max-w-2xl mx-auto">
            A showcase of my creative and technical projects
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => {
            const scrollRef = useRef<HTMLDivElement>(null);

            const scroll = (direction: 'left' | 'right') => {
              if (scrollRef.current) {
                const scrollAmount = scrollRef.current.clientWidth;
                scrollRef.current.scrollBy({
                  left: direction === 'left' ? -scrollAmount : scrollAmount,
                  behavior: 'smooth',
                });
              }
            };

            return (
              <div
                key={index}
                className="group relative bg-primary rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                {/* Image gallery */}
                <div className="relative w-full">
                  <div
                    ref={scrollRef}
                    className="flex overflow-x-auto scroll-smooth rounded-t-xl scrollbar-thin scrollbar-thumb-accent/60 scrollbar-track-transparent snap-x snap-mandatory"
                  >
                    {project.images.map((img, idx) => (
                      <div key={idx} className="flex-shrink-0 w-full snap-center relative">
                        <img
                          src={img}
                          alt={`${project.title} screenshot ${idx + 1}`}
                          className="w-full h-56 object-cover rounded-t-xl transition-transform duration-500 hover:scale-105"
                        />
                      </div>
                    ))}
                  </div>

                  {/* Arrows */}
                  <button
                    onClick={() => scroll('left')}
                    className="absolute top-1/2 left-2 -translate-y-1/2 bg-primary/70 p-2 rounded-full shadow hover:bg-accent hover:text-background transition"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => scroll('right')}
                    className="absolute top-1/2 right-2 -translate-y-1/2 bg-primary/70 p-2 rounded-full shadow hover:bg-accent hover:text-background transition"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>

                {/* Overlay buttons */}
                <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    className="p-2 bg-primary/80 rounded-full hover:bg-accent hover:text-background transition-colors duration-300"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    className="p-2 bg-primary/80 rounded-full hover:bg-accent hover:text-background transition-colors duration-300"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                </div>

                {/* Info */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-text-bright mb-2 group-hover:text-accent transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-text-muted mb-4 line-clamp-2">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 text-xs bg-accent/10 text-accent rounded-full font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

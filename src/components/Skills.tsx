// import { Code, Layout, Database, Wrench, Figma, GitBranch } from 'lucide-react';

// export const Skills = () => {
//   const skillCategories = [
//     {
//       icon: <Code className="w-6 h-6" />,
//       title: 'Frontend',
//       skills: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React.JS', 'Next.js'],
//       color: 'from-cyan-500 to-blue-500',
//     },
//     {
//       icon: <Layout className="w-6 h-6" />,
//       title: 'Styling',
//       skills: ['Tailwind CSS','CSS3', 'Bootstrap','3D Effects', 'Framer motion ','Animation', 'UI / UX Design', 'CSS Animations', 'Responsive Design', '3D Effects'],
//       color: 'from-accent to-blue-500',
//     },
//     {
//       icon: <Database className="w-6 h-6" />,
//       title: 'Backend & Database',
//       skills: ['Node.js', 'REST APIs', 'Supabase', 'FIREBASE','FIRESTORE','EXPRESS', 'API Integration','Mongodb','atlas and compass'],
//       color: 'from-accent to-blue-500',
//     },
//     {
//       icon: <Figma className="w-6 h-6" />,
//       title: ' Design & Automation Tools',
//       skills: [
//        'Canva',
//        'UI/UX Design',
//        'Google Forms',
//        'Excel Sheets',
//        'Logo Design',
//        'Google Apps Script'
// ],

//       color: 'from-accent to-blue-500',
//     },
//     {
//       icon: <GitBranch className="w-6 h-6" />,
//       title: 'Version Control',
//       skills: ['Git', 'GitHub', 'Collaboration', 'Code Review', 'CI/CD','Domain ','Hosting'],
//       color: 'from-accent to-blue-500',
//     },
//     {
//       icon: <Wrench className="w-6 h-6" />,
//       title: 'Other Skills',
//       skills: ['SEO Optimization', 'On_Page SEO', 'Off_Page SEO', 'Content Marketing', 'Google Ads', 'Performance', 'Accessibility'],
//       color: 'from-accent to-blue-500',
//     },
//   ];

//   return (
//     <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-slate-800 transition-colors duration-300">
//       <div className="max-w-7xl mx-auto">
//         <div className="text-center mb-16">
//           <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-600 to-blue-600 dark:from-cyan-400 dark:to-blue-400 bg-clip-text text-transparent">
//             Skills & Technologies
//           </h2>
//           <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto rounded-full mb-4" />
//           <p className="text-slate-600 dark:text-slate-400 text-lg max-w-2xl mx-auto">
//             A comprehensive toolkit for creating modern, performant web applications
//           </p>
//         </div>

//         <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {skillCategories.map((category, index) => (
//             <div
//               key={index}
//               className="group relative bg-white dark:bg-slate-900 rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 overflow-hidden"
//             >
//               <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

//               <div className="relative z-10">
//                 <div className={`inline-flex p-3 rounded-lg bg-gradient-to-br ${category.color} text-white mb-4 transform group-hover:scale-110 transition-transform duration-300`}>
//                   {category.icon}
//                 </div>

//                 <h3 className="text-xl font-bold text-slate-800 dark:text-white group-hover:text-white transition-colors duration-300 mb-4">
//                   {category.title}
//                 </h3>

//                 <div className="flex flex-wrap gap-2">
//                   {category.skills.map((skill, skillIndex) => (
//                     <span
//                       key={skillIndex}
//                       className="px-3 py-1 text-sm bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-full group-hover:bg-white/20 group-hover:text-white transition-all duration-300 border border-slate-200 dark:border-slate-700 group-hover:border-white/30"
//                     >
//                       {skill}
//                     </span>
//                   ))}
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>

//         <div className="mt-16 text-center">
//           <div className="inline-block px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full">
//             <p className="text-white font-semibold text-lg">
//               Always learning and exploring new technologies
//             </p>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };


































































import { Code, Layout, Database, Wrench, Figma, GitBranch, Bot } from 'lucide-react';

export const Skills = () => {
  const skillCategories = [
    {
      icon: <Code className="w-6 h-6" />,
      title: 'Frontend',
      skills: [
        'HTML5',
        'CSS3',
        'JavaScript',
        'TypeScript',
        'React.JS',
        'Next.js'
      ],
      color: 'from-accent to-blue-500',
    },

    // ⭐ NEW CATEGORY (2nd Number)
    {
      icon: <Bot className="w-6 h-6" />,
      title: 'Next.JS & Python – AI Agent Builder & Automation Specialist',
      skills: [
        'Next.js',
        'Python',
        'AI Agents',
        'Agentic Automation',
        'Workflow Automation',
        'API Automation',
        'Business Automation',
        'AI Tools',
        'Automation Pipelines'
      ],
      color: 'from-accent to-blue-500',
    },

    {
      icon: <Layout className="w-6 h-6" />,
      title: 'Styling',
      skills: [
        'Tailwind CSS',
        'CSS3',
        'Bootstrap',
        '3D Effects',
        'Framer Motion',
        'Animation',
        'UI / UX Design',
        'CSS Animations',
        'Responsive Design',
        '3D Effects'
      ],
      color: 'from-accent to-blue-500',
    },

    {
      icon: <Database className="w-6 h-6" />,
      title: 'Backend & Database',
      skills: [
        'Node.js',
        'REST APIs',
        'Supabase',
        'Firebase',
        'Firestore',
        'Express',
        'API Integration',
        'MongoDB',
        'Atlas & Compass'
      ],
      color: 'from-accent to-blue-500',
    },

    {
      icon: <Figma className="w-6 h-6" />,
      title: 'Design & Automation Tools',
      skills: [
        'Canva',
        'UI/UX Design',
        'Google Forms',
        'Excel Sheets',
        'Logo Design',
        'Google Apps Script'
      ],
      color: 'from-accent to-blue-500',
    },

    {
      icon: <GitBranch className="w-6 h-6" />,
      title: 'Version Control',
      skills: [
        'Git',
        'GitHub',
        'Collaboration',
        'Code Review',
        'CI/CD',
        'Domain',
        'Hosting'
      ],
      color: 'from-accent to-blue-500',
    },

    {
      icon: <Wrench className="w-6 h-6" />,
      title: 'Other Skills',
      skills: [
        'SEO Optimization',
        'On_Page SEO',
        'Off_Page SEO',
        'Content Marketing',
        'Google Ads',
        'Performance',
        'Accessibility'
      ],
      color: 'from-accent to-blue-500',
    },
  ];

  return (
    <section
      id="skills"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-background transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-accent to-blue-500 bg-clip-text text-transparent">
            Skills & Technologies
          </h2>

          <div className="w-24 h-1 bg-gradient-to-r from-accent to-blue-500 mx-auto rounded-full mb-4" />

          <p className="text-text-muted text-lg max-w-2xl mx-auto">
            A comprehensive toolkit for creating modern, performant web applications
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="group relative bg-primary rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 overflow-hidden"
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
              />

              <div className="relative z-10">
                <div
                  className={`inline-flex p-3 rounded-lg bg-gradient-to-br ${category.color} text-background mb-4 transform group-hover:scale-110 transition-transform duration-300`}
                >
                  {category.icon}
                </div>

                <h3 className="text-xl font-bold text-text-bright group-hover:text-background transition-colors duration-300 mb-4">
                  {category.title}
                </h3>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className="px-3 py-1 text-sm bg-primary text-text-normal rounded-full group-hover:bg-background/20 group-hover:text-text-bright transition-all duration-300 border border-primary group-hover:border-background/30"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-block px-8 py-4 bg-gradient-to-r from-accent to-blue-500 rounded-full">
            <p className="text-background font-semibold text-lg">
              Always learning and exploring new technologies
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

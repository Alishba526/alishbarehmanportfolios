import { Award, ExternalLink } from 'lucide-react';
import { useState } from 'react';

export const Certificates = () => {
  const [selectedCert, setSelectedCert] = useState<number | null>(null);

  const certificates = [
    {
      title: 'Certificate',
      issuer: 'Institute of Technology GIAIC',
      image: '/images/certificate2.png',
    },
    {
      title: 'my institude card',
      issuer: 'Institute of Technology GIAIC',
      image: '/images/seniorcard.png',
    },

    
    {
      title: 'My internshipe later',
      issuer: 'Personal information',
      date: '',
      image: '/images/internship.png',
      credentialUrl: '#',
    },

      {
      title: 'Certification',
      image: './images/certificate1.png',
    },
  ];

  return (
    <section id="certificates" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-slate-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-600 to-blue-600 dark:from-cyan-400 dark:to-blue-400 bg-clip-text text-transparent">
            Certificates & Achievements
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto rounded-full mb-4" />
          <p className="text-slate-600 dark:text-slate-400 text-lg max-w-2xl mx-auto">
            Professional certifications and continuous learning journey
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {certificates.map((cert, index) => (
            <div
              key={index}
              className="group relative bg-white dark:bg-slate-900 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer"
              style={{
                transform: selectedCert === index ? 'rotateY(10deg) rotateX(10deg) scale(1.05)' : 'rotateY(0deg) rotateX(0deg) scale(1)',
                transformStyle: 'preserve-3d',
              }}
              onClick={() => setSelectedCert(selectedCert === index ? null : index)}
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/70 to-transparent" />

                <div className="absolute top-4 right-4">
                  <div className="p-2 bg-cyan-500 rounded-full">
                    <Award className="w-5 h-5 text-white" />
                  </div>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-2 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors duration-300">
                  {cert.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">
                  {cert.issuer}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-500 mb-4">
                  {cert.date}
                </p>

                <a
                  href={cert.credentialUrl}
                  className="inline-flex items-center gap-2 text-sm text-cyan-600 dark:text-cyan-400 hover:text-cyan-700 dark:hover:text-cyan-300 font-medium transition-colors duration-300"
                  onClick={(e) => e.stopPropagation()}
                >
                  View Credential
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>

              <div className="absolute inset-0 border-2 border-transparent group-hover:border-cyan-500 rounded-xl transition-colors duration-300 pointer-events-none" />
            </div>
          ))}
        </div>
      </div>

      {selectedCert !== null && (
        <div
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedCert(null)}
        >
          <div className="relative max-w-2xl w-full bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-2xl">
            <img
              src={certificates[selectedCert].image}
              alt={certificates[selectedCert].title}
              className="w-full h-96 object-cover"
            />
            <div className="p-8">
              <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-2">
                {certificates[selectedCert].title}
              </h3>
              <p className="text-slate-600 dark:text-slate-400 mb-1">
                Issued by: {certificates[selectedCert].issuer}
              </p>
              <p className="text-slate-500 dark:text-slate-500 mb-6">
                Date: {certificates[selectedCert].date}
              </p>
              <a
                href={certificates[selectedCert].credentialUrl}
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-full font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300"
              >
                View Credential
                <ExternalLink className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};


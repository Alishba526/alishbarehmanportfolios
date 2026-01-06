import { Mail, MessageCircle, Linkedin, Github, Send } from 'lucide-react';
import { useState } from 'react';

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const whatsappMessage = `Name: ${formData.name}%0AEmail: ${formData.email}%0AMessage: ${formData.message}`;
    const whatsappLink = `https://wa.me/923320405516?text=${whatsappMessage}`;
    window.open(whatsappLink, '_blank');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const contactMethods = [
    {
      icon: <Mail className="w-6 h-6" />,
      title: 'Email',
      value: 'alishbarehman526@gmail.com',
      link: 'mailto:alishbarehman526@gmail.com',
      color: 'from-accent to-blue-500',
    },
    {
      icon: <MessageCircle className="w-6 h-6" />,
      title: 'WhatsApp',
      value: 'Direct Chat',
      link: 'https://wa.me/923320405516',
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: <Linkedin className="w-6 h-6" />,
      title: 'LinkedIn',
      value: 'Connect',
      link: 'https://www.linkedin.com/in/alishba-rehman-29074821a/',
      color: 'from-blue-600 to-blue-700',
    },
    {
      icon: <Github className="w-6 h-6" />,
      title: 'GitHub',
      value: 'Follow',
      link: 'https://github.com/Alishba526',
      color: 'from-slate-700 to-slate-900',
    },
  ];

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-background transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-accent to-blue-500 bg-clip-text text-transparent">
            Get In Touch
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-accent to-blue-500 mx-auto rounded-full mb-4" />
          <p className="text-text-muted text-lg max-w-2xl mx-auto">
            Let's connect and create something amazing together
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-6">
            <div className="bg-primary rounded-xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-text-bright mb-6">
                Send me a message
              </h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-text-normal mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-primary border border-primary rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all duration-300 text-text-bright"
                    placeholder="Name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-text-normal mb-2">
                    Your Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-primary border border-primary rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all duration-300 text-text-bright"
                    placeholder="Enter your email"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-text-normal mb-2">
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 bg-primary border border-primary rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all duration-300 text-text-bright resize-none"
                    placeholder="Tell me about your project..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full px-8 py-4 bg-accent text-background rounded-lg font-semibold shadow-lg hover:shadow-accent/50 transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2"
                >
                  Send Message
                  <Send className="w-5 h-5" />
                </button>
              </form>
            </div>
          </div>

          <div className="space-y-6">
            <div className="grid gap-4">
              {contactMethods.map((method, index) => (
                <a
                  key={index}
                  href={method.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bg-primary rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 flex items-center gap-4"
                >
                  <div className={`p-4 bg-gradient-to-br ${method.color} rounded-lg text-background transform group-hover:scale-110 transition-transform duration-300`}>
                    {method.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-text-bright mb-1">
                      {method.title}
                    </h4>
                    <p className="text-sm text-text-muted">
                      {method.value}
                    </p>
                  </div>
                </a>
              ))}
            </div>

            <div className="bg-gradient-to-br from-accent to-blue-500 rounded-xl p-8 text-background shadow-lg">
              <h3 className="text-2xl font-bold mb-4">
                Let's Build Together
              </h3>
              <p className="mb-6 opacity-90">
                I'm always excited to work on new projects and collaborate with talented people. Whether you need a website, web application, or just want to chat about tech, feel free to reach out!
              </p>
              <div className="flex gap-4">
               
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

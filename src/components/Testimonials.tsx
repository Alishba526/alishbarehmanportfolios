import { Quote, Star } from 'lucide-react';

export const Testimonials = () => {
  const testimonials = [
    {
      name: 'AUN Malik',
      role: 'Founder',
      company: 'BrightTech Innovations',
      content: 'Working with Alishba Rehman Qureshi was a game-changer for our startup. She quickly understood our goals and delivered a sleek, responsive website that perfectly represents our brand.',
      avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 5,
    },
    {
      name: 'Sana Ahmed',
      role: 'Marketing Head',
      company: 'Creative Solutions Agency',
      content: 'Alishba is incredibly talented! From design to deployment, she handled every detail with perfection. Our landing pages now convert 3x better thanks to her UI/UX expertise.',
      avatar: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 5,
    },
    {
      name: 'AHMED Ali',
      role: 'Operations Manager',
      company: 'NextGen Digital',
      content: 'Alishba not only designed a beautiful interface but also automated several workflows for us using Google Scripts and Sheets. Her problem-solving approach saved us countless hours.',
      avatar: 'https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 5,
    },
    {
      name: 'Hira Khan',
      role: 'Business Owner',
      company: 'Boutique Studio',
      content: 'From logo design to website setup, Alishba handled everything flawlessly. Her creativity and attention to detail made my brand stand out beautifully online.',
      avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 5,
    },
    {
      name: 'Adeel Raza',
      role: 'Project Lead',
      company: 'Visionary Tech',
      content: 'I was impressed by how efficiently Alishba delivered our project. She combined design excellence with strong technical knowledge — truly a complete professional.',
      avatar: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 5,
    },
  ];

  return (
    <section id="testimonials" className="py-20 px-4 sm:px-6 lg:px-8 bg-background transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-accent to-blue-500 bg-clip-text text-transparent">
            What Clients Say About Alishba Rehman Qureshi
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-accent to-blue-500 mx-auto rounded-full mb-4" />
          <p className="text-text-muted text-lg max-w-2xl mx-auto">
            Real feedback from satisfied clients who experienced Alishba’s creativity, professionalism, and technical expertise.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="group relative bg-primary rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="absolute -top-4 -left-4 w-16 h-16 bg-gradient-to-br from-accent to-blue-500 rounded-full flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300">
                <Quote className="w-8 h-8 text-background" />
              </div>

              <div className="flex items-center gap-1 mb-4 ml-12">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              <p className="text-text-normal mb-6 leading-relaxed italic">
                "{testimonial.content}"
              </p>

              <div className="flex items-center gap-4">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-accent"
                />
                <div>
                  <h4 className="font-bold text-text-bright">
                    {testimonial.name}
                  </h4>
                  <p className="text-sm text-text-muted">
                    {testimonial.role} at {testimonial.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

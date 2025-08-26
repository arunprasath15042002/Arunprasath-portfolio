import React from 'react';
import { Code, Palette, Zap } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-gray-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            About Me
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-400 to-purple-400 mx-auto"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-bold text-white mb-6">
              Passionate About Creating Digital Experiences
            </h3>
            <p className="text-gray-300 mb-6 leading-relaxed">
              With over 3 years of experience in frontend development, I specialize in building 
              modern, responsive web applications using the latest technologies. I'm passionate 
              about creating intuitive user interfaces that provide exceptional user experiences.
            </p>
            <p className="text-gray-300 mb-8 leading-relaxed">
              I believe in writing clean, maintainable code and staying up-to-date with the latest 
              industry trends. When I'm not coding, you can find me exploring new technologies, 
              contributing to open-source projects, or sharing knowledge with the developer community.
            </p>
            
            <div className="grid sm:grid-cols-3 gap-4">
              <div className="text-center p-4 bg-gray-700 rounded-lg">
                <div className="text-2xl font-bold text-blue-400 mb-1">3+</div>
                <div className="text-gray-300 text-sm">Years Experience</div>
              </div>
              <div className="text-center p-4 bg-gray-700 rounded-lg">
                <div className="text-2xl font-bold text-purple-400 mb-1">50+</div>
                <div className="text-gray-300 text-sm">Projects Completed</div>
              </div>
              <div className="text-center p-4 bg-gray-700 rounded-lg">
                <div className="text-2xl font-bold text-green-400 mb-1">20+</div>
                <div className="text-gray-300 text-sm">Happy Clients</div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex items-start gap-4 p-6 bg-gray-700 rounded-lg">
              <div className="p-3 bg-blue-500/20 rounded-lg">
                <Code className="text-blue-400" size={24} />
              </div>
              <div>
                <h4 className="text-lg font-semibold text-white mb-2">Clean Code</h4>
                <p className="text-gray-300">
                  I write maintainable, scalable code following best practices and modern patterns.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 bg-gray-700 rounded-lg">
              <div className="p-3 bg-purple-500/20 rounded-lg">
                <Palette className="text-purple-400" size={24} />
              </div>
              <div>
                <h4 className="text-lg font-semibold text-white mb-2">UI/UX Focus</h4>
                <p className="text-gray-300">
                  I prioritize user experience and create interfaces that are both beautiful and functional.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 bg-gray-700 rounded-lg">
              <div className="p-3 bg-green-500/20 rounded-lg">
                <Zap className="text-green-400" size={24} />
              </div>
              <div>
                <h4 className="text-lg font-semibold text-white mb-2">Performance</h4>
                <p className="text-gray-300">
                  I optimize applications for speed and performance to ensure the best user experience.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
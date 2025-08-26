import React from 'react';
import { Github, Linkedin, Mail, Download } from 'lucide-react';

const Hero = () => {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="mb-8">
          <div className="w-32 h-32 mx-auto mb-8 rounded-full bg-gradient-to-r from-blue-400 to-purple-400 p-1">
            <div className="w-full h-full rounded-full bg-gray-800 flex items-center justify-center">
              <span className="text-4xl font-bold text-white">JS</span>
            </div>
          </div>
          
          <h1 className="text-4xl sm:text-6xl font-bold text-white mb-4">
            Frontend Developer
          </h1>
          
          <h2 className="text-xl sm:text-2xl text-gray-300 mb-6">
            Creating beautiful, responsive web experiences
          </h2>
          
          <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-8">
            I'm a passionate frontend developer specializing in React, TypeScript, and modern web technologies. 
            I love bringing ideas to life through clean code and intuitive user interfaces.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
          <button
            onClick={scrollToContact}
            className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-3 rounded-lg font-medium hover:from-blue-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105"
          >
            Get In Touch
          </button>
          
          <a
            href="#"
            className="flex items-center gap-2 text-gray-300 hover:text-white px-8 py-3 border border-gray-600 rounded-lg font-medium hover:border-gray-500 transition-all duration-300"
          >
            <Download size={20} />
            Download CV
          </a>
        </div>

        <div className="flex justify-center space-x-6">
          <a
            href="#"
            className="text-gray-400 hover:text-white transition-colors duration-300 transform hover:scale-110"
          >
            <Github size={24} />
          </a>
          <a
            href="#"
            className="text-gray-400 hover:text-white transition-colors duration-300 transform hover:scale-110"
          >
            <Linkedin size={24} />
          </a>
          <a
            href="#"
            className="text-gray-400 hover:text-white transition-colors duration-300 transform hover:scale-110"
          >
            <Mail size={24} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
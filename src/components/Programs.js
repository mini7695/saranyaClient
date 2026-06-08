import React from 'react';
import { GiLotus } from 'react-icons/gi';

const Programs = () => {
  const programs = [
    {
      title: "Foundation",
      level: "Beginners",
      desc: "An introduction to Adavus (basic steps), Mudras (hand gestures), and the fundamental postures of Bharatanatyam. Perfect for young learners and new adults.",
      duration: "1-2 Years"
    },
    {
      title: "Intermediate",
      level: "Intermediate",
      desc: "Focus on complex Jathis, expression (Abhinaya), and learning the first items of the Margam including Alarippu and Jatiswaram.",
      duration: "2-3 Years"
    },
    {
      title: "Arangetram Track",
      level: "Advanced",
      desc: "Intensive training preparing the dancer for their debut solo performance. Mastery of Varnam, Padams, and Thillana with live orchestra practice.",
      duration: "3+ Years"
    }
  ];

  return (
    <section id="classes" className="py-24 bg-light relative border-t border-gray-200">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <h3 className="text-secondary uppercase tracking-widest text-sm font-semibold mb-3">Structured Learning</h3>
            <h2 className="text-4xl md:text-5xl font-serif text-dark">Our <span className="text-primary italic">Programs</span></h2>
            <p className="text-gray-600 mt-4 leading-relaxed">
              We offer a systematic curriculum that honors the traditional Margam (path) of Bharatanatyam while ensuring each student develops perfect technique and profound expressive abilities.
            </p>
          </div>
          <a href="#contact" className="btn-outline shrink-0">Download Syllabus</a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {programs.map((prog, index) => (
            <div key={index} className="bg-white p-10 shadow-lg border-t-4 border-primary hover:-translate-y-2 transition-transform duration-300 relative overflow-hidden group">
              <GiLotus className="absolute -right-10 -bottom-10 w-48 h-48 text-secondary opacity-5 group-hover:opacity-10 transition-opacity duration-300" />
              
              <span className="text-xs font-bold uppercase tracking-widest text-secondary mb-2 block relative z-10">{prog.level}</span>
              <h4 className="text-2xl font-serif text-dark mb-4 relative z-10">{prog.title}</h4>
              <p className="text-gray-600 mb-8 text-sm leading-relaxed h-24 relative z-10">{prog.desc}</p>
              
              <div className="flex justify-between items-center border-t border-gray-100 pt-6 relative z-10">
                <span className="text-xs text-gray-400 uppercase font-semibold">{prog.duration}</span>
                <a href="#contact" className="text-primary text-sm font-bold uppercase tracking-wider hover:text-secondary transition-colors">Enroll →</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Programs;

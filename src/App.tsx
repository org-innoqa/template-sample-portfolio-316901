import React from 'react';
import { Github, Linkedin, Mail, ExternalLink } from 'lucide-react';

const projects = [
  { title: 'Fintech Dashboard', category: 'UI/UX', img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800' },
  { title: 'E-commerce App', category: 'Mobile', img: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800' },
  { title: 'Brand Identity', category: 'Branding', img: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&q=80&w=800' },
  { title: 'SaaS Platform', category: 'Product', img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800' },
];

export default function App() {
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 font-sans">
      <nav className="p-8 flex justify-between items-center">
        <span className="text-2xl font-bold tracking-tighter">ALEX.DESIGN</span>
        <div className="space-x-6 text-sm uppercase tracking-widest">
          <a href="#work" className="hover:text-accent transition">Work</a>
          <a href="#about" className="hover:text-accent transition">About</a>
          <a href="#contact" className="hover:text-accent transition">Contact</a>
        </div>
      </nav>

      <header className="px-8 py-24 max-w-5xl">
        <h1 className="text-7xl md:text-9xl font-black tracking-tighter leading-none mb-8">
          CRAFTING <span className="text-accent">DIGITAL</span> EXPERIENCES.
        </h1>
        <p className="text-xl text-neutral-400 max-w-2xl">
          I'm Alex, a freelance product designer focused on building intuitive, high-impact interfaces for modern startups.
        </p>
      </header>

      <section id="work" className="px-8 py-24">
        <h2 className="text-sm uppercase tracking-widest text-accent mb-12">Selected Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((p, i) => (
            <div key={i} className="group relative overflow-hidden rounded-lg cursor-pointer">
              <img src={p.img} alt={p.title} className="w-full h-96 object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-center items-center">
                <h3 className="text-3xl font-bold">{p.title}</h3>
                <p className="text-accent">{p.category}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="about" className="px-8 py-24 bg-neutral-900">
        <div className="max-w-3xl">
          <h2 className="text-5xl font-bold mb-8">About Me</h2>
          <p className="text-lg text-neutral-400 mb-8">
            With over 6 years of experience, I bridge the gap between user needs and business goals. I believe in clean code, minimal design, and solving complex problems with simple solutions.
          </p>
          <div className="flex flex-wrap gap-4">
            {['Figma', 'React', 'TypeScript', 'Tailwind', 'Framer Motion'].map(skill => (
              <span key={skill} className="px-4 py-2 border border-neutral-700 rounded-full text-sm">{skill}</span>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="px-8 py-24">
        <div className="max-w-xl">
          <h2 className="text-5xl font-bold mb-12">Let's work together.</h2>
          <form className="space-y-6">
            <input type="text" placeholder="Name" className="w-full bg-neutral-900 p-4 rounded border border-neutral-800 focus:border-accent outline-none" />
            <input type="email" placeholder="Email" className="w-full bg-neutral-900 p-4 rounded border border-neutral-800 focus:border-accent outline-none" />
            <textarea placeholder="Message" rows={4} className="w-full bg-neutral-900 p-4 rounded border border-neutral-800 focus:border-accent outline-none"></textarea>
            <button className="bg-accent text-black font-bold px-8 py-4 rounded hover:bg-white transition">Send Message</button>
          </form>
          <div className="flex gap-6 mt-12">
            <Github className="hover:text-accent cursor-pointer" />
            <Linkedin className="hover:text-accent cursor-pointer" />
            <Mail className="hover:text-accent cursor-pointer" />
          </div>
        </div>
      </section>
    </div>
  );
}
import React, { useState } from 'react';
import { Github, Linkedin, Mail, ExternalLink } from 'lucide-react';
import { db } from './lib/db';

export default function App() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await db.insert('messages', formData);
      setStatus('Message sent successfully!');
      setFormData({ name: '', email: '', message: '' });
    } catch (err) {
      setStatus('Error sending message.');
    }
  };

  return (
    <div className="min-h-screen p-8 max-w-4xl mx-auto">
      <header className="mb-16">
        <h1 className="text-4xl font-bold mb-4">John Doe</h1>
        <p className="text-xl text-slate-600">Full Stack Developer & Designer</p>
      </header>

      <section className="mb-16">
        <h2 className="text-2xl font-semibold mb-4">About Me</h2>
        <p className="text-slate-700 leading-relaxed">
          Passionate developer with 5+ years of experience building scalable web applications. 
          I love turning complex problems into simple, beautiful, and intuitive designs.
        </p>
      </section>

      <section className="mb-16">
        <h2 className="text-2xl font-semibold mb-6">Projects</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {[1, 2].map((i) => (
            <div key={i} className="border p-6 rounded-lg shadow-sm hover:shadow-md transition">
              <h3 className="font-bold text-lg mb-2">Project {i}</h3>
              <p className="text-slate-600 mb-4">A brief description of the project and the technologies used.</p>
              <a href="#" className="flex items-center gap-2 text-blue-600 hover:underline">
                View Project <ExternalLink size={16} />
              </a>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-6">Contact Me</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input 
            required 
            placeholder="Name" 
            className="w-full p-3 border rounded" 
            value={formData.name} 
            onChange={e => setFormData({...formData, name: e.target.value})}
          />
          <input 
            required 
            type="email" 
            placeholder="Email" 
            className="w-full p-3 border rounded" 
            value={formData.email} 
            onChange={e => setFormData({...formData, email: e.target.value})}
          />
          <textarea 
            required 
            placeholder="Message" 
            className="w-full p-3 border rounded h-32" 
            value={formData.message} 
            onChange={e => setFormData({...formData, message: e.target.value})}
          />
          <button className="bg-slate-900 text-white px-6 py-2 rounded hover:bg-slate-800">Send</button>
          {status && <p className="text-sm font-medium">{status}</p>}
        </form>
      </section>
    </div>
  );
}
import React, { useState } from 'react';
import { ArrowRight, User, Mail, Phone, MessageSquare } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Data Submitted:", formData);
    alert("Form Submit Ho Gaya!");
  };

  return (
    <div className="min-h-screen bg-cyan-50 flex items-center justify-center p-6">
      <form 
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 border border-gray-100"
      >
        <h2 className="text-3xl font-extrabold text-gray-800 mb-2">Get in Touch</h2>
        <p className="text-gray-500 mb-8">Please fill the form to contact us.</p>

        <div className="space-y-5">
         
          <div className="relative">
            <label className="text-sm font-semibold text-gray-700 block mb-1">Full Name</label>
            <div className="relative">
              <User className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <input 
                type="text" name="name" value={formData.name} onChange={handleChange}
               
                className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all"
                required
              />
            </div>
          </div>

         
          <div className="relative">
            <label className="text-sm font-semibold text-gray-700 block mb-1">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <input 
                type="email" name="email" value={formData.email} onChange={handleChange}
                
                className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all"
                required
              />
            </div>
          </div>

       
          <div className="relative">
            <label className="text-sm font-semibold text-gray-700 block mb-1">Mobile Number</label>
            <div className="relative">
              <Phone className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <input 
                type="tel" name="mobile" value={formData.mobile} onChange={handleChange}
               
                className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all"
                required
              />
            </div>
          </div>

         
          <div className="relative">
            <label className="text-sm font-semibold text-gray-700 block mb-1">Message</label>
            <div className="relative">
              <MessageSquare className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <textarea 
                name="message" value={formData.message} onChange={handleChange}
                
                className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all resize-none"
                required
              ></textarea>
            </div>
          </div>

          
          <button 
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl shadow-lg flex items-center justify-center gap-2 group transition-all transform active:scale-95"
          >
            Send Message
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </form>
    </div>
  );
};

export default Contact;
import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const screens = [
  'intro',
  'service',
  'description',
  'budget',
  'contact',
];

export default function WhiteBlueFormFlow() {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState({
    service: '',
    description: '',
    budget: '',
    name: '',
    email: '',
    company: ''
  });

  const textAreaRef = useRef(null);

  const next = () => setStep((prev) => Math.min(prev + 1, screens.length - 1));
  const prev = () => setStep((prev) => Math.max(prev - 1, 0));

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      next();
    }
  };

  useEffect(() => {
    if (textAreaRef.current) {
      textAreaRef.current.style.height = 'auto';
      textAreaRef.current.style.height = textAreaRef.current.scrollHeight + 'px';
    }
  }, [formData.description]);

  const serviceOptions = [
    { key: 'A', title: 'Build New Solutions', img: 'https://placehold.co/250x250' },
    { key: 'B', title: 'Fix/Enhance Software', img: 'https://placehold.co/250x250' },
    { key: 'C', title: 'Expert Consulting', img: 'https://placehold.co/250x250' },
    { key: 'D', title: 'Amazon PII Access Support', img: 'https://placehold.co/250x250' },
  ];

  return (
    <div className="bg-white h-screen w-screen flex items-center justify-center p-4 text-blue-700">
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -100 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-3xl flex flex-col justify-center"
        >
          {step === 0 && (
            <div className="text-center space-y-6">
              <h1 className="text-2xl font-bold">Hi there! Ready to boost your marketplace performance?</h1>
              <p className="text-gray-600">We're here to make it happen in just three simple steps.</p>
              <button onClick={next} className="bg-blue-600 text-white px-6 py-3 rounded-md">Great, let's start!</button>
              <p className="text-sm mt-2">⏱ Takes 1 minute</p>
            </div>
          )}

          {step === 1 && (
            <div className="space-y-4">
              <h2 className="text-xl font-semibold">Select the service that fits your needs:</h2>
              <p className="text-sm text-gray-600">Let us know how we can best support you.</p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                {serviceOptions.map((option) => (
                  <div
                    key={option.title}
                    className={`border rounded-md overflow-hidden cursor-pointer transition transform hover:scale-105 ${formData.service === option.title ? 'border-blue-600 shadow-lg' : 'border-gray-300'}`}
                    onClick={() => setFormData((prev) => ({ ...prev, service: option.title }))}
                  >
                    <img src={option.img} alt={option.title} className="w-full h-40 object-cover" />
                    <div className="p-2 bg-white text-center font-semibold">{option.key}. {option.title}</div>
                  </div>
                ))}
              </div>
              <button onClick={next} className="mt-6 bg-blue-600 text-white px-6 py-2 rounded">OK</button>
            </div>
          )}

          {step === 2 && (
            <div className="flex flex-col justify-center space-y-4 h-full">
              <h2 className="text-xl font-semibold">Please provide a brief description of the solution you'd like to build:</h2>
              <p className="text-gray-600 text-sm">Share your <strong>ideas</strong>, <strong>goals</strong>, or any <strong>features</strong> you have in mind. Don’t worry if you’re unsure about the details—we’ll delve deeper into the specifics later.</p>
              <textarea
                ref={textAreaRef}
                name="description"
                value={formData.description}
                onChange={handleChange}
                onKeyDown={handleKeyDown}
                className="w-full text-lg p-2 border-0 border-b border-blue-400 rounded-none focus:outline-none focus:ring-0 focus:border-blue-600 placeholder:text-gray-400 resize-none overflow-hidden"
                placeholder="I want automation in summarizing team meetings."
              />
              <p className="text-xs text-gray-500">Shift ⇧ + Enter ↵ to make a line break</p>
              <button onClick={next} className="bg-blue-600 text-white px-6 py-2 rounded">OK <span className="text-xs ml-2">press Enter ↵</span></button>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <h2 className="text-xl font-semibold">What is your estimated budget for this solution?</h2>
              <select
                name="budget"
                value={formData.budget}
                onChange={handleChange}
                className="w-full p-3 border border-blue-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select a range</option>
                <option>$10,000 to $25,000 USD</option>
                <option>$25,000 to $50,000 USD</option>
                <option>$50,000 to $100,000 USD</option>
                <option>Over $100,000 USD</option>
              </select>
              <button onClick={next} className="bg-blue-600 text-white px-6 py-2 rounded">OK</button>
            </div>
          )}

          {step === 4 && (
            <div className="flex flex-col justify-center space-y-4 h-full">
              <h2 className="text-xl font-semibold">Please let us know how we can contact you to discuss the next steps:</h2>
              <div className="space-y-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-1">Full name *</label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Jane Smith"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full text-lg p-2 border-0 border-b border-blue-400 rounded-none focus:outline-none focus:ring-0 focus:border-blue-600 placeholder:text-gray-400"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-1">Email *</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="name@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full text-lg p-2 border-0 border-b border-blue-400 rounded-none focus:outline-none focus:ring-0 focus:border-blue-600 placeholder:text-gray-400"
                  />
                </div>
                <div>
                  <label htmlFor="company" className="block text-sm font-medium mb-1">Company *</label>
                  <input
                    type="text"
                    name="company"
                    placeholder="Nestle Co."
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full text-lg p-2 border-0 border-b border-blue-400 rounded-none focus:outline-none focus:ring-0 focus:border-blue-600 placeholder:text-gray-400"
                  />
                </div>
              </div>
              <button onClick={() => alert("Form submitted!" + JSON.stringify(formData, null, 2))} className="bg-blue-600 text-white px-6 py-2 rounded self-start">Submit</button>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
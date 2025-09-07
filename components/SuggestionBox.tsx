'use client';

import React, { useState } from 'react';

const SuggestionBox: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    suggestion: '',
    consent: false,
  });

 const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
  const { name, value, type } = e.target;
  setFormData(prev => ({
    ...prev,
    [name]: type === 'checkbox'
      ? (e.target as HTMLInputElement).checked
      : value,
  }));
};

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log(formData); // Replace this with actual submission logic
  };

  const inputClass =
    'w-full border border-[#5e1d1d] rounded-md px-4 py-3 mb-4 bg-white placeholder-gray-400 text-black focus:outline-none';

  const textareaClass =
    'w-full border border-[#5e1d1d] rounded-md px-4 py-3 mb-4 resize-none bg-white placeholder-gray-400 text-black focus:outline-none';

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f9f9f9] px-4">
      <form
        onSubmit={handleSubmit}
        className="max-w-xl w-full bg-white p-8 rounded-md shadow-sm"
      >
        <h2 className="text-2xl font-semibold text-center text-[#163a3a] mb-2">Suggestion Box</h2>
        <p className="text-center text-sm text-gray-600 mb-6">
          Have a personalization idea? Share your custom request below and we'll make it happen!!
        </p>

        <input
          type="text"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
          className={inputClass}
        />

        <input
          type="email"
          name="email"
          placeholder="Email *"
          required
          value={formData.email}
          onChange={handleChange}
          className={inputClass}
        />

        <input
          type="tel"
          name="phone"
          placeholder="Phone number"
          value={formData.phone}
          onChange={handleChange}
          className={inputClass}
        />

        <textarea
          name="suggestion"
          placeholder="Your Suggestion"
          value={formData.suggestion}
          onChange={handleChange}
          rows={4}
          className={textareaClass}
        />

        <div className="flex items-start mb-6 text-sm text-gray-600">
          <input
            type="checkbox"
            name="consent"
            checked={formData.consent}
            onChange={handleChange}
            className="mr-2 mt-1 border border-[#5e1d1d] rounded-sm"
            required
          />
          <span>
            By submitting this form, I agree that my contact details may be used for marketing and
            calling purposes by the company."
          </span>
        </div>

        <div className="text-center">
          <button
            type="submit"
            className="bg-[#e8d4c1] text-[#163a3a] px-6 py-2 rounded-md transition-none"
          >
            Send
          </button>
        </div>
      </form>
    </div>
  );
};

export default SuggestionBox;

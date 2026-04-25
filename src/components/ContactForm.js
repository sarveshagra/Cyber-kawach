import React, { useState } from 'react';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    fraudType: '',
    description: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const fraudTypes = [
    "बैंक फ्रॉड",
    "UPI/ऑनलाइन पेमेंट फ्रॉड",
    "फिशिंग/ईमेल फ्रॉड",
    "सोशल मीडिया फ्रॉड",
    "ऑनलाइन शॉपिंग फ्रॉड",
    "लॉटरी/इनाम स्कैम",
    "KYC फ्रॉड",
    "अन्य",
  ];

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "कृपया अपना नाम दर्ज करें";
    if (!formData.email.trim()) {
      newErrors.email = "कृपया ईमेल दर्ज करें";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "कृपया सही ईमेल दर्ज करें";
    }
    if (!formData.phone.trim()) {
      newErrors.phone = "कृपया फोन नंबर दर्ज करें";
    } else if (!/^\d{10}$/.test(formData.phone.replace(/\s/g, ''))) {
      newErrors.phone = "कृपया 10 अंकों का फोन नंबर दर्ज करें";
    }
    if (!formData.fraudType) newErrors.fraudType = "कृपया फ्रॉड का प्रकार चुनें";
    if (!formData.description.trim()) newErrors.description = "कृपया विवरण दर्ज करें";
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
    setFormData({ name: '', email: '', phone: '', fraudType: '', description: '' });
    setTimeout(() => setSubmitted(false), 5000);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const inputClasses = (fieldName) =>
    `w-full bg-white/5 border ${
      errors[fieldName] ? 'border-red-500/50' : 'border-white/10'
    } rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-primary-500/50 focus:ring-1 focus:ring-primary-500/25 transition-all text-sm`;

  return (
    <section id="contact" className="bg-cyber-dark py-20 md:py-28 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary-500/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-cyber-accent/5 rounded-full blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left Column - Info */}
          <div>
            <div className="inline-flex items-center space-x-2 bg-primary-500/10 border border-primary-500/20 rounded-full px-4 py-2 mb-4">
              <span>📋</span>
              <span className="text-primary-300 text-sm font-medium">शिकायत दर्ज करें</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-black text-white mb-4">
              साइबर अपराध की{' '}
              <span className="bg-gradient-to-r from-cyber-accent to-primary-400 bg-clip-text text-transparent">
                रिपोर्ट करें
              </span>
            </h2>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              अगर आप किसी साइबर अपराध या ऑनलाइन धोखाधड़ी का शिकार हुए हैं, तो नीचे दिए गए फॉर्म
              के माध्यम से अपनी शिकायत दर्ज करें। हम आपकी मदद करेंगे।
            </p>

            {/* Emergency Info */}
            <div className="space-y-4">
              <div className="bg-red-500/10 border border-red-500/20 rounded-2xl p-5">
                <h4 className="text-red-400 font-bold mb-2 flex items-center space-x-2">
                  <span>🚨</span>
                  <span>आपातकालीन सहायता</span>
                </h4>
                <p className="text-gray-400 text-sm mb-3">
                  तत्काल सहायता के लिए साइबर क्राइम हेल्पलाइन पर कॉल करें
                </p>
                <div className="flex items-center space-x-3">
                  <span className="bg-red-500/20 text-red-300 font-mono font-bold text-xl px-4 py-2 rounded-lg">
                    1930
                  </span>
                  <span className="text-gray-500 text-sm">(24x7 उपलब्ध)</span>
                </div>
              </div>

              <div className="bg-primary-500/10 border border-primary-500/20 rounded-2xl p-5">
                <h4 className="text-primary-400 font-bold mb-2 flex items-center space-x-2">
                  <span>🌐</span>
                  <span>ऑनलाइन शिकायत</span>
                </h4>
                <p className="text-gray-400 text-sm mb-2">
                  राष्ट्रीय साइबर अपराध रिपोर्टिंग पोर्टल
                </p>
                <a
                  href="https://cybercrime.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-400 hover:text-primary-300 text-sm font-medium underline underline-offset-4"
                >
                  cybercrime.gov.in →
                </a>
              </div>

              <div className="bg-cyber-accent/10 border border-cyber-accent/20 rounded-2xl p-5">
                <h4 className="text-cyber-accent font-bold mb-2 flex items-center space-x-2">
                  <span>📧</span>
                  <span>ईमेल सहायता</span>
                </h4>
                <p className="text-gray-400 text-sm">
                  support@cyberkavach.in
                </p>
              </div>
            </div>
          </div>

          {/* Right Column - Form */}
          <div>
            {submitted ? (
              <div className="bg-green-500/10 border border-green-500/20 rounded-2xl p-8 text-center animate-[fadeIn_0.5s_ease-in]">
                <div className="text-6xl mb-4">✅</div>
                <h3 className="text-green-400 font-bold text-2xl mb-2">
                  शिकायत दर्ज हो गई!
                </h3>
                <p className="text-gray-400">
                  आपकी शिकायत सफलतापूर्वक दर्ज कर ली गई है। हम जल्द ही आपसे संपर्क करेंगे।
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-gray-300 text-sm font-medium mb-2">
                    पूरा नाम *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="अपना पूरा नाम लिखें"
                    className={inputClasses('name')}
                  />
                  {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-gray-300 text-sm font-medium mb-2">
                      ईमेल *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="email@example.com"
                      className={inputClasses('email')}
                    />
                    {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                  </div>
                  <div>
                    <label className="block text-gray-300 text-sm font-medium mb-2">
                      फोन नंबर *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="10 अंकों का नंबर"
                      className={inputClasses('phone')}
                    />
                    {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone}</p>}
                  </div>
                </div>

                <div>
                  <label className="block text-gray-300 text-sm font-medium mb-2">
                    फ्रॉड का प्रकार *
                  </label>
                  <select
                    name="fraudType"
                    value={formData.fraudType}
                    onChange={handleChange}
                    className={`${inputClasses('fraudType')} appearance-none cursor-pointer`}
                  >
                    <option value="" className="bg-slate-800">फ्रॉड का प्रकार चुनें</option>
                    {fraudTypes.map((type, index) => (
                      <option key={index} value={type} className="bg-slate-800">
                        {type}
                      </option>
                    ))}
                  </select>
                  {errors.fraudType && <p className="text-red-400 text-xs mt-1">{errors.fraudType}</p>}
                </div>

                <div>
                  <label className="block text-gray-300 text-sm font-medium mb-2">
                    विस्तृत विवरण *
                  </label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="क्या हुआ, कब हुआ, कितने पैसे का नुकसान हुआ - सब कुछ विस्तार से बताएं..."
                    rows={5}
                    className={inputClasses('description')}
                  />
                  {errors.description && <p className="text-red-400 text-xs mt-1">{errors.description}</p>}
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-primary-600 to-primary-500 hover:from-primary-500 hover:to-primary-400 text-white font-bold py-4 rounded-xl shadow-lg shadow-primary-500/25 hover:shadow-primary-500/40 transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98]"
                >
                  शिकायत दर्ज करें →
                </button>

                <p className="text-gray-500 text-xs text-center">
                  आपकी जानकारी पूरी तरह सुरक्षित रहेगी और किसी के साथ साझा नहीं की जाएगी।
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;

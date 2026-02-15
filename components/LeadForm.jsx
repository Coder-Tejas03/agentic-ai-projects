import { useState } from 'react';
import { motion } from 'framer-motion';

const initialFormState = {
  name: '',
  email: '',
  phone: '',
  interest: '',
};

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function LeadForm() {
  const [formData, setFormData] = useState(initialFormState);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validateForm = () => {
    if (!formData.name || !formData.email || !formData.phone || !formData.interest) {
      return 'Please fill in all required fields.';
    }

    if (!emailRegex.test(formData.email)) {
      return 'Please enter a valid email address.';
    }

    return '';
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');

    const validationError = validateForm();
    if (validationError) {
      setErrorMessage(validationError);
      return;
    }

    setLoading(true);

    try {
      const response = await fetch('http://localhost:5000/api/leads', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.status === 201) {
        setSuccessMessage(data.message || 'Welcome to the VIP Circle!');
        setFormData(initialFormState);
        return;
      }

      if (response.status === 409 || response.status === 400) {
        const mappedError = Array.isArray(data.details)
          ? data.details.join(' ')
          : data.error || 'Unable to submit your details right now.';
        setErrorMessage(mappedError);
        return;
      }

      setErrorMessage(data.error || 'Something went wrong. Please try again later.');
    } catch (error) {
      setErrorMessage('Unable to connect to the server. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ y: 50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-md bg-white/10 backdrop-blur-md border border-white/20 shadow-xl rounded-2xl p-6"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <h2 className="text-2xl font-semibold text-[#1B3022]">Join the Purnaswad VIP Circle</h2>

        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Name"
          className="w-full rounded-lg border border-[#9E4638]/30 bg-white px-4 py-3 text-[#1B3022] outline-none focus:border-[#9E4638]"
        />

        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Email"
          className="w-full rounded-lg border border-[#9E4638]/30 bg-white px-4 py-3 text-[#1B3022] outline-none focus:border-[#9E4638]"
        />

        <input
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          placeholder="Phone"
          className="w-full rounded-lg border border-[#9E4638]/30 bg-white px-4 py-3 text-[#1B3022] outline-none focus:border-[#9E4638]"
        />

        <select
          name="interest"
          value={formData.interest}
          onChange={handleChange}
          className="w-full rounded-lg border border-[#9E4638]/30 bg-white px-4 py-3 text-[#1B3022] outline-none focus:border-[#9E4638]"
        >
          <option value="">Select Interest</option>
          <option value="Festive Gifting">Festive Gifting</option>
          <option value="Daily Snacking">Daily Snacking</option>
          <option value="Health Conscious">Health Conscious</option>
        </select>

        {errorMessage ? <p className="rounded-md bg-red-100 px-3 py-2 text-sm text-red-700">{errorMessage}</p> : null}
        {successMessage ? (
          <p className="rounded-md bg-green-100 px-3 py-2 text-sm text-green-700">{successMessage}</p>
        ) : null}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-[#9E4638] px-4 py-3 font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {loading ? 'Loading...' : 'Join VIP Circle'}
        </button>
      </form>
    </motion.div>
  );
}

export default LeadForm;

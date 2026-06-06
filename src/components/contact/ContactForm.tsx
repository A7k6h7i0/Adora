import { motion } from 'framer-motion';
import { useState, type FormEvent } from 'react';

export function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('sending');
    setTimeout(() => {
      setStatus('sent');
      (e.target as HTMLFormElement).reset();
      setTimeout(() => setStatus('idle'), 3000);
    }, 1500);
  };

  return (
    <div className="rounded bg-white p-8 shadow-md">
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className="mb-1.5 block text-[13px] font-bold text-gray-800">
              Your Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              placeholder="John Doe"
              className="w-full rounded border border-gray-200 bg-adora-light px-3.5 py-2.5 text-sm outline-none transition focus:border-adora-red focus:ring-2 focus:ring-adora-red/10"
            />
          </div>
          <div>
            <label htmlFor="email" className="mb-1.5 block text-[13px] font-bold text-gray-800">
              Your Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              placeholder="john@example.com"
              className="w-full rounded border border-gray-200 bg-adora-light px-3.5 py-2.5 text-sm outline-none transition focus:border-adora-red focus:ring-2 focus:ring-adora-red/10"
            />
          </div>
        </div>
        <div>
          <label htmlFor="subject" className="mb-1.5 block text-[13px] font-bold text-gray-800">
            Subject
          </label>
          <input
            id="subject"
            name="subject"
            type="text"
            required
            placeholder="How can we help?"
            className="w-full rounded border border-gray-200 bg-adora-light px-3.5 py-2.5 text-sm outline-none transition focus:border-adora-red focus:ring-2 focus:ring-adora-red/10"
          />
        </div>
        <div>
          <label htmlFor="message" className="mb-1.5 block text-[13px] font-bold text-gray-800">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={5}
            placeholder="Write your message here..."
            className="w-full resize-y rounded border border-gray-200 bg-adora-light px-3.5 py-2.5 text-sm outline-none transition focus:border-adora-red focus:ring-2 focus:ring-adora-red/10"
          />
        </div>
        <motion.button
          type="submit"
          disabled={status === 'sending'}
          className="rounded bg-adora-red px-8 py-3 text-sm font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-adora-red-dark disabled:opacity-70"
          whileTap={{ scale: 0.98 }}
          animate={{
            backgroundColor: status === 'sent' ? '#2ecc71' : undefined,
          }}
        >
          {status === 'sending' ? 'Sending...' : status === 'sent' ? 'Message Sent!' : 'Send Message'}
        </motion.button>
      </form>
    </div>
  );
}

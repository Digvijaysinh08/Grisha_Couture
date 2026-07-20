import { FaQuoteLeft, FaStar } from 'react-icons/fa';

export default function TestimonialCard({ testimonial }) {
  return (
    <div className="bg-white rounded-2xl p-8 shadow-luxury h-full flex flex-col">
      <FaQuoteLeft className="text-gold text-2xl mb-4" />
      <p className="text-charcoal/80 flex-1 leading-relaxed">{testimonial.message}</p>
      <div className="mt-6 flex items-center justify-between">
        <div>
          <p className="font-semibold">{testimonial.name}</p>
          <p className="text-sm text-charcoal/50">
            {testimonial.company}{testimonial.company && testimonial.country ? ', ' : ''}{testimonial.country}
          </p>
        </div>
        <div className="flex text-gold">
          {Array.from({ length: testimonial.rating || 5 }).map((_, i) => <FaStar key={i} />)}
        </div>
      </div>
    </div>
  );
}

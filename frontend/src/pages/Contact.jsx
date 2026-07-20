import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock } from 'react-icons/fa';
import SEO from '../components/SEO';
import SectionHeading from '../components/SectionHeading';
import { submitInquiry } from '../api/endpoints';

export default function Contact() {
  const location = useLocation();
  const prefilledProduct = location.state?.product;
  const { register, handleSubmit, reset, formState: { errors } } = useForm();
  const [status, setStatus] = useState(null);

  const onSubmit = async (formData) => {
    setStatus('loading');
    try {
      await submitInquiry({
        type: prefilledProduct ? 'quote' : 'contact',
        ...formData,
      });
      setStatus('success');
      reset();
    } catch (err) {
      setStatus('error');
    }
  };

  return (
    <div>
      <SEO title="Contact Us" description="Get in touch with Grisha Couture for wholesale fabric inquiries, quote requests, and samples." />

      <section className="bg-charcoal text-white py-20">
        <div className="container-lux text-center">
          <p className="text-gold uppercase tracking-widest text-sm mb-3">Get In Touch</p>
          <h1 className="text-4xl md:text-5xl font-display font-semibold">Contact Us</h1>
        </div>
      </section>

      <section className="section">
        <div className="container-lux grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="space-y-8">
            <SectionHeading title="Reach Out" center={false} />
            <ContactInfo icon={FaMapMarkerAlt} label="Address" value="Surat, Gujarat, India" />
            <ContactInfo icon={FaPhone} label="Phone" value="+91 92747 08844" />
            <ContactInfo icon={FaEnvelope} label="Email" value="info@grishacouture.com" />
            <ContactInfo icon={FaClock} label="Business Hours" value="Mon - Sat: 9:00 AM - 7:00 PM IST" />

            <div className="rounded-2xl overflow-hidden shadow-luxury h-64">
              <iframe
                title="Grisha Couture Location"
                src="https://maps.google.com/maps?q=Surat,Gujarat,India&t=&z=12&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                loading="lazy"
              />
            </div>
          </div>

          <div className="lg:col-span-2 bg-white rounded-2xl shadow-luxury p-8 md:p-10">
            <h3 className="font-display text-2xl mb-6">Send Us an Inquiry</h3>

            {status === 'success' && (
              <p className="mb-6 text-green-600 bg-green-50 border border-green-200 rounded-xl px-4 py-3 text-sm">
                Thank you! Your inquiry has been submitted. Our export team will contact you shortly.
              </p>
            )}
            {status === 'error' && (
              <p className="mb-6 text-red-600 bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-sm">
                Something went wrong submitting your inquiry. Please try again or reach us on WhatsApp.
              </p>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Field label="Full Name" error={errors.name}>
                <input {...register('name', { required: 'Name is required' })} className="input" />
              </Field>
              <Field label="Email" error={errors.email}>
                <input type="email" {...register('email', { required: 'Email is required' })} className="input" />
              </Field>
              <Field label="Phone" error={errors.phone}>
                <input {...register('phone')} className="input" />
              </Field>
              <Field label="Company Name" error={errors.company}>
                <input {...register('company')} className="input" />
              </Field>
              <Field label="Country" error={errors.country}>
                <input {...register('country')} className="input" />
              </Field>
              <Field label="Estimated Quantity" error={errors.quantity}>
                <input {...register('quantity')} placeholder="e.g. 500 meters" className="input" />
              </Field>
              <Field label="Message" error={errors.message} full>
                <textarea
                  rows={5}
                  defaultValue={prefilledProduct ? `I'm interested in "${prefilledProduct}". Please share more details and pricing.` : ''}
                  {...register('message', { required: 'Message is required' })}
                  className="input"
                />
              </Field>

              <button type="submit" disabled={status === 'loading'} className="btn-primary md:col-span-2 justify-self-start disabled:opacity-50">
                {status === 'loading' ? 'Submitting...' : 'Submit Inquiry'}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}

function ContactInfo({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-4">
      <Icon className="text-gold text-xl mt-1" />
      <div>
        <p className="text-xs uppercase tracking-wide text-charcoal/40">{label}</p>
        <p className="font-medium">{value}</p>
      </div>
    </div>
  );
}

function Field({ label, error, children, full }) {
  return (
    <div className={full ? 'md:col-span-2' : ''}>
      <label className="text-xs uppercase tracking-wide text-charcoal/50 block mb-2">{label}</label>
      {children}
      {error && <p className="text-red-500 text-xs mt-1">{error.message}</p>}
    </div>
  );
}

'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { CheckCircle2 } from 'lucide-react';
import { useUIStore } from '@/store/useUIStore';
import { Modal } from '@/components/ui/Modal';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { Select } from '@/components/ui/Select';
import { Button } from '@/components/ui/Button';

const consultationSchema = z.object({
  fullName: z.string().min(2, 'Full name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(7, 'Please enter a valid phone number'),
  practiceArea: z.string().min(1, 'Please select a practice area'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type ConsultationForm = z.infer<typeof consultationSchema>;

export const ConsultationModal: React.FC = () => {
  const { isConsultationOpen, closeConsultation } = useUIStore();
  const [isSubmitted, setIsSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ConsultationForm>({
    resolver: zodResolver(consultationSchema),
  });

  const onSubmit = async (data: ConsultationForm) => {
    // Simulate network API submission
    await new Promise((resolve) => setTimeout(resolve, 1200));
    console.log('Consultation Submitted:', data);
    setIsSubmitted(true);
  };

  const handleClose = () => {
    closeConsultation();
    setTimeout(() => {
      setIsSubmitted(false);
      reset();
    }, 400);
  };

  return (
    <Modal
      isOpen={isConsultationOpen}
      onClose={handleClose}
      title="Schedule Confidential Advisory"
      subtitle="Connect with a Senior Managing Partner at Cosmos Law Associates"
      maxWidth="lg"
    >
      {isSubmitted ? (
        <div className="py-10 text-center font-sans">
          <div className="w-16 h-16 rounded-full bg-gold/15 text-gold flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h4 className="font-serif text-2xl font-semibold text-navy-deep">Consultation Request Confirmed</h4>
          <p className="mt-2 text-sm text-body-muted max-w-md mx-auto">
            Thank you for reaching out to Cosmos Law Associates. Our senior legal advisory desk will contact you within 4 business hours.
          </p>
          <Button variant="primary" className="mt-6" onClick={handleClose}>
            Close Window
          </Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input
            label="Full Name"
            placeholder="e.g. Lord Alistair Sterling"
            error={errors.fullName?.message}
            {...register('fullName')}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Work Email"
              type="email"
              placeholder="name@company.com"
              error={errors.email?.message}
              {...register('email')}
            />
            <Input
              label="Phone Number"
              type="tel"
              placeholder="+1 (555) 019-2834"
              error={errors.phone?.message}
              {...register('phone')}
            />
          </div>
          <Select
            label="Practice Specialization Needed"
            placeholder="Select practice area"
            options={[
              { label: 'Corporate Law & Mergers', value: 'corporate-law' },
              { label: 'High-Stakes Civil Litigation', value: 'civil-litigation' },
              { label: 'Intellectual Property & Patents', value: 'intellectual-property' },
              { label: 'Cyber Law & Data Privacy', value: 'cyber-law' },
              { label: 'Real Estate & Infrastructure', value: 'real-estate' },
              { label: 'International Arbitration', value: 'arbitration' },
            ]}
            error={errors.practiceArea?.message}
            {...register('practiceArea')}
          />
          <Textarea
            label="Brief Overview of Matter"
            placeholder="Provide relevant high-level details regarding your corporate or legal inquiry..."
            rows={3}
            error={errors.message?.message}
            {...register('message')}
          />
          <div className="pt-2 flex justify-end space-x-3">
            <Button type="button" variant="ghost" onClick={handleClose}>
              Cancel
            </Button>
            <Button type="submit" variant="gold" isLoading={isSubmitting}>
              Submit Request
            </Button>
          </div>
        </form>
      )}
    </Modal>
  );
};

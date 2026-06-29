import React, { useState, useEffect, useRef } from 'react';
import {
  User,
  Phone,
  MapPin,
  Briefcase,
  FileText,
  Calendar,
  Upload,
  CheckCircle,
  Clock,
  Trash2,
  X,
  Plus
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Booking } from '../types';

interface BookingFormProps {
  selectedService: string;
  setSelectedService: (serviceName: string) => void;
}

export default function BookingForm({ selectedService, setSelectedService }: BookingFormProps) {
  // Form values
  const [name, setName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [imageName, setImageName] = useState<string | null>(null);

  // Status and logs
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedBooking, setSubmittedBooking] = useState<Booking | null>(null);
  const [pastBookings, setPastBookings] = useState<Booking[]>([]);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Load existing bookings from localStorage
  useEffect(() => {
    const stored = localStorage.getItem('artisanxpress_bookings');
    if (stored) {
      try {
        setPastBookings(JSON.parse(stored));
      } catch (e) {
        console.error('Error loading past bookings', e);
      }
    }
  }, []);

  // Sync selectedService prop with local select field
  useEffect(() => {
    if (selectedService) {
      setErrors((prev) => ({ ...prev, serviceNeeded: '' }));
    }
  }, [selectedService]);

  // Handle image loading & Base64 conversion
  const handleImageFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      setErrors((prev) => ({ ...prev, image: 'Please select an image file (PNG/JPG).' }));
      return;
    }

    if (file.size > 2 * 1024 * 1024) { // 2MB limit
      setErrors((prev) => ({ ...prev, image: 'Image size should be less than 2MB.' }));
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result) {
        setUploadedImage(e.target.result as string);
        setImageName(file.name);
        setErrors((prev) => ({ ...prev, image: '' }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleImageFile(e.dataTransfer.files[0]);
    }
  };

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      handleImageFile(e.target.files[0]);
    }
  };

  const removeUploadedImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setUploadedImage(null);
    setImageName(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  // Basic validation
  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!name.trim()) newErrors.name = 'Full name is required';
    
    // Ghana phone numbers: typically 10 digits starting with 0, or with +233 prefix
    const cleanPhone = phoneNumber.replace(/\s+/g, '');
    const phoneRegex = /^(?:\+233|233|0)?[235][0-9]{8}$/;
    if (!phoneNumber.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!phoneRegex.test(cleanPhone)) {
      newErrors.phone = 'Provide a valid Ghanaian phone number (e.g., 0505304710)';
    }

    if (!location.trim()) newErrors.location = 'Work location / estate is required';
    if (!selectedService) newErrors.serviceNeeded = 'Please select a service';
    if (!description.trim()) newErrors.description = 'Provide a brief description of the job';
    if (!preferredDate) newErrors.preferredDate = 'Please select your preferred work date';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Submit booking
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    // Simulate reliable dispatch network lag
    setTimeout(() => {
      const newBooking: Booking = {
        id: 'AX-' + Math.floor(100000 + Math.random() * 900000),
        name: name.trim(),
        phone: phoneNumber.trim(),
        location: location.trim(),
        serviceNeeded: selectedService,
        description: description.trim(),
        imageUrl: uploadedImage || undefined,
        preferredDate: preferredDate,
        status: 'Pending',
        groupLeaderName: ['Ing. Albert Mensah', 'Supervisor Prince Osei', 'Naa Adjorkor Annan', 'Ing. Kofi Boakye'][Math.floor(Math.random() * 4)],
        createdAt: new Date().toLocaleString()
      };

      // Persist in state and localStorage
      const updatedList = [newBooking, ...pastBookings];
      setPastBookings(updatedList);
      localStorage.setItem('artisanxpress_bookings', JSON.stringify(updatedList));

      // Show success modal/receipt
      setSubmittedBooking(newBooking);
      setIsSubmitting(false);

      // Reset form fields
      setName('');
      setPhoneNumber('');
      setLocation('');
      setDescription('');
      setSelectedService('');
      setUploadedImage(null);
      setImageName(null);
      setPreferredDate('');
    }, 1500);
  };

  // Delete booking log
  const handleDeletePastBooking = (id: string) => {
    const updated = pastBookings.filter((b) => b.id !== id);
    setPastBookings(updated);
    localStorage.setItem('artisanxpress_bookings', JSON.stringify(updated));
  };

  return (
    <section id="booking-form-section" className="py-20 bg-slate-50 relative scroll-mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-blue bg-blue-50 px-3.5 py-1.5 rounded-full border border-blue-100">
            Booking Center
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-brand-navy">
            Book a Vetted Artisan Today
          </h2>
          <p className="text-base text-slate-600">
            Fill out our prompt deployment form. Our operations team will call you within 15 minutes to review project details and lock in a site visit.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Booking Form Card (7 cols) */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200/80 shadow-xl p-6 sm:p-8">
            <h3 className="font-display text-xl font-bold text-brand-navy mb-6 pb-4 border-b border-slate-100 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-brand-lime animate-pulse" />
              Service Specifications
            </h3>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                
                {/* Name */}
                <div className="space-y-2">
                  <label htmlFor="client-name" className="text-sm font-semibold text-slate-700 flex items-center gap-1.5">
                    <User className="h-4 w-4 text-slate-400" />
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="client-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (e.target.value) setErrors((prev) => ({ ...prev, name: '' }));
                    }}
                    placeholder="e.g. Kwame Mensah"
                    className={`w-full px-4 py-3 rounded-xl border bg-slate-50/50 text-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-lime/50 transition-colors text-sm ${
                      errors.name ? 'border-red-500 bg-red-50/10' : 'border-slate-200 focus:border-brand-lime'
                    }`}
                  />
                  {errors.name && <p className="text-xs text-red-500 font-medium">{errors.name}</p>}
                </div>

                {/* Phone Number */}
                <div className="space-y-2">
                  <label htmlFor="client-phone" className="text-sm font-semibold text-slate-700 flex items-center gap-1.5">
                    <Phone className="h-4 w-4 text-slate-400" />
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="client-phone"
                    type="tel"
                    value={phoneNumber}
                    onChange={(e) => {
                      setPhoneNumber(e.target.value);
                      if (e.target.value) setErrors((prev) => ({ ...prev, phone: '' }));
                    }}
                    placeholder="e.g. 0505304710"
                    className={`w-full px-4 py-3 rounded-xl border bg-slate-50/50 text-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-lime/50 transition-colors text-sm ${
                      errors.phone ? 'border-red-500 bg-red-50/10' : 'border-slate-200 focus:border-brand-lime'
                    }`}
                  />
                  {errors.phone && <p className="text-xs text-red-500 font-medium">{errors.phone}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                
                {/* Location */}
                <div className="space-y-2">
                  <label htmlFor="client-location" className="text-sm font-semibold text-slate-700 flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 text-slate-400" />
                    Work Location (Ghana) <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="client-location"
                    type="text"
                    value={location}
                    onChange={(e) => {
                      setLocation(e.target.value);
                      if (e.target.value) setErrors((prev) => ({ ...prev, location: '' }));
                    }}
                    placeholder="e.g. East Legon, Accra"
                    className={`w-full px-4 py-3 rounded-xl border bg-slate-50/50 text-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-lime/50 transition-colors text-sm ${
                      errors.location ? 'border-red-500 bg-red-50/10' : 'border-slate-200 focus:border-brand-lime'
                    }`}
                  />
                  {errors.location && <p className="text-xs text-red-500 font-medium">{errors.location}</p>}
                </div>

                {/* Service Selection */}
                <div className="space-y-2">
                  <label htmlFor="service-needed" className="text-sm font-semibold text-slate-700 flex items-center gap-1.5">
                    <Briefcase className="h-4 w-4 text-slate-400" />
                    Service Needed <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="service-needed"
                    value={selectedService}
                    onChange={(e) => {
                      setSelectedService(e.target.value);
                      if (e.target.value) setErrors((prev) => ({ ...prev, serviceNeeded: '' }));
                    }}
                    className={`w-full px-4 py-3 rounded-xl border bg-slate-50/50 text-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-lime/50 transition-colors text-sm cursor-pointer ${
                      errors.serviceNeeded ? 'border-red-500 bg-red-50/10' : 'border-slate-200 focus:border-brand-lime'
                    }`}
                  >
                    <option value="">-- Choose Specialization --</option>
                    <option value="Metal Works">Metal Works</option>
                    <option value="Masons">Masons</option>
                    <option value="Painters & Decorators">Painters & Decorators</option>
                    <option value="Plumbing">Plumbing</option>
                    <option value="Woodworks & Carpentry">Woodworks & Carpentry</option>
                    <option value="Electrical Services">Electrical Services</option>
                    <option value="Exterior & Interior Decor">Exterior & Interior Decor</option>
                    <option value="Home & Office Cleaning">Home & Office Cleaning</option>
                  </select>
                  {errors.serviceNeeded && <p className="text-xs text-red-500 font-medium">{errors.serviceNeeded}</p>}
                </div>
              </div>

              {/* Date Selection */}
              <div className="space-y-2">
                <label htmlFor="preferred-date" className="text-sm font-semibold text-slate-700 flex items-center gap-1.5">
                  <Calendar className="h-4 w-4 text-slate-400" />
                  Preferred Date of Commencement <span className="text-red-500">*</span>
                </label>
                <input
                  id="preferred-date"
                  type="date"
                  value={preferredDate}
                  min={new Date().toISOString().split('T')[0]}
                  onChange={(e) => {
                    setPreferredDate(e.target.value);
                    if (e.target.value) setErrors((prev) => ({ ...prev, preferredDate: '' }));
                  }}
                  className={`w-full px-4 py-3 rounded-xl border bg-slate-50/50 text-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-lime/50 transition-colors text-sm ${
                    errors.preferredDate ? 'border-red-500 bg-red-50/10' : 'border-slate-200 focus:border-brand-lime'
                  }`}
                />
                {errors.preferredDate && <p className="text-xs text-red-500 font-medium">{errors.preferredDate}</p>}
              </div>

              {/* Description */}
              <div className="space-y-2">
                <label htmlFor="work-description" className="text-sm font-semibold text-slate-700 flex items-center gap-1.5">
                  <FileText className="h-4 w-4 text-slate-400" />
                  Description of Work <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="work-description"
                  rows={4}
                  value={description}
                  onChange={(e) => {
                    setDescription(e.target.value);
                    if (e.target.value) setErrors((prev) => ({ ...prev, description: '' }));
                  }}
                  placeholder="Tell us what you want fixed or built. Please include specifications like measurements, quantities, or specific issues."
                  className={`w-full px-4 py-3 rounded-xl border bg-slate-50/50 text-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-lime/50 transition-colors text-sm resize-none ${
                    errors.description ? 'border-red-500 bg-red-50/10' : 'border-slate-200 focus:border-brand-lime'
                  }`}
                />
                {errors.description && <p className="text-xs text-red-500 font-medium">{errors.description}</p>}
              </div>

              {/* Drag and Drop Image Option */}
              <div className="space-y-2">
                <span className="text-sm font-semibold text-slate-700 flex items-center gap-1.5">
                  <Upload className="h-4 w-4 text-slate-400" />
                  Upload Reference Images (Optional)
                </span>
                <div
                  onDragOver={handleDragOver}
                  onDrop={handleDrop}
                  onClick={triggerFileSelect}
                  className={`border-2 border-dashed rounded-2xl p-6 text-center cursor-pointer transition-colors duration-200 ${
                    errors.image
                      ? 'border-red-400 bg-red-50/5'
                      : uploadedImage
                      ? 'border-brand-lime bg-slate-50'
                      : 'border-slate-300 hover:border-brand-lime hover:bg-slate-50/50'
                  }`}
                >
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    accept="image/*"
                    className="hidden"
                  />
                  {uploadedImage ? (
                    <div className="flex flex-col items-center justify-center gap-2">
                      <div className="relative h-20 w-20 rounded-xl overflow-hidden border border-slate-200 group">
                        <img
                          src={uploadedImage}
                          alt="Reference mockup preview"
                          className="h-full w-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                        <button
                          type="button"
                          onClick={removeUploadedImage}
                          className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity text-white rounded-xl"
                        >
                          <X className="h-5 w-5" />
                        </button>
                      </div>
                      <p className="text-xs font-semibold text-slate-700">{imageName}</p>
                      <button
                        type="button"
                        onClick={removeUploadedImage}
                        className="text-xs font-bold text-red-500 hover:underline"
                      >
                        Remove image
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <div className="mx-auto h-10 w-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-500">
                        <Upload className="h-5 w-5" />
                      </div>
                      <p className="text-xs font-medium text-slate-500">
                        <span className="text-brand-blue font-bold">Click to upload</span> or drag and drop reference diagrams, site photos, or drawings here.
                      </p>
                      <p className="text-[10px] text-slate-400">PNG, JPG, or JPEG up to 2MB</p>
                    </div>
                  )}
                </div>
                {errors.image && <p className="text-xs text-red-500 font-medium">{errors.image}</p>}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full font-display font-bold py-4 rounded-xl shadow-lg transition-all text-center flex items-center justify-center gap-2 cursor-pointer text-base ${
                  isSubmitting
                    ? 'bg-slate-200 text-slate-500 cursor-not-allowed'
                    : 'bg-brand-navy hover:bg-slate-800 text-brand-lime shadow-brand-navy/10'
                }`}
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-slate-500" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    <span>Deploying Request...</span>
                  </>
                ) : (
                  <span>Submit Booking Request</span>
                )}
              </button>
            </form>
          </div>

          {/* Past Bookings & History Sidebar (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Guarantee Callout Card */}
            <div className="bg-brand-navy text-white rounded-3xl p-6 border border-slate-800 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 transform translate-x-4 -translate-y-4 text-brand-lime/10">
                <CheckCircle className="h-40 w-40" />
              </div>
              <div className="space-y-4 relative z-10">
                <span className="text-[10px] uppercase font-bold tracking-wider text-brand-lime bg-slate-800/80 px-2.5 py-1 rounded-full">
                  Fully Vetted Guarantee
                </span>
                <h4 className="font-display text-lg font-bold">
                  What Happens Next?
                </h4>
                <ul className="space-y-2 text-xs text-slate-300">
                  <li className="flex items-start gap-2">
                    <span className="text-brand-lime mt-0.5">•</span>
                    <span>Within 15 minutes, an operations officer confirms details over telephone.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-brand-lime mt-0.5">•</span>
                    <span>An inspector is scheduled for site appraisal & quotation.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-brand-lime mt-0.5">•</span>
                    <span>Artisans are deployed under a professional Group Leader's custody.</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* My Active Bookings Log */}
            <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-xl space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h3 className="font-display text-base font-bold text-brand-navy flex items-center gap-2">
                  <Clock className="h-4 w-4 text-brand-blue" />
                  My Booking Log ({pastBookings.length})
                </h3>
                {pastBookings.length > 0 && (
                  <button
                    onClick={() => {
                      if (confirm('Clear all local booking logs?')) {
                        setPastBookings([]);
                        localStorage.removeItem('artisanxpress_bookings');
                      }
                    }}
                    className="text-xs font-bold text-red-500 hover:underline cursor-pointer flex items-center gap-1"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Clear Log
                  </button>
                )}
              </div>

              {pastBookings.length === 0 ? (
                <div className="text-center py-8 space-y-2">
                  <div className="h-10 w-10 rounded-full bg-slate-50 border border-slate-200 mx-auto flex items-center justify-center text-slate-400">
                    <Briefcase className="h-5 w-5" />
                  </div>
                  <p className="text-xs text-slate-500 font-medium">No active bookings recorded in this session.</p>
                  <p className="text-[10px] text-slate-400">Your bookings will appear here once submitted.</p>
                </div>
              ) : (
                <div className="space-y-4 max-h-[360px] overflow-y-auto pr-1">
                  {pastBookings.map((b) => (
                    <div
                      key={b.id}
                      className="bg-slate-50 border border-slate-200/60 rounded-2xl p-4 space-y-3 relative group"
                    >
                      <button
                        onClick={() => handleDeletePastBooking(b.id)}
                        className="absolute top-4 right-4 text-slate-400 hover:text-red-500 transition-colors p-1 rounded-lg hover:bg-slate-100 cursor-pointer"
                        title="Delete record"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>

                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-bold text-brand-blue bg-blue-50 border border-blue-100 px-2 py-0.5 rounded-md">
                            {b.id}
                          </span>
                          <span className="text-[10px] text-slate-400">{b.createdAt}</span>
                        </div>
                        <h4 className="font-display font-bold text-sm text-brand-navy">{b.serviceNeeded}</h4>
                        <p className="text-xs text-slate-500 line-clamp-2">{b.description}</p>
                      </div>

                      <div className="border-t border-slate-200/60 pt-2 flex flex-wrap items-center justify-between gap-2 text-[10px]">
                        <div className="flex items-center gap-1 text-slate-500">
                          <MapPin className="h-3 w-3" />
                          <span>{b.location}</span>
                        </div>
                        <div className="flex items-center gap-1.5 font-bold text-amber-600 bg-amber-50 border border-amber-100/50 px-2 py-0.5 rounded-full">
                          <Clock className="h-2.5 w-2.5 animate-spin" />
                          <span>Awaiting Callback</span>
                        </div>
                      </div>

                      {/* Supervisor name allocation details */}
                      <div className="bg-white/80 border border-slate-100 p-2.5 rounded-xl flex items-center justify-between text-[11px]">
                        <span className="text-slate-400">Assigned Coordinator:</span>
                        <span className="font-semibold text-brand-navy">{b.groupLeaderName}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>

        </div>
      </div>

      {/* Success Modal Receipts Overlay */}
      <AnimatePresence>
        {submittedBooking && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 border border-slate-200 shadow-2xl relative overflow-hidden space-y-6"
            >
              {/* Decorative Header Sparkle */}
              <div className="absolute -top-12 -left-12 w-28 h-28 bg-brand-lime/20 rounded-full blur-2xl" />

              <div className="text-center space-y-2">
                <div className="h-14 w-14 rounded-full bg-brand-lime/20 text-brand-lime flex items-center justify-center mx-auto mb-2">
                  <CheckCircle className="h-8 w-8" />
                </div>
                <h3 className="font-display text-2xl font-bold text-brand-navy">
                  Booking Deployed Successfully!
                </h3>
                <p className="text-sm text-slate-500">
                  Your reference ID is <strong className="font-mono text-brand-blue">{submittedBooking.id}</strong>.
                </p>
              </div>

              {/* Dynamic Receipt details */}
              <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-4 text-xs space-y-3">
                <div className="flex justify-between pb-2 border-b border-slate-200/50">
                  <span className="text-slate-400">Client Name:</span>
                  <span className="font-bold text-brand-navy">{submittedBooking.name}</span>
                </div>
                <div className="flex justify-between pb-2 border-b border-slate-200/50">
                  <span className="text-slate-400">Phone Number:</span>
                  <span className="font-bold text-brand-navy">{submittedBooking.phone}</span>
                </div>
                <div className="flex justify-between pb-2 border-b border-slate-200/50">
                  <span className="text-slate-400">Work Location:</span>
                  <span className="font-bold text-brand-navy">{submittedBooking.location}</span>
                </div>
                <div className="flex justify-between pb-2 border-b border-slate-200/50">
                  <span className="text-slate-400">Specialization:</span>
                  <span className="font-bold text-brand-blue">{submittedBooking.serviceNeeded}</span>
                </div>
                <div className="flex justify-between pb-2 border-b border-slate-200/50">
                  <span className="text-slate-400">Preferred Date:</span>
                  <span className="font-bold text-brand-navy">{submittedBooking.preferredDate}</span>
                </div>
                <div className="flex justify-between items-center pt-1">
                  <span className="text-slate-400">Assigned Coordinator:</span>
                  <span className="font-bold text-slate-800 bg-brand-lime/20 px-2.5 py-0.5 rounded-full text-[10px]">
                    {submittedBooking.groupLeaderName}
                  </span>
                </div>
              </div>

              <div className="text-center bg-blue-50/50 border border-blue-100 p-4 rounded-2xl text-xs text-slate-600 leading-relaxed">
                🚨 <strong>15-Minute Guarantee</strong>: Our customer dispatcher is assigning your service schedule. You will receive a direct telephone confirmation shortly.
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={`https://wa.me/233505304710?text=Hello%20ArtisanXpress,%20I%20just%20submitted%20a%20booking%20with%20ID%20${submittedBooking.id}%20for%20${submittedBooking.serviceNeeded}.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-4 rounded-xl text-xs flex items-center justify-center gap-2 text-center"
                >
                  Confirm on WhatsApp
                </a>
                <button
                  onClick={() => setSubmittedBooking(null)}
                  className="flex-1 bg-brand-navy hover:bg-slate-800 text-white font-bold py-3 px-4 rounded-xl text-xs text-center cursor-pointer"
                >
                  Got it, Thanks
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}

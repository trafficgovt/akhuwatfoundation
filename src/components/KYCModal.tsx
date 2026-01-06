import { useState, useEffect, useRef } from 'react';
import { X, Upload, Check, Loader2, AlertCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { compressImage, uploadImageToSupabase } from '../utils/imageCompression';

interface KYCModalProps {
  isOpen: boolean;
  onClose: () => void;
  loanCategory: string;
}

export default function KYCModal({ isOpen, onClose, loanCategory }: KYCModalProps) {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [fullName, setFullName] = useState('');
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [city, setCity] = useState('');
  const [address, setAddress] = useState('');

  const [cnicFront, setCnicFront] = useState<File | null>(null);
  const [cnicBack, setCnicBack] = useState<File | null>(null);
  const [selfie, setSelfie] = useState<File | null>(null);

  const [cnicFrontPreview, setCnicFrontPreview] = useState('');
  const [cnicBackPreview, setCnicBackPreview] = useState('');
  const [selfiePreview, setSelfiePreview] = useState('');

  const [timeLeft, setTimeLeft] = useState(180);
  const [applicationId, setApplicationId] = useState<string | null>(null);
  const [finalStatus, setFinalStatus] = useState<'pending' | 'approved' | 'rejected' | null>(null);

  const pollingIntervalRef = useRef<number | null>(null);
  const timerIntervalRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isOpen) {
      resetForm();
    }
  }, [isOpen]);

  useEffect(() => {
    if (step === 3 && applicationId) {
      const savedTime = localStorage.getItem(`timer_${applicationId}`);
      const savedTimestamp = localStorage.getItem(`timestamp_${applicationId}`);

      if (savedTime && savedTimestamp) {
        const elapsed = Math.floor((Date.now() - parseInt(savedTimestamp)) / 1000);
        const remaining = parseInt(savedTime) - elapsed;
        setTimeLeft(remaining > 0 ? remaining : 0);
      }

      startTimer();
      startPolling();
    }

    return () => {
      if (pollingIntervalRef.current) {
        clearInterval(pollingIntervalRef.current);
      }
      if (timerIntervalRef.current) {
        clearInterval(timerIntervalRef.current);
      }
    };
  }, [step, applicationId]);

  const resetForm = () => {
    setStep(1);
    setFullName('');
    setWhatsappNumber('');
    setCity('');
    setAddress('');
    setCnicFront(null);
    setCnicBack(null);
    setSelfie(null);
    setCnicFrontPreview('');
    setCnicBackPreview('');
    setSelfiePreview('');
    setTimeLeft(180);
    setApplicationId(null);
    setFinalStatus(null);
    setError('');
    setLoading(false);

    if (pollingIntervalRef.current) {
      clearInterval(pollingIntervalRef.current);
    }
    if (timerIntervalRef.current) {
      clearInterval(timerIntervalRef.current);
    }
  };

  const startTimer = () => {
    if (timerIntervalRef.current) {
      clearInterval(timerIntervalRef.current);
    }

    timerIntervalRef.current = window.setInterval(() => {
      setTimeLeft((prev) => {
        const newTime = prev - 1;
        if (applicationId) {
          localStorage.setItem(`timer_${applicationId}`, newTime.toString());
          localStorage.setItem(`timestamp_${applicationId}`, Date.now().toString());
        }

        if (newTime <= 0) {
          if (timerIntervalRef.current) {
            clearInterval(timerIntervalRef.current);
          }
          if (pollingIntervalRef.current) {
            clearInterval(pollingIntervalRef.current);
          }
          return 0;
        }
        return newTime;
      });
    }, 1000);
  };

  const startPolling = () => {
    if (pollingIntervalRef.current) {
      clearInterval(pollingIntervalRef.current);
    }

    pollingIntervalRef.current = window.setInterval(async () => {
      if (!applicationId) return;

      try {
        const { data, error } = await supabase
          .from('loan_applications')
          .select('status')
          .eq('id', applicationId)
          .maybeSingle();

        if (error) throw error;

        if (data && data.status !== 'pending') {
          setFinalStatus(data.status as 'approved' | 'rejected');

          if (pollingIntervalRef.current) {
            clearInterval(pollingIntervalRef.current);
          }
          if (timerIntervalRef.current) {
            clearInterval(timerIntervalRef.current);
          }

          if (data.status === 'approved') {
            handleApprovalRedirect();
          }
        }
      } catch (err) {
        console.error('Polling error:', err);
      }
    }, 2000);
  };

  const handleApprovalRedirect = () => {
    const message = `Assalam o Alaikum,

My name is ${fullName} and I am applying for ${loanCategory} through Akhuwat Foundation.

My application has been approved. Please guide me on next steps.

WhatsApp: ${whatsappNumber}
City: ${city}

JazakAllah Khair`;

    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
    window.location.href = whatsappUrl;
  };

  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    setFile: (file: File | null) => void,
    setPreview: (preview: string) => void
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        setError('File size must be less than 10MB');
        return;
      }

      setFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const validateStep1 = () => {
    if (!fullName.trim()) {
      setError('Please enter your full name');
      return false;
    }
    if (!whatsappNumber.trim() || whatsappNumber.length < 11) {
      setError('Please enter a valid WhatsApp number');
      return false;
    }
    if (!city.trim()) {
      setError('Please enter your city');
      return false;
    }
    if (!address.trim()) {
      setError('Please enter your address');
      return false;
    }
    return true;
  };

  const validateStep2 = () => {
    if (!cnicFront || !cnicBack || !selfie) {
      setError('Please upload all required documents');
      return false;
    }
    return true;
  };

  const handleStep1Next = () => {
    setError('');
    if (validateStep1()) {
      setStep(2);
    }
  };

  const handleStep2Next = async () => {
    setError('');
    if (!validateStep2()) return;

    setLoading(true);

    try {
      const cnicFrontCompressed = await compressImage(cnicFront!);
      const cnicBackCompressed = await compressImage(cnicBack!);
      const selfieCompressed = await compressImage(selfie!);

      const cnicFrontUrl = await uploadImageToSupabase(cnicFrontCompressed, 'cnic_front.webp');
      const cnicBackUrl = await uploadImageToSupabase(cnicBackCompressed, 'cnic_back.webp');
      const selfieUrl = await uploadImageToSupabase(selfieCompressed, 'selfie.webp');

      const { data, error } = await supabase
        .from('loan_applications')
        .insert({
          full_name: fullName,
          whatsapp_number: whatsappNumber,
          city: city,
          address: address,
          loan_category: loanCategory,
          cnic_front_url: cnicFrontUrl,
          cnic_back_url: cnicBackUrl,
          selfie_url: selfieUrl,
          status: 'pending',
        })
        .select()
        .single();

      if (error) throw error;

      setApplicationId(data.id);
      setStep(3);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to submit application');
    } finally {
      setLoading(false);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4" style={{ height: '100svh' }}>
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90svh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex justify-between items-center rounded-t-2xl z-10">
          <div>
            <h2 className="text-xl font-bold text-gray-800">Loan Application</h2>
            <p className="text-sm text-gray-600">{loanCategory}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            aria-label="Close modal"
          >
            <X className="h-6 w-6 text-gray-600" />
          </button>
        </div>

        <div className="p-6">
          <div className="flex items-center justify-center mb-8">
            {[1, 2, 3].map((num) => (
              <div key={num} className="flex items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                    step >= num ? 'bg-emerald-600 text-white' : 'bg-gray-200 text-gray-600'
                  }`}
                >
                  {step > num ? <Check className="h-5 w-5" /> : num}
                </div>
                {num < 3 && (
                  <div
                    className={`w-16 h-1 mx-2 ${step > num ? 'bg-emerald-600' : 'bg-gray-200'}`}
                  />
                )}
              </div>
            ))}
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start">
              <AlertCircle className="h-5 w-5 text-red-600 mr-3 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-red-800">{error}</p>
            </div>
          )}

          {step === 1 && (
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Personal Information</h3>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all"
                  placeholder="Enter your full name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  WhatsApp Number *
                </label>
                <input
                  type="tel"
                  value={whatsappNumber}
                  onChange={(e) => setWhatsappNumber(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all"
                  placeholder="03xxxxxxxxx"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  City *
                </label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all"
                  placeholder="Enter your city"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Complete Address *
                </label>
                <textarea
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all resize-none"
                  placeholder="Enter your complete address"
                />
              </div>

              <button
                onClick={handleStep1Next}
                className="w-full bg-emerald-600 text-white py-3 rounded-lg font-semibold hover:bg-emerald-700 transition-colors"
              >
                Next Step
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Upload Documents</h3>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  CNIC Front Side *
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-emerald-500 transition-colors">
                  {cnicFrontPreview ? (
                    <div className="relative">
                      <img src={cnicFrontPreview} alt="CNIC Front" className="max-h-48 mx-auto rounded" />
                      <button
                        onClick={() => {
                          setCnicFront(null);
                          setCnicFrontPreview('');
                        }}
                        className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full hover:bg-red-600"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ) : (
                    <label className="cursor-pointer">
                      <Upload className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                      <p className="text-sm text-gray-600">Click to upload</p>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleFileChange(e, setCnicFront, setCnicFrontPreview)}
                        className="hidden"
                      />
                    </label>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  CNIC Back Side *
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-emerald-500 transition-colors">
                  {cnicBackPreview ? (
                    <div className="relative">
                      <img src={cnicBackPreview} alt="CNIC Back" className="max-h-48 mx-auto rounded" />
                      <button
                        onClick={() => {
                          setCnicBack(null);
                          setCnicBackPreview('');
                        }}
                        className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full hover:bg-red-600"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ) : (
                    <label className="cursor-pointer">
                      <Upload className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                      <p className="text-sm text-gray-600">Click to upload</p>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleFileChange(e, setCnicBack, setCnicBackPreview)}
                        className="hidden"
                      />
                    </label>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Selfie with CNIC *
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-emerald-500 transition-colors">
                  {selfiePreview ? (
                    <div className="relative">
                      <img src={selfiePreview} alt="Selfie" className="max-h-48 mx-auto rounded" />
                      <button
                        onClick={() => {
                          setSelfie(null);
                          setSelfiePreview('');
                        }}
                        className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full hover:bg-red-600"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ) : (
                    <label className="cursor-pointer">
                      <Upload className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                      <p className="text-sm text-gray-600">Click to upload</p>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleFileChange(e, setSelfie, setSelfiePreview)}
                        className="hidden"
                      />
                    </label>
                  )}
                </div>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={() => setStep(1)}
                  className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
                >
                  Back
                </button>
                <button
                  onClick={handleStep2Next}
                  disabled={loading}
                  className="flex-1 bg-emerald-600 text-white py-3 rounded-lg font-semibold hover:bg-emerald-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                >
                  {loading ? (
                    <>
                      <Loader2 className="animate-spin h-5 w-5 mr-2" />
                      Uploading...
                    </>
                  ) : (
                    'Submit Application'
                  )}
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="text-center py-8">
              <div className="mb-8">
                <Loader2 className="animate-spin h-16 w-16 text-emerald-600 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-800 mb-2">Processing Your Application</h3>
                <p className="text-gray-600">Please wait while we verify your documents...</p>
              </div>

              <div className="bg-emerald-50 rounded-lg p-6 mb-6">
                <p className="text-sm text-gray-600 mb-2">Time Remaining</p>
                <p className="text-4xl font-bold text-emerald-600">{formatTime(timeLeft)}</p>
              </div>

              {finalStatus === 'approved' && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                  <Check className="h-12 w-12 text-green-600 mx-auto mb-4" />
                  <h4 className="text-xl font-bold text-green-800 mb-2">Application Approved!</h4>
                  <p className="text-green-700">Redirecting to WhatsApp...</p>
                </div>
              )}

              {finalStatus === 'rejected' && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-6">
                  <AlertCircle className="h-12 w-12 text-red-600 mx-auto mb-4" />
                  <h4 className="text-xl font-bold text-red-800 mb-2">Verification Failed</h4>
                  <p className="text-red-700 mb-4">Please contact our support team for assistance.</p>
                  <p className="text-sm text-gray-600">WhatsApp: +92 42 111-105-105</p>
                </div>
              )}

              {timeLeft === 0 && !finalStatus && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                  <p className="text-blue-800 font-semibold mb-2">Application Under Review</p>
                  <p className="text-sm text-blue-700">
                    ہمارا ایجنٹ جلد ہی آپ کو میسج کرے گا
                  </p>
                  <p className="text-sm text-gray-600 mt-2">
                    Our agent will message you soon
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

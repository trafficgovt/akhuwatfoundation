import { Home, Briefcase, GraduationCap, Heart, Cross, Plane, Shield, HandHeart, CheckCircle } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';

interface HomePageProps {
  onLoanSelect: (category: string) => void;
}

const loanCategories = [
  { name: 'Home Loan', icon: Home, color: 'bg-blue-500' },
  { name: 'Business Loan', icon: Briefcase, color: 'bg-emerald-500' },
  { name: 'Student Loan', icon: GraduationCap, color: 'bg-purple-500' },
  { name: 'Wedding Loan', icon: Heart, color: 'bg-pink-500' },
  { name: 'Health Loan', icon: Cross, color: 'bg-red-500' },
  { name: 'Umrah Loan', icon: Plane, color: 'bg-teal-500' },
];

const testimonials = [
  {
    name: 'Ahmed Khan',
    city: 'Lahore',
    text: 'Akhuwat helped me start my small business without any interest. Today I employ 5 people.',
    image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
  },
  {
    name: 'Fatima Bibi',
    city: 'Karachi',
    text: 'My daughter completed her education thanks to the student loan. She is now a teacher.',
    image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
  },
  {
    name: 'Muhammad Ali',
    city: 'Islamabad',
    text: 'The health loan saved my mother life. No interest, just brotherhood and compassion.',
    image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
  },
  {
    name: 'Ayesha Siddiqui',
    city: 'Faisalabad',
    text: 'Started my tailoring business with Akhuwat. Now supporting my entire family.',
    image: 'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
  },
  {
    name: 'Hassan Raza',
    city: 'Multan',
    text: 'The wedding loan helped me marry with dignity. Forever grateful to Akhuwat.',
    image: 'https://images.pexels.com/photos/1438081/pexels-photo-1438081.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
  },
  {
    name: 'Zainab Malik',
    city: 'Peshawar',
    text: 'Opened a small grocery store. Now my children go to good schools.',
    image: 'https://images.pexels.com/photos/1181424/pexels-photo-1181424.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
  },
  {
    name: 'Bilal Ahmed',
    city: 'Rawalpindi',
    text: 'The Umrah loan fulfilled my lifetime dream. Interest-free and hassle-free process.',
    image: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
  },
  {
    name: 'Saima Noor',
    city: 'Sialkot',
    text: 'Expanded my embroidery business. Akhuwat believes in empowering women.',
    image: 'https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
  },
  {
    name: 'Usman Tariq',
    city: 'Gujranwala',
    text: 'Home loan helped me provide shelter for my family. True blessing.',
    image: 'https://images.pexels.com/photos/1408978/pexels-photo-1408978.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
  },
  {
    name: 'Rabia Khan',
    city: 'Quetta',
    text: 'Student loan changed my life. Now I am a software engineer.',
    image: 'https://images.pexels.com/photos/1181705/pexels-photo-1181705.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
  },
];

export default function HomePage({ onLoanSelect }: HomePageProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);
  const sliderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (touchStart - touchEnd > 75) {
      setCurrentSlide((prev) => (prev + 1) % testimonials.length);
    }

    if (touchStart - touchEnd < -75) {
      setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-gradient-to-br from-emerald-600 to-emerald-800 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Interest-Free Loans
          </h1>
          <p className="text-xl md:text-2xl mb-2 font-light" dir="rtl">
            سود سے پاک قرض - عزت اور بھائی چارے کے ساتھ
          </p>
          <p className="text-lg mb-8 text-emerald-100">
            Empowering communities through dignified financial assistance
          </p>
          <button
            onClick={() => onLoanSelect('General')}
            className="bg-white text-emerald-700 px-8 py-4 rounded-full text-lg font-semibold hover:bg-emerald-50 transition-all transform hover:scale-105 shadow-lg"
          >
            Apply for Loan Now
          </button>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
          Our Core Values
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow">
            <div className="bg-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mb-4 mx-auto">
              <Shield className="h-8 w-8 text-emerald-600" />
            </div>
            <h3 className="text-xl font-bold text-center mb-3 text-gray-800">100% Interest-Free</h3>
            <p className="text-gray-600 text-center leading-relaxed">
              No hidden charges, no interest. Pure brotherhood-based lending following Islamic principles.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-4 mx-auto">
              <HandHeart className="h-8 w-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-center mb-3 text-gray-800">Dignified Support</h3>
            <p className="text-gray-600 text-center leading-relaxed">
              We treat every applicant with respect and dignity, ensuring a humane lending process.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow">
            <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mb-4 mx-auto">
              <CheckCircle className="h-8 w-8 text-purple-600" />
            </div>
            <h3 className="text-xl font-bold text-center mb-3 text-gray-800">Trusted & Reliable</h3>
            <p className="text-gray-600 text-center leading-relaxed">
              Over 4 million families served across Pakistan with transparent processes.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
          Loan Programs
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {loanCategories.map((category) => {
            const Icon = category.icon;
            return (
              <button
                key={category.name}
                onClick={() => onLoanSelect(category.name)}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-all transform hover:-translate-y-1 text-left"
              >
                <div className={`${category.color} w-14 h-14 rounded-lg flex items-center justify-center mb-4`}>
                  <Icon className="h-7 w-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{category.name}</h3>
                <p className="text-gray-600 text-sm">Click to apply for {category.name.toLowerCase()}</p>
              </button>
            );
          })}
        </div>
      </section>

      <section className="bg-gray-100 py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
            How It Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="bg-emerald-600 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                1
              </div>
              <h3 className="font-bold text-gray-800 mb-2">Apply Online</h3>
              <p className="text-sm text-gray-600">Fill the simple application form</p>
            </div>
            <div className="text-center">
              <div className="bg-emerald-600 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                2
              </div>
              <h3 className="font-bold text-gray-800 mb-2">Verification</h3>
              <p className="text-sm text-gray-600">We verify your documents</p>
            </div>
            <div className="text-center">
              <div className="bg-emerald-600 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                3
              </div>
              <h3 className="font-bold text-gray-800 mb-2">Approval</h3>
              <p className="text-sm text-gray-600">Quick decision process</p>
            </div>
            <div className="text-center">
              <div className="bg-emerald-600 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                4
              </div>
              <h3 className="font-bold text-gray-800 mb-2">Disbursement</h3>
              <p className="text-sm text-gray-600">Receive your loan</p>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
          Success Stories
        </h2>
        <div className="relative overflow-hidden">
          <div
            ref={sliderRef}
            className="flex transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            {testimonials.map((testimonial, index) => (
              <div key={index} className="w-full flex-shrink-0 px-4">
                <div className="bg-white p-8 rounded-xl shadow-lg max-w-2xl mx-auto">
                  <div className="flex items-center mb-6">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-16 h-16 rounded-full object-cover mr-4"
                    />
                    <div>
                      <h4 className="font-bold text-gray-800">{testimonial.name}</h4>
                      <p className="text-sm text-gray-600">{testimonial.city}</p>
                    </div>
                  </div>
                  <p className="text-gray-700 leading-relaxed italic">"{testimonial.text}"</p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center mt-6 gap-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  currentSlide === index ? 'bg-emerald-600 w-8' : 'bg-gray-300'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

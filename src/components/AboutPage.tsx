import { Users, Heart, TrendingUp, Award } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-gradient-to-br from-emerald-600 to-emerald-800 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About Akhuwat Foundation</h1>
          <p className="text-xl md:text-2xl font-light" dir="rtl">
            اخوت فاؤنڈیشن - بھائی چارے کی بنیاد
          </p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 py-16">
        <div className="bg-white rounded-xl shadow-md p-8 mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Story</h2>
          <div className="space-y-4 text-gray-700 leading-relaxed">
            <p>
              Akhuwat Foundation was established in 2001 with a simple yet powerful vision: to alleviate
              poverty through interest-free microfinance. Founded by Dr. Muhammad Amjad Saqib, Akhuwat has
              grown to become Pakistan's largest interest-free microfinance organization.
            </p>
            <p>
              The name "Akhuwat" means "brotherhood" in Urdu, reflecting our core belief that financial
              assistance should be based on compassion and solidarity, not profit. We operate on the
              principle that every human being deserves to be treated with dignity and respect.
            </p>
            <p>
              Unlike conventional microfinance institutions, Akhuwat does not charge any interest or
              service fees. We rely on the generosity of donors and the trust of our community to sustain
              our operations and expand our reach.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="bg-white rounded-xl shadow-md p-8">
            <div className="bg-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
              <Users className="h-8 w-8 text-emerald-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-3">4+ Million</h3>
            <p className="text-gray-600">Families served across Pakistan since 2001</p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-8">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
              <Heart className="h-8 w-8 text-blue-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-3">0% Interest</h3>
            <p className="text-gray-600">Completely interest-free loans following Islamic principles</p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-8">
            <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
              <TrendingUp className="h-8 w-8 text-purple-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-3">99% Recovery</h3>
            <p className="text-gray-600">Exceptional repayment rate through trust and dignity</p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-8">
            <div className="bg-yellow-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
              <Award className="h-8 w-8 text-yellow-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-3">Multiple Awards</h3>
            <p className="text-gray-600">Recognized internationally for social impact</p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-8 mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Mission</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            To alleviate poverty by providing interest-free microfinance services that empower individuals
            and families to achieve economic self-reliance while maintaining their dignity and self-respect.
          </p>
          <p className="text-gray-700 leading-relaxed">
            We believe that financial inclusion is a fundamental right, not a privilege. By removing the
            burden of interest, we enable our borrowers to invest in their futures, grow their businesses,
            and contribute to their communities.
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-md p-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Values</h2>
          <ul className="space-y-4">
            <li className="flex items-start">
              <div className="bg-emerald-600 text-white rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 mt-1 mr-3">
                ✓
              </div>
              <div>
                <h4 className="font-semibold text-gray-800 mb-1">Brotherhood</h4>
                <p className="text-gray-600">
                  We treat every client as family, building relationships based on trust and mutual respect.
                </p>
              </div>
            </li>
            <li className="flex items-start">
              <div className="bg-emerald-600 text-white rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 mt-1 mr-3">
                ✓
              </div>
              <div>
                <h4 className="font-semibold text-gray-800 mb-1">Dignity</h4>
                <p className="text-gray-600">
                  Every borrower deserves to be treated with respect and compassion, regardless of their
                  economic status.
                </p>
              </div>
            </li>
            <li className="flex items-start">
              <div className="bg-emerald-600 text-white rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 mt-1 mr-3">
                ✓
              </div>
              <div>
                <h4 className="font-semibold text-gray-800 mb-1">Transparency</h4>
                <p className="text-gray-600">
                  We maintain complete transparency in our operations and financial dealings.
                </p>
              </div>
            </li>
            <li className="flex items-start">
              <div className="bg-emerald-600 text-white rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 mt-1 mr-3">
                ✓
              </div>
              <div>
                <h4 className="font-semibold text-gray-800 mb-1">Sustainability</h4>
                <p className="text-gray-600">
                  We focus on long-term impact and sustainable development for individuals and communities.
                </p>
              </div>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}

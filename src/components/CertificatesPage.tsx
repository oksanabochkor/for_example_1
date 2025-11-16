import { Shield, Award, Leaf, CheckCircle } from 'lucide-react';
import { useLanguage } from './LanguageContext';

export function CertificatesPage() {
  const { t } = useLanguage();

  const certificates = [
    {
      title: 'EU Organic Certification',
      issuer: 'European Union',
      number: 'EU-ORG-2024-001234',
      date: 'Valid until: December 2025',
      icon: Leaf,
    },
    {
      title: 'Quality Assurance Certificate',
      issuer: 'International Quality Standards',
      number: 'IQS-2024-5678',
      date: 'Valid until: December 2025',
      icon: Award,
    },
    {
      title: 'Sustainable Harvesting Certification',
      issuer: 'Forest Stewardship Council',
      number: 'FSC-C-2024-9012',
      date: 'Valid until: December 2025',
      icon: CheckCircle,
    },
    {
      title: 'Food Safety Certificate',
      issuer: 'National Food Safety Authority',
      number: 'NFSA-2024-3456',
      date: 'Valid until: December 2025',
      icon: Shield,
    },
  ];

  const standards = [
    'HACCP Compliant Processing',
    'ISO 22000 Food Safety Management',
    'GMP Good Manufacturing Practice',
    'Organic EU Regulation 2018/848',
    'Lab Tested for Purity',
    'Sustainable Harvesting Practices',
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <Shield className="w-16 h-16 text-green-600 mx-auto mb-6" />
          <h1 className="mb-4 text-green-800">{t('certificatesTitle')}</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t('certificatesText')}
          </p>
        </div>

        {/* Certificates Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {certificates.map((cert, index) => {
            const Icon = cert.icon;
            return (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-md border-2 border-green-100">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="mb-2">{cert.title}</h3>
                    <p className="text-sm text-gray-600">{cert.issuer}</p>
                  </div>
                </div>
                <div className="border-t border-gray-100 pt-4 space-y-2">
                  <p className="text-sm text-gray-600">
                    Certificate Number: <span className="text-gray-900">{cert.number}</span>
                  </p>
                  <p className="text-sm text-green-600">{cert.date}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Standards Section */}
        <div className="bg-white rounded-2xl p-8 md:p-12 shadow-md">
          <h2 className="text-center mb-8 text-green-800">Compliance Standards</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {standards.map((standard, index) => (
              <div key={index} className="flex items-center gap-3">
                <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
                <p className="text-gray-700">{standard}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Lab Testing Info */}
        <div className="mt-16 bg-green-50 rounded-2xl p-8 md:p-12 text-center">
          <Award className="w-16 h-16 text-green-600 mx-auto mb-6" />
          <h2 className="mb-4 text-green-800">Independent Lab Testing</h2>
          <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed">
            All our products undergo rigorous testing by accredited third-party laboratories. Each batch is tested for purity, authenticity, and safety before it reaches our customers. We maintain complete transparency with our test results and certifications.
          </p>
        </div>

        {/* Download Section */}
        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-4">
            For detailed certificate documentation, please contact us at:
          </p>
          {/* TODO: Replace with your contact email */}
          <a href="mailto:certificates@amanitahub.com" className="text-green-600 hover:text-green-700">
            certificates@amanitahub.com
          </a>
        </div>
      </div>
    </div>
  );
}

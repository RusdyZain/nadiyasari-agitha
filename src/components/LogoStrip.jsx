import React from 'react';

const LogoStrip = () => {
  const affiliations = [
    { name: 'Universitas Mataram', abbr: 'UNRAM' },
    { name: 'Kemdikbudristek', abbr: 'KEMENDIKBUD' },
    { name: 'Ditjen Dikti', abbr: 'DIKTI' },
    { name: 'Polda NTB', abbr: 'POLDA NTB' },
    { name: 'International Conferences', abbr: 'INT\'L CONF' }
  ];

  return (
    <section className="py-12 bg-white border-y border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm text-gray-500 mb-8 font-medium">
          Affiliations & Collaborations
        </p>
        <div className="flex flex-wrap justify-center items-center gap-8 lg:gap-16">
          {affiliations.map((org, index) => (
            <div
              key={index}
              className="flex items-center justify-center px-6 py-3 bg-gray-50 rounded-lg border border-gray-200 hover:border-purple-300 hover:shadow-md transition-all duration-200"
            >
              <span className="text-gray-700 font-semibold text-sm lg:text-base">
                {org.abbr}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LogoStrip;
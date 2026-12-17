import React, { useState } from 'react';
import { Globe } from 'lucide-react';
import './GlobalReach.css';
import { useSiteCountries, resolveCountryFlagUrl } from '../context/CountriesContext';

export default function GlobalReach() {
  const { activeCountries } = useSiteCountries();
  const [failedFlags, setFailedFlags] = useState({});

  return (
    <section className="psittacus-global-section" id="global">
      <div className="container">
        <div className="psittacus-header">
          <h2 className="psittacus-title">Our Students Across The Globe</h2>
        </div>

        <div className="global-countries-grid">
          {activeCountries.map((c, index) => {
            const flagUrl = resolveCountryFlagUrl(c);
            const flagKey = c._id || c.name || index;
            const showFallbackIcon = !flagUrl || failedFlags[flagKey];

            return (
              <div key={flagKey} className="country-flag-card">
                <div className="flag-icon-wrap">
                  {showFallbackIcon ? (
                    <Globe size={22} color="#0072CE" aria-hidden="true" />
                  ) : (
                    <img
                      src={flagUrl}
                      alt={c.name}
                      className="country-flag-img"
                      onError={() => setFailedFlags(prev => ({ ...prev, [flagKey]: true }))}
                    />
                  )}
                </div>
                <span className="country-flag-name">{c.name}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

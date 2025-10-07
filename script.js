
document.addEventListener('DOMContentLoaded', () => {
  const dayNames = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
  const now = new Date();
  const today = dayNames[now.getDay()];
  document.querySelectorAll('[data-day]').forEach(tr => {
    if (tr.getAttribute('data-day') === today) {
      tr.style.fontWeight = '700';
      tr.style.color = 'var(--primary)';
    }
  });

  // LocalBusiness JSON-LD
  const data = {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    "name": "3 Brothers General Auto Repair",
    "telephone": "+15629264428",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "11828 Alondra Blvd",
      "addressLocality": "Norwalk",
      "addressRegion": "CA",
      "postalCode": "90650"
    },
    "url": "https://<your-username>.github.io/three-brothers-auto/",
    "image": "assets/logo.svg",
    "priceRange": "$$",
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification", "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday"], "opens": "07:30", "closes": "20:00"
      },
      {
        "@type": "OpeningHoursSpecification", "dayOfWeek": ["Saturday"], "opens": "08:00", "closes": "17:00"
      }
    ],
    "sameAs": []
  };
  const script = document.createElement('script');
  script.type = 'application/ld+json';
  script.textContent = JSON.stringify(data);
  document.head.appendChild(script);
});

import React from 'react';
import {
  BUSINESS_NAME,
  BUSINESS_PHONE,
  BUSINESS_EMAIL,
  BUSINESS_ADDRESS,
  BUSINESS_FOUNDER,
  BUSINESS_ROLE,
  SERVICES_DATA,
  COURSES_DATA
} from '../config/businessData';

/**
 * JsonLdSchema component injects Schema.org structured data (JSON-LD)
 * for the studio business, individual bridal makeup services, and academy training courses.
 * This improves Google Search indexing, rich results, and localized SEO snippet visibility.
 */
export const JsonLdSchema: React.FC = () => {
  // Helper to extract numeric price from string formatted like "₹15,000" -> 15000
  const parsePrice = (priceStr: string): number => {
    if (!priceStr) return 0;
    const numeric = priceStr.replace(/[^0-9]/g, '');
    return parseFloat(numeric) || 0;
  };

  const domain = 'https://deepikamakeupstudio.com';

  // 1. BeautySalon LocalBusiness Schema
  const businessSchema = {
    '@context': 'https://schema.org',
    '@type': 'BeautySalon',
    '@id': `${domain}/#salon`,
    'name': BUSINESS_NAME,
    'image': 'https://raw.githubusercontent.com/dswebcraft/deepikasharmamakeupstudio/main/public/images/hero.jpg',
    'description': 'Premier Lakmé Certified bridal makeup studio & professional beauty academy by Deepika Sharma. Specialized in HD Bridal Makeup, Airbrushing, Engagement, Party Makeup & Certified Academy Courses.',
    'url': domain,
    'telephone': BUSINESS_PHONE,
    'email': BUSINESS_EMAIL,
    'priceRange': '₹1,000 - ₹35,000',
    'founder': {
      '@type': 'Person',
      'name': BUSINESS_FOUNDER,
      'jobTitle': BUSINESS_ROLE,
      'description': 'Lakmé Academy Certified Professional Makeup Artist & Master Trainer'
    },
    'address': {
      '@type': 'PostalAddress',
      'streetAddress': 'LB0738, Lakhpedabagh Road, Behind Akash Palace',
      'addressLocality': 'Barabanki',
      'addressRegion': 'Uttar Pradesh',
      'postalCode': '225001',
      'addressCountry': 'IN'
    },
    'geo': {
      '@type': 'GeoCoordinates',
      'latitude': '26.9248',
      'longitude': '81.1834'
    },
    'openingHoursSpecification': [
      {
        '@type': 'OpeningHoursSpecification',
        'dayOfWeek': [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday'
        ],
        'opens': '09:00',
        'closes': '20:00'
      }
    ],
    'areaServed': [
      {
        '@type': 'AdministrativeArea',
        'name': 'Barabanki'
      },
      {
        '@type': 'AdministrativeArea',
        'name': 'Lucknow'
      },
      {
        '@type': 'AdministrativeArea',
        'name': 'Uttar Pradesh'
      }
    ],
    'aggregateRating': {
      '@type': 'AggregateRating',
      'ratingValue': '5.0',
      'reviewCount': '128',
      'bestRating': '5',
      'worstRating': '1'
    },
    'hasOfferCatalog': {
      '@type': 'OfferCatalog',
      'name': 'Makeup Services & Academy Courses Catalog',
      'itemListElement': [
        ...SERVICES_DATA.map((service, idx) => ({
          '@type': 'OfferCatalog',
          'name': service.name,
          'itemListElement': [
            {
              '@type': 'Offer',
              'itemOffered': {
                '@type': 'Service',
                'name': service.name,
                'description': service.description
              },
              'price': parsePrice(service.price),
              'priceCurrency': 'INR'
            }
          ]
        })),
        ...COURSES_DATA.map((course, idx) => ({
          '@type': 'OfferCatalog',
          'name': course.title,
          'itemListElement': [
            {
              '@type': 'Offer',
              'itemOffered': {
                '@type': 'Course',
                'name': course.title,
                'description': course.description
              },
              'price': parsePrice(course.fees),
              'priceCurrency': 'INR'
            }
          ]
        }))
      ]
    }
  };

  // 2. Individual Service Schemas for Bridal, Pre-Wedding, Party, Hairstyling & Draping
  const serviceSchemas = SERVICES_DATA.map((service) => {
    const priceVal = parsePrice(service.price);
    return {
      '@context': 'https://schema.org',
      '@type': 'Service',
      '@id': `${domain}/#service-${service.id}`,
      'name': service.name,
      'serviceType': service.category === 'Bridal' ? 'Bridal Makeup' : `${service.category} Service`,
      'category': service.category,
      'description': service.description,
      'provider': {
        '@type': 'BeautySalon',
        'name': BUSINESS_NAME,
        'telephone': BUSINESS_PHONE,
        'url': domain,
        'address': {
          '@type': 'PostalAddress',
          'streetAddress': 'LB0738, Lakhpedabagh Road',
          'addressLocality': 'Barabanki',
          'addressRegion': 'Uttar Pradesh',
          'addressCountry': 'IN'
        }
      },
      'areaServed': {
        '@type': 'State',
        'name': 'Uttar Pradesh, India'
      },
      'offers': {
        '@type': 'Offer',
        'price': priceVal,
        'priceCurrency': 'INR',
        'priceValidUntil': '2027-12-31',
        'availability': 'https://schema.org/InStock',
        'url': `${domain}/#services`,
        'seller': {
          '@type': 'BeautySalon',
          'name': BUSINESS_NAME
        }
      }
    };
  });

  // 3. Individual Course Schemas for Training Courses & Masterclasses
  const courseSchemas = COURSES_DATA.map((course) => {
    const feesVal = parsePrice(course.fees);
    return {
      '@context': 'https://schema.org',
      '@type': 'Course',
      '@id': `${domain}/#course-${course.id}`,
      'name': course.title,
      'description': course.description,
      'provider': {
        '@type': 'EducationalOrganization',
        'name': `${BUSINESS_NAME} - Beauty Academy`,
        'sameAs': domain,
        'address': {
          '@type': 'PostalAddress',
          'streetAddress': BUSINESS_ADDRESS,
          'addressLocality': 'Barabanki',
          'addressRegion': 'Uttar Pradesh',
          'addressCountry': 'IN'
        }
      },
      'educationalCredentialAwarded': course.certificateInfo,
      'hasCourseInstance': {
        '@type': 'CourseInstance',
        'courseMode': 'Onsite',
        'courseWorkload': course.duration,
        'instructor': {
          '@type': 'Person',
          'name': BUSINESS_FOUNDER,
          'jobTitle': BUSINESS_ROLE
        },
        'location': {
          '@type': 'Place',
          'name': `${BUSINESS_NAME} Academy Training Studio`,
          'address': BUSINESS_ADDRESS
        }
      },
      'offers': {
        '@type': 'Offer',
        'price': feesVal,
        'priceCurrency': 'INR',
        'category': 'Professional Beauty & Makeup Training',
        'availability': 'https://schema.org/InStock',
        'url': `${domain}/#academy`
      }
    };
  });

  // Combine into structured array
  const allSchemas = [businessSchema, ...serviceSchemas, ...courseSchemas];

  return (
    <>
      {allSchemas.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema, null, 2) }}
        />
      ))}
    </>
  );
};

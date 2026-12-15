// Service providers that ship with the site, shown alongside the records
// managed in the Admin panel. Newest first, matching the Admin convention.
// If one of these is later added through the Admin panel, the Admin record
// wins and this entry is skipped (matched by phone number), so it never
// appears twice.
export const BUILT_IN_SERVICE_PROVIDERS = [
  {
    name: 'Dasari Chandrasekar',
    location: 'Rehmath Nagar, Yousufguda, Hyderabad 500045',
    services: 'Admissions, Medical, Bulk Resellers',
    phones: ['9866120587'],
  },
  {
    name: 'Namitha',
    location: 'Chennai',
    services: 'Digital Mind Hub - AI with Digital Marketing Business',
    phones: ['9150795790'],
  },
  {
    name: 'Gopinath Reddy',
    location: 'Hyderabad & Nellore',
    services: 'IT Trainings, Non-IT Trainings, Job Placements, Visas, Projects',
    phones: ['9440760007'],
  },
  {
    name: 'K Sravan Reddy',
    location: 'Office No. 320, LB Nagar, LPT Market, Hyderabad',
    services: 'Finance, All Types of Insurance, Passport Applications, All Types of Visa Processing',
    phones: ['8184855237'],
  },
  {
    name: 'Gopal Reddy',
    location: 'KPHB, Hyderabad',
    services: 'Loans, Finance, Visa Processing, Admissions, Abroad Immigration Services, Medical & Health Consultation',
    phones: ['8688946607'],
  },
]

const lastTenDigits = (phone) => (phone || '').toString().replace(/\D/g, '').slice(-10)

// Puts the built-in providers ahead of the Admin-managed cards, dropping any
// built-in provider whose number already exists in the Admin data.
export const withBuiltInServiceProviders = (cards = []) => {
  const known = new Set(
    cards.flatMap((card) => (card.persons || []).flatMap((p) => (p.phones || []).map(lastTenDigits)))
  )
  const persons = BUILT_IN_SERVICE_PROVIDERS.filter(
    (p) => !p.phones.some((ph) => known.has(lastTenDigits(ph)))
  )
  if (persons.length === 0) return cards
  return [{ _id: 'built-in-service-providers', state: '', order: -1, persons }, ...cards]
}

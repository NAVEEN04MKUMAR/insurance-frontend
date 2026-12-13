import QuoteForm from './QuoteForm.jsx';
import { ALL_POLICIES } from './policyCatalog.js';

// POST /api/building takes a `locations` array; this screen sends one location per submit.
const buildCreateBody = ({ action, customerReferenceNo, customerName, broker, location }) => ({
  action,
  customerReferenceNo,
  customerName,
  broker,
  locations: [location],
});

const BuildingInsurance = () => (
  <QuoteForm
    title="Building insurance"
    description="Combine building policies with common policies per location. Building lines and common lines are stored in separate tables but shown together."
    catalog={ALL_POLICIES}
    endpoints={{
      create: '/building',
      get: (reference) => `/get-building-data/${reference}`,
      update: '/update-building-data',
    }}
    supportsAddLocation
    buildCreateBody={buildCreateBody}
  />
);

export default BuildingInsurance;

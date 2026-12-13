import QuoteForm from './QuoteForm.jsx';
import { ALL_POLICIES } from './policyCatalog.js';

// POST /api/package creates a single-location package quote.
const buildCreateBody = ({ customerName, broker, location }) => ({
  customerName,
  broker,
  locationName: location.locationName,
  address: location.address,
  policies: location.policies,
});

const PackageInsurance = () => (
  <QuoteForm
    title="Package insurance"
    description="A single-location package that mixes building and common policies in one quote."
    catalog={ALL_POLICIES}
    endpoints={{
      create: '/package',
      get: (reference) => `/get-package-data/${reference}`,
      update: '/update-package-data',
    }}
    supportsAddLocation={false}
    buildCreateBody={buildCreateBody}
  />
);

export default PackageInsurance;

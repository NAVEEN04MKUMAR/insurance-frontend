import QuoteForm from './QuoteForm.jsx';
import { COMMON_POLICIES } from './policyCatalog.js';

// POST /api/common takes a single location at the top level of the body.
const buildCreateBody = ({ action, customerReferenceNo, customerName, broker, location }) => ({
  action,
  customerReferenceNo,
  customerName,
  broker,
  locationName: location.locationName,
  address: location.address,
  policies: location.policies,
});

const CommonInsurance = () => (
  <QuoteForm
    title="Common insurance"
    description="Quote health, motor, home, life and travel cover for one or more customer locations."
    catalog={COMMON_POLICIES}
    endpoints={{
      create: '/common',
      get: (reference) => `/get-data/${reference}`,
      update: '/update-common',
    }}
    supportsAddLocation
    buildCreateBody={buildCreateBody}
  />
);

export default CommonInsurance;

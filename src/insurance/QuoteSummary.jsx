import PropTypes from 'prop-types';
import { policyName } from './policyCatalog.js';

const formatAmount = (value, currency) =>
  `${Number(value).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ${currency}`;

/** Read-only view of a saved quote, grouped by location, with an "Edit" button per location. */
const QuoteSummary = ({ quote, onEditLocation, editingLocationId }) => (
  <section className="card">
    <h2>Quote {quote.customerReferenceNo}</h2>
    <p className="muted">
      Customer: <strong>{quote.customerName}</strong> · Period: {quote.policyStartDate} to{' '}
      {quote.policyEndDate} · Broker: {quote.broker.name} ({quote.broker.email})
    </p>

    {quote.locations.map((location) => (
      <div key={location.locationId} style={{ marginBottom: '1.25rem' }}>
        <div className="actions" style={{ justifyContent: 'space-between', alignItems: 'center' }}>
          <h3 style={{ margin: '0.5rem 0' }}>
            Location {location.locationId}: {location.locationName}
            <span className="muted"> — {location.address}</span>
          </h3>
          <button
            type="button"
            className="secondary"
            onClick={() => onEditLocation(location)}
            disabled={editingLocationId === location.locationId}
          >
            {editingLocationId === location.locationId ? 'Editing' : 'Edit'}
          </button>
        </div>
        <table>
          <thead>
            <tr>
              <th>Policy</th>
              <th>Type</th>
              <th>Section</th>
              <th className="number">Amount</th>
            </tr>
          </thead>
          <tbody>
            {location.policies.map((policy) => (
              <tr key={policy.policyId}>
                <td>{policyName(policy.policyId)}</td>
                <td>{policy.type}</td>
                <td>{policy.sectionName ?? policy.sectionId ?? '-'}</td>
                <td className="number">{formatAmount(policy.amount, quote.currency)}</td>
              </tr>
            ))}
            <tr>
              <th colSpan={3}>Location total</th>
              <th className="number">{formatAmount(location.totalAmount, quote.currency)}</th>
            </tr>
          </tbody>
        </table>
      </div>
    ))}
  </section>
);

QuoteSummary.propTypes = {
  quote: PropTypes.shape({
    customerReferenceNo: PropTypes.string.isRequired,
    customerName: PropTypes.string.isRequired,
    policyStartDate: PropTypes.string,
    policyEndDate: PropTypes.string,
    currency: PropTypes.string,
    broker: PropTypes.shape({ name: PropTypes.string, email: PropTypes.string }).isRequired,
    locations: PropTypes.arrayOf(
      PropTypes.shape({
        locationId: PropTypes.number.isRequired,
        locationName: PropTypes.string.isRequired,
        address: PropTypes.string.isRequired,
        totalAmount: PropTypes.number.isRequired,
        policies: PropTypes.arrayOf(
          PropTypes.shape({
            amountId: PropTypes.number.isRequired,
            policyId: PropTypes.number.isRequired,
            type: PropTypes.string.isRequired,
            sectionId: PropTypes.string,
            sectionName: PropTypes.string,
            amount: PropTypes.number.isRequired,
          }),
        ).isRequired,
      }),
    ).isRequired,
  }).isRequired,
  onEditLocation: PropTypes.func.isRequired,
  editingLocationId: PropTypes.number,
};

export default QuoteSummary;

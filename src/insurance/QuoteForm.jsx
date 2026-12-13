import { useState } from 'react';
import PropTypes from 'prop-types';
import api, { errorMessage } from '../api.js';
import PolicySelector from './PolicySelector.jsx';
import QuoteSummary from './QuoteSummary.jsx';

const ADD_CUSTOMER = 'add-customer';
const ADD_LOCATION = 'add-location';
const EMPTY_BROKER = { name: '', contact: '', email: '' };

/**
 * Shared quote screen used by the common, building and package pages.
 *
 * - Create mode: "add-customer" creates a new quote; "add-location" adds a location
 *   to an existing quote (when the flow supports it).
 * - Edit mode: updates one saved location (PUT), including adding/removing policies.
 *
 * The quote shown on screen always comes from the API response, never from local guesses.
 */
const QuoteForm = ({ title, description, catalog, endpoints, supportsAddLocation, buildCreateBody }) => {
  const [quote, setQuote] = useState(null);
  const [action, setAction] = useState(ADD_CUSTOMER);
  const [referenceInput, setReferenceInput] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [broker, setBroker] = useState(EMPTY_BROKER);
  const [locationName, setLocationName] = useState('');
  const [address, setAddress] = useState('');
  const [amounts, setAmounts] = useState({});
  const [editingLocationId, setEditingLocationId] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const isEditing = editingLocationId !== null;

  const resetLocationFields = () => {
    setLocationName('');
    setAddress('');
    setAmounts({});
    setEditingLocationId(null);
  };

  /** Converts the selected checkboxes + amounts into the API's policy objects. */
  const selectedPolicies = () =>
    catalog
      .filter((policy) => policy.policyId in amounts)
      .map((policy) => ({
        policyId: policy.policyId,
        type: policy.type,
        sectionId: policy.sectionId,
        sectionName: policy.sectionName,
        amount: Number(amounts[policy.policyId]),
      }));

  const run = async (task) => {
    setBusy(true);
    setError('');
    setNotice('');
    try {
      await task();
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  /** Loads a quote by the reference passed in (not from possibly stale state). */
  const fetchQuote = (reference) =>
    run(async () => {
      const response = await api.get(endpoints.get(encodeURIComponent(reference.trim())));
      setQuote(response.data.data);
      setReferenceInput(response.data.data.customerReferenceNo);
      resetLocationFields();
      if (supportsAddLocation) setAction(ADD_LOCATION);
    });

  const handleCreate = () =>
    run(async () => {
      const policies = selectedPolicies();
      if (policies.length === 0) throw new Error('Select at least one policy.');

      const hasBroker = Object.values(broker).some((value) => value.trim() !== '');
      const body = buildCreateBody({
        action,
        customerReferenceNo: action === ADD_LOCATION ? referenceInput.trim() : undefined,
        customerName,
        broker: hasBroker ? broker : undefined,
        location: { locationName, address, policies },
      });

      const response = await api.post(endpoints.create, body);
      const { customerReferenceNo, quote: savedQuote } = response.data.data;
      setQuote(savedQuote);
      setReferenceInput(customerReferenceNo);
      resetLocationFields();
      if (supportsAddLocation) setAction(ADD_LOCATION);
      setNotice(`${response.data.message} Reference: ${customerReferenceNo}`);
    });

  const handleUpdate = () =>
    run(async () => {
      const policies = selectedPolicies();
      if (policies.length === 0) throw new Error('Select at least one policy.');

      const response = await api.put(endpoints.update, {
        customerReferenceNo: quote.customerReferenceNo,
        locationId: editingLocationId,
        customerName,
        locationName,
        address,
        policies,
      });
      setQuote(response.data.data);
      resetLocationFields();
      setNotice(response.data.message);
    });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isEditing) handleUpdate();
    else handleCreate();
  };

  const startEdit = (location) => {
    setEditingLocationId(location.locationId);
    setCustomerName(quote.customerName);
    setLocationName(location.locationName);
    setAddress(location.address);
    setAmounts(
      Object.fromEntries(location.policies.map((policy) => [policy.policyId, String(policy.amount)])),
    );
    setError('');
    setNotice('');
  };

  const startNewQuote = () => {
    setQuote(null);
    setAction(ADD_CUSTOMER);
    setReferenceInput('');
    setCustomerName('');
    setBroker(EMPTY_BROKER);
    resetLocationFields();
    setError('');
    setNotice('');
  };

  const needsCustomerName = isEditing || action === ADD_CUSTOMER;

  return (
    <>
      <h2>{title}</h2>
      <p className="muted">{description}</p>

      {error && <div className="alert error" role="alert">{error}</div>}
      {notice && <div className="alert success">{notice}</div>}

      <section className="card">
        <form
          className="actions"
          onSubmit={(e) => {
            e.preventDefault();
            fetchQuote(referenceInput);
          }}
        >
          <label style={{ flex: 1 }}>
            Customer reference no.
            <input
              value={referenceInput}
              onChange={(e) => setReferenceInput(e.target.value)}
              placeholder="AIC-CUST-..."
            />
          </label>
          <div className="actions" style={{ alignItems: 'flex-end' }}>
            <button type="submit" className="secondary" disabled={busy || !referenceInput.trim()}>
              Load quote
            </button>
            <button type="button" className="secondary" onClick={startNewQuote} disabled={busy}>
              New quote
            </button>
          </div>
        </form>
      </section>

      <section className="card">
        <h3 style={{ marginTop: 0 }}>
          {isEditing
            ? `Edit location ${editingLocationId}`
            : action === ADD_LOCATION
              ? 'Add a location to the quote'
              : 'New customer quote'}
        </h3>
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            {supportsAddLocation && !isEditing && (
              <label>
                Action
                <select value={action} onChange={(e) => setAction(e.target.value)}>
                  <option value={ADD_CUSTOMER}>Add customer</option>
                  <option value={ADD_LOCATION}>Add location</option>
                </select>
              </label>
            )}
            {needsCustomerName && (
              <label>
                Customer name
                <input value={customerName} onChange={(e) => setCustomerName(e.target.value)} required />
              </label>
            )}
            <label>
              Location name
              <input value={locationName} onChange={(e) => setLocationName(e.target.value)} required />
            </label>
            <label>
              Address
              <input value={address} onChange={(e) => setAddress(e.target.value)} required />
            </label>
          </div>

          {!isEditing && action === ADD_LOCATION && (
            <p className="muted">
              The location is added to the reference entered above
              {referenceInput.trim() ? ` (${referenceInput.trim()})` : ''}.
            </p>
          )}

          {!isEditing && action === ADD_CUSTOMER && (
            <fieldset>
              <legend>Broker (optional)</legend>
              <div className="form-grid" style={{ marginBottom: 0 }}>
                <label>
                  Name
                  <input
                    value={broker.name}
                    onChange={(e) => setBroker({ ...broker, name: e.target.value })}
                    placeholder="Sample Broker"
                  />
                </label>
                <label>
                  Contact
                  <input
                    value={broker.contact}
                    onChange={(e) => setBroker({ ...broker, contact: e.target.value })}
                  />
                </label>
                <label>
                  Email
                  <input
                    type="email"
                    value={broker.email}
                    onChange={(e) => setBroker({ ...broker, email: e.target.value })}
                    placeholder="broker@example.com"
                  />
                </label>
              </div>
            </fieldset>
          )}

          <PolicySelector catalog={catalog} amounts={amounts} onChange={setAmounts} />

          <div className="actions">
            <button type="submit" disabled={busy || (action === ADD_LOCATION && !isEditing && !referenceInput.trim())}>
              {busy
                ? 'Saving...'
                : isEditing
                  ? 'Update location'
                  : action === ADD_LOCATION
                    ? 'Add location'
                    : 'Create quote'}
            </button>
            {isEditing && (
              <button type="button" className="secondary" onClick={resetLocationFields} disabled={busy}>
                Cancel
              </button>
            )}
          </div>
        </form>
      </section>

      {quote && (
        <QuoteSummary quote={quote} onEditLocation={startEdit} editingLocationId={editingLocationId} />
      )}
    </>
  );
};

QuoteForm.propTypes = {
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  catalog: PropTypes.arrayOf(PropTypes.object).isRequired,
  endpoints: PropTypes.shape({
    create: PropTypes.string.isRequired,
    get: PropTypes.func.isRequired,
    update: PropTypes.string.isRequired,
  }).isRequired,
  supportsAddLocation: PropTypes.bool,
  buildCreateBody: PropTypes.func.isRequired,
};

export default QuoteForm;

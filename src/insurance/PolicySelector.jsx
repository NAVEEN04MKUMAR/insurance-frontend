import PropTypes from 'prop-types';

/**
 * Checkbox list of policies with an amount input for each selected policy.
 * `amounts` maps policyId -> amount (string); a policy is selected when it has a key.
 */
const PolicySelector = ({ catalog, amounts, onChange }) => {
  const toggle = (policyId) => {
    const next = { ...amounts };
    if (policyId in next) {
      delete next[policyId];
    } else {
      next[policyId] = '';
    }
    onChange(next);
  };

  const setAmount = (policyId, value) => onChange({ ...amounts, [policyId]: value });

  return (
    <fieldset>
      <legend>Policies</legend>
      {catalog.map((policy) => {
        const selected = policy.policyId in amounts;
        const inputId = `policy-${policy.policyId}`;
        return (
          <div className="policy-row" key={policy.policyId}>
            <label htmlFor={inputId}>
              <input
                id={inputId}
                type="checkbox"
                checked={selected}
                onChange={() => toggle(policy.policyId)}
              />
              {policy.name}
              <span className="muted">({policy.type})</span>
            </label>
            {selected && (
              <input
                type="number"
                min="0"
                step="0.01"
                placeholder="Amount"
                aria-label={`${policy.name} amount`}
                value={amounts[policy.policyId]}
                onChange={(e) => setAmount(policy.policyId, e.target.value)}
                required
              />
            )}
          </div>
        );
      })}
    </fieldset>
  );
};

PolicySelector.propTypes = {
  catalog: PropTypes.arrayOf(
    PropTypes.shape({
      policyId: PropTypes.number.isRequired,
      name: PropTypes.string.isRequired,
      type: PropTypes.string.isRequired,
    }),
  ).isRequired,
  amounts: PropTypes.objectOf(PropTypes.string).isRequired,
  onChange: PropTypes.func.isRequired,
};

export default PolicySelector;

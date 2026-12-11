import { useState } from 'react';
import './RoleActionDialog.css';

export default function RoleActionDialog({
  title,
  fields,
  onSubmit,
  onClose,
  submitLabel = 'Save',
  showCancel = true,
}) {
  const [error, setError] = useState('');

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    const values = Object.fromEntries(new FormData(event.currentTarget));
    const result = await onSubmit(values);
    if (typeof result === 'string') {
      setError(result);
      return;
    }
    onClose();
  };

  return (
    <div className="role-dialog-backdrop">
      <section className="role-dialog" role="dialog" aria-modal="true" aria-labelledby="role-dialog-title">
        <form onSubmit={submit}>
          <div className="role-dialog-heading">
            <h2 id="role-dialog-title">{title}</h2>
            <button type="button" className="role-dialog-close" aria-label="Close dialog" onClick={onClose}>×</button>
          </div>
          <div className="role-dialog-fields">
            {fields.map((field) => (
              field.type === 'note' ? (
                <p className="role-dialog-note" key={field.name}>{field.value}</p>
              ) : (
              <label className="role-dialog-field" key={field.name}>
                <span>{field.label}</span>
                {field.type === 'textarea' ? (
                  <textarea name={field.name} required={field.required} defaultValue={field.value} readOnly={field.readOnly} rows={field.rows || 3} />
                ) : field.type === 'select' ? (
                  <select name={field.name} required={field.required} defaultValue={field.value ?? field.options?.[0] ?? ''} disabled={field.readOnly}>
                    {field.options?.map((option) => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                ) : (
                  <input
                    name={field.name}
                    type={field.type || 'text'}
                    required={field.required}
                    defaultValue={field.type === 'file' ? undefined : field.value}
                    readOnly={field.readOnly}
                    disabled={field.readOnly}
                    min={field.min}
                    max={field.max}
                    step={field.step}
                    pattern={field.pattern}
                    accept={field.accept}
                    placeholder={field.placeholder}
                  />
                )}
              </label>
              )
            ))}
          </div>
          {error && <p className="role-dialog-error" role="alert">{error}</p>}
          <div className="role-dialog-actions">
            {showCancel && <button type="button" className="role-outline-button" onClick={onClose}>Cancel</button>}
            <button type="submit" className="role-action-button">{submitLabel}</button>
          </div>
        </form>
      </section>
    </div>
  );
}

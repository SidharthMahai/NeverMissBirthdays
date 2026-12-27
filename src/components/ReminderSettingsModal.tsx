import { FormEvent, useState } from 'react';
import { reminderDays, ReminderPreferences } from '../types/birthday';

interface ReminderSettingsModalProps {
  initial: ReminderPreferences;
  saving: boolean;
  onClose: () => void;
  onSave: (settings: ReminderPreferences) => Promise<void>;
}

export const ReminderSettingsModal = ({ initial, saving, onClose, onSave }: ReminderSettingsModalProps) => {
  const [reminderEnabled, setReminderEnabled] = useState(Boolean(initial?.reminderEnabled));
  const [reminderEmail, setReminderEmail] = useState(initial?.reminderEmail ?? '');
  const [error, setError] = useState('');
  const [days, setDays] = useState(initial.days);
  const [weekly, setWeekly] = useState(initial.weekly);
  const [monthly, setMonthly] = useState(initial.monthly);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (saving) {
      return;
    }

    const email = reminderEmail.trim();
    if (reminderEnabled && !email) {
      setError('Please enter an email to enable reminders.');
      return;
    }

    if (reminderEnabled && !days.length && !weekly && !monthly) {
      setError('Choose at least one reminder or digest.');
      return;
    }
    try {
      setError('');
      await onSave({
        reminderEnabled,
        days, weekly, monthly,
        reminderEmail: reminderEnabled ? email : undefined,
      });
      onClose();
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Could not update reminder settings.';
      setError(message);
    }
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <form className="modal-card" onSubmit={handleSubmit}>
        <div className="modal-header">
          <h3>Email Reminder Settings</h3>
          <button type="button" className="ghost" onClick={onClose} disabled={saving}>
            Close
          </button>
        </div>

        <p className="settings-copy">
          Choose when to hear about your saved birthdays. All dates use India time.
        </p>

        <fieldset>
          <legend>Email reminders</legend>
          <div className="inline-options">
            <label>
              <input
                type="checkbox"
                checked={reminderEnabled}
                onChange={(event) => setReminderEnabled(event.target.checked)}
                disabled={saving}
              />
              Enable email reminders for this account
            </label>
          </div>
        </fieldset>

        {reminderEnabled ? (
          <>
          <label>
            Reminder email
            <input
              type="email"
              placeholder="you@example.com"
              value={reminderEmail}
              onChange={(event) => setReminderEmail(event.target.value)}
              disabled={saving}
            />
          </label>
          <fieldset disabled={saving}>
            <legend>Individual reminders</legend>
            <div className="inline-options timing">
              {reminderDays.map(day => (
                <label key={day}>
                  <input type="checkbox" checked={days.includes(day)}
                    onChange={event => setDays(event.target.checked
                      ? [...days, day] : days.filter(value => value !== day))} />
                  {day === 0 ? 'On the birthday' : day === 1 ? '1 day before' : day + ' days before'}
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset disabled={saving}>
            <legend>Birthday digests</legend>
            <div className="inline-options timing">
              <label><input type="checkbox" checked={weekly} onChange={event => setWeekly(event.target.checked)} />
                Weekly on Monday</label>
              <label><input type="checkbox" checked={monthly} onChange={event => setMonthly(event.target.checked)} />
                Monthly on the 1st</label>
            </div>
            <small>Only sent when there are birthdays that week or month. For digests only, clear individual reminders.</small>
          </fieldset>
          </>
        ) : (
          <small>Email reminders are currently disabled for this account.</small>
        )}

        <div className="actions-row">
          <button type="submit" disabled={saving}>
            {saving ? 'Saving...' : 'Save settings'}
          </button>
        </div>

        {error ? <small role="alert">{error}</small> : null}
      </form>
    </div>
  );
};

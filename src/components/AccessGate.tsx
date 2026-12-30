import { FormEvent, useState } from 'react';
import { PartyHeader } from './PartyHeader';

interface AccessGateProps {
  onAccessGranted: (accessId: string) => void;
}

export const AccessGate = ({ onAccessGranted }: AccessGateProps) => {
  const [accessId, setAccessId] = useState('');

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const normalized = accessId.trim();
    if (!normalized) {
      return;
    }
    onAccessGranted(normalized);
  };

  return (
    <div className="auth-shell">
      <div className="auth-card">
        <PartyHeader />
        <h1>More cake.<br />Fewer belated wishes.</h1>
        <p>
          Use your private access ID to unlock your birthday vault. Add dates once, and future-you gets
          timely email reminders before social disaster strikes.
        </p>

        <form onSubmit={handleSubmit} className="auth-form">
          <label htmlFor="access-id">Private Access ID</label>
          <input
            id="access-id"
            value={accessId}
            onChange={(event) => setAccessId(event.target.value)}
            placeholder="e.g. sidharth-personal"
            autoComplete="off"
          />
          <button type="submit">Enter NeverMissBirthdays</button>
        </form>
        <small>
          Keep your ID private. Anyone with it can access your birthdays.
        </small>
      </div>
    </div>
  );
};

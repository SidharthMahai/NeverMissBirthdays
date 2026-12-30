import { FormEvent, useState } from 'react';
import { PartyBrand } from './PartyHeader';
import { BirthdayCake } from './BirthdayCake';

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
    <main className="auth-shell">
      <PartyBrand />
      <div className="auth-stage">
        <BirthdayCake />
        <div className="auth-card">
        <h1>More cake.<br /><em>Fewer belated</em> wishes.</h1>
        <p>
          Save birthdays once and get email reminders before the big day. You take the credit for remembering.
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
          <button type="submit">Enter NeverMissBirthdays <span aria-hidden="true">&rarr;</span></button>
        </form>
        <small>
          Keep your ID private. Anyone with it can access your birthdays.
        </small>
        </div>
      </div>
      <footer>Created by <strong>Sidharth Mahai</strong></footer>
    </main>
  );
};

import { useEffect, useRef, useState } from 'react';

export function WishDialog({ name, onClose }: { name: string; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const first = name.trim().split(/\s+/)[0];
  const templates = {
    Warm: `Happy birthday, ${first}! So glad you're in my life. Hope today is full of your favorite people and a very good cake.`,
    Playful: `Happy birthday, ${first}! I remembered all by myself. Please direct any follow-up questions to my calendar.`,
    Simple: `Happy birthday, ${first}! Hope you have a lovely day and a wonderful year ahead.`,
    Professional: `Happy birthday, ${first}! Wishing you a year of good health, happiness and success.`,
  };
  const [tone, setTone] = useState('Warm');
  const [message, setMessage] = useState(templates.Warm);
  useEffect(() => {
    const element = dialog.current!;
    element.showModal();
    return () => element.close();
  }, []);
  return (
    <dialog ref={dialog} aria-labelledby="wish-title" onCancel={onClose} className="wish-dialog">
      <div className="modal-header">
        <h3 id="wish-title">A wish for {name}</h3>
        <button className="ghost" onClick={onClose}>Close</button>
      </div>
      <div className="view-switch">
        {Object.entries(templates).map(([label, text]) => (
          <button key={label} aria-pressed={tone === label}
            onClick={() => { setTone(label); setMessage(text); }}>{label}</button>
        ))}
      </div>
      <label>Your message
        <textarea rows={5} value={message} onChange={event => setMessage(event.target.value)} />
      </label>
      <p>Choose the chat in WhatsApp and review your wish before sending.</p>
      <a className="wish" target="_blank" rel="noopener noreferrer"
        href={message.trim() ? 'https://wa.me/?text=' + encodeURIComponent(message.trim()) : undefined}>
        Open WhatsApp
      </a>
    </dialog>
  );
}

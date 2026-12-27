import { useEffect, useRef, useState } from 'react';
import { wishTemplates } from '../utils/wishes';
import { normalizeWhatsAppNumber, whatsAppLink } from '../utils/whatsapp';

type Tone = keyof typeof wishTemplates;

export function WishDialog({ name, number, onClose }: { name: string; number?: string; onClose: () => void }) {
  const recipient = normalizeWhatsAppNumber(number);
  const dialog = useRef<HTMLDialogElement>(null);
  const first = name.trim().split(/\s+/)[0];
  const [tone, setTone] = useState<Tone>('Short & Sweet');
  const [index, setIndex] = useState(() => Math.floor(Math.random() * wishTemplates[tone].length));
  const [draft, setDraft] = useState<string>();
  const options = wishTemplates[tone];
  const original = options[index].replace('{name}', () => first);
  const message = draft ?? original;

  function choose(next: Tone) {
    if (message !== original && !window.confirm('Replace your edited message with another wish?')) return;
    setIndex(next === tone ? (index + 1) % options.length : 0);
    setTone(next);
    setDraft(undefined);
  }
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
      <label>Wish style
        <select value={tone} onChange={event => choose(event.target.value as Tone)}>
          {Object.keys(wishTemplates).map(label => <option key={label}>{label}</option>)}
        </select>
      </label>
      <label>Your message
        <textarea rows={5} value={message} onChange={event => setDraft(event.target.value)} />
      </label>
      <div className="panel-header wrap">
        <small aria-live="polite">Wish {index + 1} of {options.length}</small>
        <button className="ghost" onClick={() => choose(tone)}>Generate another</button>
      </div>
      <p>{recipient ? 'Opening the chat for ' + recipient + '. Review your wish before sending.'
        : 'Choose the chat in WhatsApp and review your wish before sending.'}</p>
      <a className="wish" target="_blank" rel="noopener noreferrer"
        href={whatsAppLink(message, recipient)}>
        {recipient ? 'Open chat with ' + first : 'Open WhatsApp'}
      </a>
    </dialog>
  );
}

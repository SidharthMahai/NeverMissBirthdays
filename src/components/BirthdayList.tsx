import { useState } from 'react';
import { WishDialog } from './WishDialog';
import { BirthdayRecord } from '../types/birthday';
import { currentAge, daysUntilNextBirthday, formatBirthday, isBirthdayToday } from '../utils/date';
import { relationLabel } from '../utils/relations';

export interface BirthdayListProps {
  records: BirthdayRecord[];
  onEdit: (record: BirthdayRecord) => void;
  onDelete: (record: BirthdayRecord) => void;
  busyId?: string | null;
  actionsDisabled?: boolean;
}

export const BirthdayList = ({
  records,
  onEdit,
  onDelete,
  busyId = null,
  actionsDisabled = false,
}: BirthdayListProps) => {
  const [wishing, setWishing] = useState<BirthdayRecord>();
  if (records.length === 0) {
    return (
      <div className="empty-state">
        <h3>No birthdays match this filter</h3>
        <p>
          This is the calm before the cake storm. Try a different filter or add another person you definitely
          promised yourself you would not forget.
        </p>
      </div>
    );
  }

  return (
    <div className="list-shell">
      {wishing && <WishDialog name={wishing.name} number={wishing.whatsappNumber} onClose={() => setWishing(undefined)} />}
      {records.map((record, index) => {
        const today = isBirthdayToday(record);
        const age = currentAge(record);
        const dueIn = daysUntilNextBirthday(record);
        const dueLabel = today ? 'Today' : Number.isFinite(dueIn) ? `${dueIn} day${dueIn === 1 ? '' : 's'}` : formatBirthday(record);

        return (
          <article
            key={record.id}
            className={`birthday-row ${today ? 'today' : ''}`}
            style={{ animationDelay: `${index * 55}ms` }}
          >
            <div>
              <h4>{record.name}</h4>
              <span>
                {relationLabel(record.relation)} • {formatBirthday(record)}
                {age !== null && ` • Age ${age}`}
              </span>
              {record.notes ? <p>{record.notes}</p> : null}
            </div>

            <div className="row-meta">
              <strong>{dueLabel}</strong>
              <div>
                <button type="button" className="wish" disabled={actionsDisabled}
                  onClick={() => setWishing(record)}>WhatsApp wish</button>
                <button
                  type="button"
                  className="ghost"
                  onClick={() => onEdit(record)}
                  disabled={actionsDisabled}
                >
                  Edit
                </button>
                <button
                  type="button"
                  className="danger"
                  onClick={() => onDelete(record)}
                  disabled={actionsDisabled}
                >
                  {busyId === record.id ? 'Deleting...' : 'Delete'}
                </button>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
};

import { useEffect, useMemo, useState } from 'react';
import { useBirthdays } from '../hooks/useBirthdays';
import { birthdayStore } from '../services/birthdayStore';
import { BirthdayRecord, ReminderSettings } from '../types/birthday';
import { daysUntilNextBirthday, formatBirthday, UPCOMING_DAYS } from '../utils/date';
import { BirthdayFormModal } from './BirthdayFormModal';
import { BirthdayList } from './BirthdayList';
import { BirthdayCalendar } from './BirthdayCalendar';
import { Filters } from './Filters';
import { relationOptions } from '../utils/relations';
import { PartyHeader } from './PartyHeader';
import { ReminderSettingsModal } from './ReminderSettingsModal';
import { StatCard } from './StatCard';

interface DashboardProps {
  accessId: string;
  onChangeUser: () => void;
}

export const Dashboard = ({ accessId, onChangeUser }: DashboardProps) => {
  const {
    records,
    birthdaysToday,
    upcoming,
    filteredRecords,
    filters,
    setFilters,
    createBirthday,
    updateBirthday,
    deleteBirthday,
    loading,
    error,
    reload,
  } = useBirthdays(accessId);

  const [modalOpen, setModalOpen] = useState(false);
  const relations = relationOptions([...records.map(record => record.relation), filters.relation].filter(item => item !== 'all'));
  const [editing, setEditing] = useState<BirthdayRecord | undefined>();
  const [isSaving, setIsSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [notice, setNotice] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [settings, setSettings] = useState<ReminderSettings | null>(null);
  const [settingsLoading, setSettingsLoading] = useState(true);
  const [settingsLoadFailed, setSettingsLoadFailed] = useState(false);
  const [settingsSaving, setSettingsSaving] = useState(false);
  const [settingsModalOpen, setSettingsModalOpen] = useState(false);
  const [accountDeleting, setAccountDeleting] = useState(false);

  const upcomingPreview = useMemo(() => upcoming.slice(0, 3), [upcoming]);
  const [calendar, setCalendar] = useState(false);
  const actionsBusy = isSaving || deletingId !== null || accountDeleting;

  useEffect(() => {
    if (!notice) {
      return;
    }
    const timer = window.setTimeout(() => setNotice(null), 3000);
    return () => window.clearTimeout(timer);
  }, [notice]);

  useEffect(() => {
    const loadSettings = async () => {
      try {
        setSettingsLoading(true);
        setSettingsLoadFailed(false);
        const next = await birthdayStore.getReminderSettings(accessId);
        setSettings(next);
      } catch (err) {
        setSettingsLoadFailed(true);
        const message = err instanceof Error ? err.message : 'Could not load reminder settings.';
        setNotice({ type: 'error', message });
      } finally {
        setSettingsLoading(false);
      }
    };

    void loadSettings();
  }, [accessId]);

  const openCreate = () => {
    setEditing(undefined);
    setModalOpen(true);
  };

  const openEdit = (record: BirthdayRecord) => {
    setEditing(record);
    setModalOpen(true);
  };

  const handleDelete = async (record: BirthdayRecord) => {
    const confirmed = window.confirm(`Delete ${record.name}'s birthday?`);
    if (confirmed) {
      try {
        setDeletingId(record.id);
        await deleteBirthday(record.id);
        setNotice({ type: 'success', message: `${record.name}'s birthday was deleted.` });
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Delete failed.';
        setNotice({ type: 'error', message });
      } finally {
        setDeletingId(null);
      }
    }
  };

  const handleAccountDelete = async () => {
    const firstConfirm = window.confirm(
      'Delete this account and all birthdays/reminder settings tied to this Access ID?',
    );
    if (!firstConfirm) {
      return;
    }

    const secondConfirm = window.prompt('Type DELETE to confirm permanent account deletion:');
    if (secondConfirm !== 'DELETE') {
      setNotice({ type: 'error', message: 'Account deletion cancelled.' });
      return;
    }

    try {
      setAccountDeleting(true);
      const summary = await birthdayStore.deleteAccount(accessId);
      setNotice({
        type: 'success',
        message: `Account deleted. Removed ${summary.deletedBirthdays ?? 0} birthdays and ${summary.deletedSettings ?? 0} reminder setting rows.`,
      });
      window.setTimeout(() => onChangeUser(), 700);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Could not delete this account.';
      setNotice({ type: 'error', message });
    } finally {
      setAccountDeleting(false);
    }
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <PartyHeader />
        <div className="party-copy">
          <h1>Who’s getting cake next?</h1>
          <p>
            Add birthdays once. Pick your email reminders, then let your memory go back to
            forgetting where you left your charger.
          </p>
        </div>
        <div className="topbar-actions">
          <span className="access-pill">ID: {accessId}</span>
          <button type="button" className="ghost" disabled={!settings || settingsLoading || accountDeleting} onClick={() => setSettingsModalOpen(true)}>
            Email Reminder Settings
          </button>
          <button type="button" className="ghost" onClick={onChangeUser}>
            Switch ID
          </button>
          <button type="button" className="danger" onClick={() => void handleAccountDelete()} disabled={actionsBusy}>
            {accountDeleting ? 'Deleting Account...' : 'Delete Account'}
          </button>
          <button type="button" onClick={openCreate} disabled={actionsBusy}>
            Add Birthday
          </button>
        </div>
      </header>
      {notice ? <div className={`toast ${notice.type}`}>{notice.message}</div> : null}
      {settingsLoadFailed && <div role="alert" className="toast error">Reminder settings unavailable. Refresh to retry.</div>}
      {settings && !settings.reminderEnabled ? (
        <div className="empty-state reminder-banner">
          <h3>Email reminders are currently off</h3>
          <p>Enable reminders once and we’ll notify you for all birthdays in this Access ID.</p>
          <button type="button" className="ghost" onClick={() => setSettingsModalOpen(true)}>
            Enable Email Reminders
          </button>
        </div>
      ) : null}

      <section className="stat-grid">
        <StatCard
          title="Birthdays Today"
          value={String(birthdaysToday.length)}
          subtitle={birthdaysToday.length ? 'You remembered in time. Historic.' : 'A rare peaceful day.'}
          icon={<span>🎉</span>}
        />
        <StatCard
          title={`Next ${UPCOMING_DAYS} Days`}
          value={String(upcoming.length)}
          subtitle="Upcoming birthdays worth planning now"
          icon={<span>📅</span>}
        />
        <StatCard
          title="Total Saved"
          value={String(records.length)}
          subtitle="People who expect you to remember"
          icon={<span>👑</span>}
        />
      </section>

      <section className="split-grid">
        <article className="panel">
          <div className="panel-header">
            <h3>Birthdays Today</h3>
          </div>
          {birthdaysToday.length === 0 ? (
            <div className="empty-inline">
              <p>No urgent birthdays today. You can breathe.</p>
            </div>
          ) : (
            <ul className="mini-list">
              {birthdaysToday.map((record, index) => (
                <li key={record.id} style={{ animationDelay: `${index * 55}ms` }}>
                  <strong>{record.name}</strong>
                  <span>{formatBirthday(record)}</span>
                </li>
              ))}
            </ul>
          )}
        </article>

        <article className="panel">
          <div className="panel-header">
            <h3>Upcoming Birthdays</h3>
          </div>
          {upcomingPreview.length === 0 ? (
            <div className="empty-inline">
              <p>Nothing soon. A suspicious amount of calm.</p>
            </div>
          ) : (
            <ul className="mini-list">
              {upcomingPreview.map((record, index) => (
                <li key={record.id} style={{ animationDelay: `${index * 55}ms` }}>
                  <strong>{record.name}</strong>
                  <span>
                    {formatBirthday(record)} • in {daysUntilNextBirthday(record)} days
                  </span>
                </li>
              ))}
            </ul>
          )}
        </article>
      </section>

      <section className="panel">
        <div className="panel-header wrap">
          <h3>All Birthdays</h3>
          <div className="view-switch">
            <button aria-pressed={!calendar} onClick={() => setCalendar(false)}>List</button>
            <button aria-pressed={calendar} onClick={() => setCalendar(true)}>Calendar</button>
          </div>
        </div>
        {!calendar && <Filters relations={relations} value={filters} onChange={setFilters} />}
        {loading ? (
          <div className="empty-inline">
            <p>Loading the celebration ledger...</p>
          </div>
        ) : null}
        {error ? (
          <div className="empty-state">
            <h3>Could not sync right now</h3>
            <p>{error}</p>
            <button type="button" className="ghost" onClick={() => void reload()}>
              Retry
            </button>
          </div>
        ) : null}
        {!loading && !error && calendar && (
          <BirthdayCalendar records={records} onEdit={openEdit}
            onDelete={record => void handleDelete(record)} busyId={deletingId} actionsDisabled={actionsBusy} />
        )}
        {!loading && !error && !calendar ? (
          <BirthdayList
            records={filteredRecords}
            onEdit={openEdit}
            onDelete={(record) => void handleDelete(record)}
            busyId={deletingId}
            actionsDisabled={actionsBusy}
          />
        ) : null}
      </section>

      {modalOpen ? (
        <BirthdayFormModal
          relations={relations}
          record={editing}
          onClose={() => setModalOpen(false)}
          onSave={async (input) => {
            try {
              setIsSaving(true);
              if (editing) {
                await updateBirthday(editing.id, input);
                setNotice({ type: 'success', message: `${input.name} was updated.` });
              } else {
                await createBirthday(input);
                setNotice({ type: 'success', message: `${input.name} was added.` });
              }
            } catch (err) {
              const message = err instanceof Error ? err.message : 'Save failed.';
              setNotice({ type: 'error', message });
              throw err;
            } finally {
              setIsSaving(false);
            }
          }}
          isSubmitting={isSaving}
        />
      ) : null}
      {settingsModalOpen && settings ? (
        <ReminderSettingsModal
          initial={settings}
          saving={settingsSaving}
          onClose={() => setSettingsModalOpen(false)}
          onSave={async (next) => {
            try {
              setSettingsSaving(true);
              const updated = await birthdayStore.updateReminderSettings(accessId, next);
              setSettings(updated);
              setNotice({
                type: 'success',
                message: updated.reminderEnabled
                  ? `Reminders enabled for ${updated.reminderEmail}.`
                  : 'Reminders disabled for this account.',
              });
            } catch (err) {
              const message = err instanceof Error ? err.message : 'Could not save reminder settings.';
              setNotice({ type: 'error', message });
              throw err;
            } finally {
              setSettingsSaving(false);
            }
          }}
        />
      ) : null}
    </div>
  );
};

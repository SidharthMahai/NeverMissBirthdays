# Google Sheets Format (NeverMissBirthdays)

Use the shared tab `birthdays` with this header row in `A1:P1`:

1. `record_id`
2. `user_hash`
3. `name`
4. `relation`
5. `birthday_type`
6. `date_iso`
7. `month`
8. `day`
9. `email`
10. `notes`
11. `created_at`
12. `updated_at`
13. `last_24h_reminder_for`
14. `last_day_reminder_for`
15. `last_custom_reminder`
16. `whatsapp_number` (optional, plain text with leading + and country code)

Keep column P free for the Apps Script upgrade. Blank numbers open the WhatsApp
chat picker. A saved number opens the corresponding chat with an editable draft.

## Reminder settings

The `user_settings` tab uses columns A:H in order:

`user_hash | reminder_enabled | reminder_email | updated_at | welcome_sent_at | preferences_json | last_weekly_digest | last_monthly_digest`

Deploy the updated Apps Script as a new version of the existing web app.
It fills empty headers automatically. Keep birthdays O and user_settings F:H
free for the new fields. Leave the existing reminder history intact.

Blank preferences default to one day before and the day itself. For example,
`{"days":[7,1,0],"weekly":true,"monthly":false}` also enables a seven-day
notice and Monday digest. Allowed offsets are 14, 7, 3, 1 and 0. An empty
array with a digest enabled means digest-only delivery.

The existing daily job uses the India calendar date. Monday covers Monday
through Sunday. The first covers the entire calendar month. Empty digests
are skipped. A manual workflow run also sends real emails due that day.

## Rules

- `user_hash`: SHA-256 hash of `ACCESS_ID_SALT + ':' + accessId`.
- `birthday_type`: `full` or `monthDay`.
- If `birthday_type = full`:
  - `date_iso` must be `YYYY-MM-DD`.
  - `month` and `day` should be empty.
- If `birthday_type = monthDay`:
  - `month` and `day` are required.
  - `date_iso` should be empty.
- `relation` stores a preset or a custom label of up to 40 characters.
- `record_id`: UUID.
- Timestamps are ISO strings in UTC.

## Security Notes

- Do not expose service-account keys or sheet IDs in client JavaScript.
- Keep all Google Sheets calls on the backend (`server/index.mjs`).
- Never store plain access IDs in the sheet; store `user_hash` only.
- Use HTTPS in production and restrict `ALLOWED_ORIGIN`.
- Choose access IDs that are long/unpredictable (passphrase style).

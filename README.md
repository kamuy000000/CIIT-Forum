# CampUs

A multi-university student forum. Plain HTML, CSS and JavaScript; all data lives in this browser's `localStorage` (no backend, no Firebase). Open `index.html` or serve the folder with any static server.

## Test accounts
| Account | Email | Password | Notes |
|---|---|---|---|
| Mochi | demo@ciit.edu.ph | ciit1234 | Regular CIIT (Quezon City) student |
| CIIT Student Affairs | studentaffairs@ciit.edu.ph | Announce2026 | Verified CIIT school representative; the only built-in account that can post Announcements |

Use **Forgot password?** on the login screen to try the recovery flow: any valid email, then any 6 digits (no email is really sent), then a new password. It resets the password for a matching account, including the two test accounts above.

New accounts can be created from the login screen. Passwords for them are salted and hashed in storage. To start fresh, clear this site's storage in the browser.

## Where things live
- `schools.js`: the only place schools, campuses and aliases are defined, plus the autocomplete matcher. Add a university or campus here.
- `script.js`: app logic. Search for `Schools, roles, search and feed ranking` (helpers), `School form` (autocomplete/campus UI), `searchBody`, `schoolBody`.
- Post/user school fields: `schoolId, schoolName, campusId, campusName` on users; `schoolId, campusId` on posts.
- Roles: `role` is `member`, `school_rep` or `admin`; `verified` must be `true` for the last two. Nothing in the UI can grant a role. Announcement posting is checked in `canAnn()`, again inside the `post` action, and on load.

## HCI principles: where each is demonstrated
| Principle | Where |
|---|---|
| User-centered design | Home Feed opens on your own school and campus; the sidebar people list shows only students from your own school (not every account) with a link to People for other schools; existing users without a school get a one-step prompt with "Remind me later"; announcement option appears only for those allowed, with a plain-language reason for everyone else. |
| Consistency and standards | One set of category pills (All, Announcements, Concerns, Org Updates, Discussions) on Home, school pages and search; one post card, one people card, one school-chip style; nav order identical on desktop and mobile. |
| Visibility of system status and feedback | "Your Campus · CIIT · Quezon City" label; "Showing N of M posts for CIIT"; live result counts in search; toasts for post, school update, login; "Signed in as" in the profile menu; confirmed-school chip after choosing. |
| User control and freedom | Cancel and Back everywhere; Escape closes menus (including the post ⋯ menu) and suggestions; Change button on a chosen school; clear-search; confirm before switching schools; unsaved-profile guard; Back from a school page restores your search. |
| Error prevention and recovery | Deleting a post is hidden in a ⋯ menu (not next to Like), only shown on posts you own, asks for confirmation naming the post and its comment count, then offers Undo (button or Ctrl/Cmd+Z) for 8 seconds, and the same Undo covers deleting a conversation or unsending a chat message; One school field: it predicts as you type, a fully typed school name is recognised automatically, and a school that isn't listed is kept as unverified (no separate "Other school" mode); a typed name that looks like a listed school is blocked with guidance; chat attachments are checked for type and size with a plain-language reason, can be removed before sending, and a full storage never loses the message; campus required; duplicate email, short password, invalid email and reserved names are caught inline with `aria-invalid` and focus on the field; announcements re-checked on save. |
| Recognition rather than recall | Autocomplete shows full names, abbreviations and campuses; categories carry icon + name and a description tooltip and in the composer; the school badge appears on cross-school posts; the avatar, name and quote sit together in one profile header card; the sidebar list is labelled "Classmates" with the school it covers. |
| Visual hierarchy and readability | One `h1` per page, `h2` per search section; official announcements get a gold edge, icon and "Official announcement" text (not color alone); verified badge; consistent spacing and contrast-checked badge colors. |
| Accessibility and inclusive design | Combobox/listbox ARIA with `aria-activedescendant`, live-region suggestion counts, menu roles and arrow-key navigation, visible focus rings, 44px touch targets, labels on every field, skip link, reduced-motion respected. |
| Navigation and interaction efficiency | Four predictable destinations; profile dropdown on desktop, bottom bar on mobile; `/` focuses search; Enter submits school fields; search finds schools, people, organizations and posts in one place. |
| Motion and transitions | Short fade on the profile menu, chevron flip and card entrance; all disabled under `prefers-reduced-motion`. |

## Forgot password (simulated)
Three steps with a "Step N of 3" label: email, 6-digit code, new password. The code field only accepts digits, stops at 6 and says how many were entered if it is short. The code itself is never checked (no email service in a localhost build). If no account matches the email, step 3 says so and offers to try another email or create an account. Escape and "Back to log in" leave at any step, and the email you typed carries over so it never has to be retyped. After saving, you return to Log in with the email filled in and a confirmation. Real recovery needs a server that emails a one-time code and checks it.

## Chat: delete, unsend and undo
- **Delete conversation:** the Delete button on the Messages page, and a 🗑 button in the chat popup. It asks first, names the person, and says the other person keeps their copy.
- **Unsend message:** an "Unsend" link under each of your own messages. It removes that message for both of you with no prompt, because Undo is right there.
- **Undo:** after any delete (posts, conversations, messages) a bar appears for 8 seconds with an Undo button. Ctrl/Cmd+Z does the same. Restoring a conversation brings back its messages and re-opens it where it was.

## Chat attachments
Paperclip button (also paste or drag a file into the chat). Up to 4 per message: photos (shrunk automatically to about 300 KB, click to enlarge, Esc closes) and PDF, Word, Excel, PowerPoint, text, CSV or zip files under 500 KB. They are stored with the message in `localStorage`, so a very full browser may refuse a send; the draft and attachments are kept so you can remove one and retry.

## Known limits (localhost build)
- Messages and posts are stored per browser, so they are not delivered between devices.
- There is no password reset (it would need an email service).
- Roles can be edited by anyone with access to the browser's storage; real enforcement needs a server.

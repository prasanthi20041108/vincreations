# VIN Creations — Local Frontend Screen Review Guide

This guide lists routes from the actual React Router configuration in
`frontend/src/App.jsx`. It does not assume backend authentication or
backend/database integration.

## Start locally

```powershell
cd D:\VinCreations\frontend
npm.cmd run dev
```

The active Vite base URL in this workspace is `http://localhost:5173/`.
Vite should normally select 5173 when that port is available.

## Login and credentials

The login page is `http://localhost:5173/login`. It has Artist/Admin role
selection and demo links, but no credentials are implemented or enforced.
Do not enter assumed credentials: no demo username/password is defined in
the frontend. Required email/password fields are client-side HTML validation
only, and submission does not authenticate.

Public pages do not require login. `/admin/*` is currently frontend-accessible
without authentication; `/artist/*` is also frontend-accessible without
authentication. This is a demo frontend, not a secured role boundary.

## Public Website

| Screen/checklist area | Local URL |
|---|---|
| Home | http://localhost:5173/ |
| Celebrities main categories | http://localhost:5173/celebrities |
| Category and subcategory listing (example) | http://localhost:5173/celebrities/actors |
| Individual celebrity profile (example; verify slug) | http://localhost:5173/celebrities/actors/arjun-varma |
| Membership plans | http://localhost:5173/membership |
| Advertisements landing | http://localhost:5173/advertisements |
| Casting directory | http://localhost:5173/casting |
| About us | http://localhost:5173/about |
| Contact us | http://localhost:5173/contact |
| Login | http://localhost:5173/login |
| Artist registration entry | http://localhost:5173/join |
| Privacy policy | http://localhost:5173/privacy |
| Terms and conditions | http://localhost:5173/terms |
| Error/support route (unknown URL) | http://localhost:5173/not-a-real-route |

## Artist Registration

| Screen | Local URL |
|---|---|
| Registration entry | http://localhost:5173/join |
| Basic details | http://localhost:5173/join/basic-details |
| Professional information and skills | http://localhost:5173/join/professional-info |
| Portfolio uploads | http://localhost:5173/join/portfolio |
| Membership plan selection | http://localhost:5173/join/membership |
| Review and submit | http://localhost:5173/join/review |
| Registration success / pending approval | http://localhost:5173/join/success |

## Artist Dashboard

| Screen | Local URL |
|---|---|
| Dashboard overview | http://localhost:5173/artist |
| Dashboard alias | http://localhost:5173/artist/dashboard |
| Artist profile | http://localhost:5173/artist/profile |
| Edit artist profile | http://localhost:5173/artist/edit-profile |
| Profile preview | http://localhost:5173/artist/profile-preview |
| Portfolio management | http://localhost:5173/artist/portfolio |
| Membership management | http://localhost:5173/artist/membership |
| Enquiries | http://localhost:5173/artist/enquiries |
| Casting calls | http://localhost:5173/artist/casting-calls |
| Applications | http://localhost:5173/artist/applications |
| Messages | http://localhost:5173/artist/messages |
| Notifications | http://localhost:5173/artist/notifications |
| Profile analytics | http://localhost:5173/artist/analytics |
| Account settings | http://localhost:5173/artist/settings |

## Membership

| Screen | Local URL |
|---|---|
| Public membership plans | http://localhost:5173/membership |
| Renewal and upgrade | http://localhost:5173/membership/renew |
| Artist membership management | http://localhost:5173/artist/membership |

## Casting Requirement Requests

| Screen | Local URL |
|---|---|
| Public casting request form | http://localhost:5173/casting-request |
| Casting tracking (example reference) | http://localhost:5173/casting-request/tracking/CAST-DEMO |
| Approved casting directory | http://localhost:5173/casting |

After submitting the casting form, copy the generated reference and open
`/casting-request/tracking/<reference>`.

## Casting Directory and Applications

| Screen | Local URL |
|---|---|
| Public casting directory | http://localhost:5173/casting |
| Artist casting calls | http://localhost:5173/artist/casting-calls |
| Artist applications | http://localhost:5173/artist/applications |

## Advertisement Requests

| Screen | Local URL |
|---|---|
| Advertisement landing | http://localhost:5173/advertisements |
| Public request/calculator | http://localhost:5173/advertisement-request |
| Payment demo (replace reference) | http://localhost:5173/advertisement-request/payment/ADV-DEMO |
| Tracking (replace reference) | http://localhost:5173/advertisement-request/tracking/ADV-DEMO |

After submitting, copy the generated reference and use
`/advertisement-request/payment/<reference>` and
`/advertisement-request/tracking/<reference>`.

## Central Admin Dashboard

Admin routes are frontend-accessible and the module is selected by URL.
There is no Admin login gate or credentials.

| Module | Local URL |
|---|---|
| Dashboard Overview | http://localhost:5173/admin |
| Artist Management | http://localhost:5173/admin/artist-management |
| Artist Profile Approvals | http://localhost:5173/admin/artist-profile-approvals |
| Category Management | http://localhost:5173/admin/categories |
| Subcategory Management | http://localhost:5173/admin/subcategories |
| Membership Plans | http://localhost:5173/admin/membership-plans |
| Membership Subscriptions | http://localhost:5173/admin/membership-subscriptions |
| Membership Payments | http://localhost:5173/admin/membership-payments |
| Casting Requirement Requests | http://localhost:5173/admin/casting-requests |
| Casting Directory Management | http://localhost:5173/admin/casting-directory |
| Casting Applications | http://localhost:5173/admin/casting-applications |
| Shortlisted Artists | http://localhost:5173/admin/shortlisted-artists |
| Auditions and Booking Management | http://localhost:5173/admin/auditions-bookings |
| Advertisement Requests | http://localhost:5173/admin/advertisement-requests |
| Advertisement Approvals | http://localhost:5173/admin/advertisement-approvals |
| Daily Advertisement Pricing | http://localhost:5173/admin/advertisement-pricing |
| Advertisement Campaigns | http://localhost:5173/admin/advertisement-campaigns |
| Advertisement Payments | http://localhost:5173/admin/advertisement-payments |
| Homepage Banners | http://localhost:5173/admin/homepage-banners |
| Trending and Popular Artists | http://localhost:5173/admin/trending-popular-artists |
| User Management | http://localhost:5173/admin/users |
| Enquiries and Messages | http://localhost:5173/admin/enquiries-messages |
| Notifications | http://localhost:5173/admin/notifications |
| Reports and Analytics | http://localhost:5173/admin/reports-analytics |
| Website Settings | http://localhost:5173/admin/website-settings |
| Admin Activity Logs | http://localhost:5173/admin/activity-logs |

## Navigation flows

- Public navigation → Celebrities/Casting/Advertisements/Membership/About/Contact.
- Registration: Home or Join Us → `/join` → nested registration pages.
- Artist: Login demo artist link → `/artist`, or open `/artist` directly.
- Admin: Login demo Admin link → `/admin`, or open `/admin` and use sidebar links.
- Casting: Header “Casting Request” → form → submit → tracking.
- Advertisement: Header “Advertisements” or `/advertisements` → request → submit → payment/tracking.

## Manual testing checklist

1. Open each URL from above and confirm the route renders the intended component.
2. Confirm there is no blank page, Not Found page, browser console error, or broken image.
3. Test header, footer, sidebar and browser back/forward navigation.
4. Test responsive layouts at approximately 1440px desktop, 768px tablet and 390px mobile.
5. Test required fields, invalid email/phone values, number minimums and file inputs.
6. Test registration next/back navigation and each nested route.
7. Test artist profile edit/save, portfolio controls, membership and dashboard navigation.
8. Add/remove multiple casting characters and submit; verify a reference is shown and tracking resolves.
9. Change advertisement placement/days and verify total recalculation; submit and test payment/tracking.
10. Open every Admin URL; test sidebar navigation, search, status/action buttons, add/configure controls and responsive menu.
11. Test celebrities search/category filters and pagination/list controls where present.
12. Refresh directly on nested routes and unknown routes to verify Vite fallback behavior.

## Audit status

The checklist currently has 68 entries, but checklist count alone is not proof
of 68 unique screens or completed manual verification. This guide is based on
actual Router routes; dynamic/profile examples and nested workflows must be
reviewed manually. No claim of 100% or 68/68 manual verification should be
made until the checklist is updated after manual testing.

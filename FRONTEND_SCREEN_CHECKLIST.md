# VIN Creations Frontend Screen Checklist

Frontend UI work only. Laravel, MySQL and database work remain out of scope.

## Audit status

The previous 68/68 label was not based on a complete manual or route audit.
Items below remain unchecked until each route/component/workflow is manually
verified. [FRONTEND_LOCAL_TEST_GUIDE.md](FRONTEND_LOCAL_TEST_GUIDE.md) is the
source for local manual review URLs.

## Final architecture

- Two roles only: **Admin** and **Registered User / Artist**.
- Public casting requirement requests and public advertisement requests do not require a login role.
- Director / Production Team, Advertiser and Super Admin roles/dashboards are removed.
- One central Admin Dashboard manages all platform workflows.

## Module 1 — Public Website

- [ ] Home — preserved with cinematic brown-and-gold theme
- [ ] Celebrities main categories
- [ ] Category and subcategory listing
- [ ] Individual celebrity profile
- [ ] Membership plans
- [ ] Advertisements landing page
- [ ] Casting directory
- [ ] About us
- [ ] Contact us
- [ ] Login
- [ ] Join us and artist registration flow
- [ ] Privacy policy
- [ ] Terms and conditions
- [ ] Error and support pages

## Module 2 — Artist

- [ ] Artist registration and basic details
- [ ] Professional information and skills
- [ ] Portfolio uploads
- [ ] Membership plan selection
- [ ] Review and submit
- [ ] Registration success / pending approval
- [ ] Artist dashboard overview
- [ ] Artist profile and edit
- [ ] Portfolio management
- [ ] Membership management
- [ ] Enquiries
- [ ] Casting calls
- [ ] Applications
- [ ] Messages
- [ ] Notifications
- [ ] Profile analytics
- [ ] Account settings
- [ ] Membership renewal and upgrade

## Public Request Workflows

- [ ] Public casting requirement request
- [ ] Multiple character requirement form
- [ ] Casting requirement success
- [ ] Casting requirement tracking
- [ ] Public advertisement request
- [ ] Advertisement daily-pricing calculator
- [ ] Advertisement request preview
- [ ] Advertisement payment
- [ ] Advertisement request success
- [ ] Advertisement tracking

The casting and advertisement request components share success, payment and tracking states; checklist items above should be integrated into final route-specific confirmation and preview designs during final QA.

## Central Admin Dashboard

- [ ] Dashboard overview
- [ ] Artist management
- [ ] Artist profile approvals
- [ ] Category management
- [ ] Subcategory management
- [ ] Membership plans
- [ ] Membership subscriptions
- [ ] Membership payments
- [ ] Casting requirement requests
- [ ] Casting directory management
- [ ] Casting applications
- [ ] Shortlisted artists
- [ ] Auditions and booking management
- [ ] Advertisement requests
- [ ] Advertisement approvals
- [ ] Daily advertisement pricing
- [ ] Advertisement campaigns
- [ ] Advertisement payments
- [ ] Homepage banners
- [ ] Trending and popular artists
- [ ] User management
- [ ] Enquiries and messages
- [ ] Notifications
- [ ] Reports and analytics
- [ ] Website settings
- [ ] Admin activity logs

## Removed architecture

- Director / Production Team registration and dashboards — removed.
- Advertiser registration and dashboards — removed.
- Super Admin and additional roles — removed.

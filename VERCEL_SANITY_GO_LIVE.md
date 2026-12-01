# Sanity CMS Production Configuration

## Christ’s Hands Centre Website

This document outlines the production configuration required to activate the Sanity CMS on the Christ’s Hands Centre website hosted on Vercel.

**Production website:** `https://www.christshandscentre.org`

**Sanity project ID:** `wtvhoiox`

**Sanity dataset:** `production`

---

## 1. Required access

The person completing this configuration must have:

- Administrator access to the Vercel project hosting the website.
- Administrator access to Sanity project `wtvhoiox`.
- Access to deploy the latest website source code to Vercel.

The latest website code must be deployed before the CMS can be activated. Adding environment variables to an older deployment will not install the new CMS functionality.

---

## 2. Create the production Sanity token

The website requires a read-only token to display draft content securely inside Sanity Presentation.

1. Sign in at [sanity.io/manage](https://www.sanity.io/manage).
2. Open project `wtvhoiox`.
3. Select **API**.
4. Open **Tokens**.
5. Select **Add API token**.
6. Enter `Vercel Website Preview` as the token name.
7. Select the **Viewer** role.
8. Create the token and copy it immediately.

The production website must use a Viewer token. Do not use an Editor or Administrator token.

---

## 3. Configure the Vercel environment variables

1. Sign in at [vercel.com](https://vercel.com).
2. Select the team that owns the Christ’s Hands Centre project.
3. Open the website project.
4. Go to **Settings → Environment Variables**.
5. Add the variables below.
6. Apply every variable to the **Production** environment.

| Environment variable | Production value |
|---|---|
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | `wtvhoiox` |
| `NEXT_PUBLIC_SANITY_DATASET` | `production` |
| `NEXT_PUBLIC_SANITY_API_VERSION` | `2026-10-10` |
| `NEXT_PUBLIC_SITE_URL` | `https://www.christshandscentre.org` |
| `SANITY_STUDIO_PREVIEW_URL` | `https://www.christshandscentre.org` |
| `SANITY_API_READ_TOKEN` | The Viewer token created in Section 2 |
| `SANITY_REVALIDATE_SECRET` | A newly generated random secret of at least 32 characters |

Mark `SANITY_API_READ_TOKEN` and `SANITY_REVALIDATE_SECRET` as sensitive.

Retain the `SANITY_REVALIDATE_SECRET` temporarily. The same value is required when configuring the Sanity webhook.

Do not delete or replace unrelated environment variables already used by the website for email, contact forms, report downloads, or file storage.

---

## 4. Configure content revalidation

The revalidation webhook ensures that published content changes appear on the website without requiring a new Vercel deployment.

1. In Sanity Manage, open project `wtvhoiox`.
2. Go to **API → Webhooks**.
3. Select **Create webhook**.
4. Apply the following configuration:

| Webhook setting | Value |
|---|---|
| Name | `Vercel Website Revalidation` |
| URL | `https://www.christshandscentre.org/api/revalidate` |
| Dataset | `production` |
| HTTP method | `POST` |
| Trigger on | Create, Update and Delete |
| Filter | `_type in ["post", "homePage", "standardPage", "program", "givingPage", "siteSettings"]` |
| Projection | `{ "_type": _type, "slug": slug.current }` |
| Secret | The `SANITY_REVALIDATE_SECRET` configured in Vercel |

Enable and save the webhook. The webhook secret must match the Vercel value exactly.

---

## 5. Deploy the CMS-enabled website

### Git-connected deployment

If Vercel is connected to the website’s Git repository:

1. Merge the completed CMS changes into the production branch, normally `main`.
2. Push the production branch to the remote repository.
3. Confirm that Vercel starts a Production deployment.
4. Wait until the deployment status changes to **Ready**.

### Manual redeployment

If the CMS code has already been deployed but the environment variables were added afterward:

1. Open the Vercel project.
2. Select **Deployments**.
3. Locate the latest Production deployment.
4. Open the three-dot menu.
5. Select **Redeploy**.
6. Confirm **Redeploy to Production**.

Environment-variable changes apply only to new deployments. A redeployment is mandatory after adding or changing the variables.

---

## 6. Production verification

Complete these checks after the Vercel deployment is ready.

### Studio access

1. Open `https://www.christshandscentre.org/studio`.
2. Sign in with a Sanity account that has access to project `wtvhoiox`.
3. Confirm that Sanity Studio loads successfully.

The page must not display the “Connect Sanity Studio” configuration message.

### Visual Editing

1. Open **Presentation** in Sanity Studio.
2. Confirm that the production website loads inside the preview canvas.
3. Navigate to a website page.
4. Select editable text on the page.
5. Confirm that Sanity opens the corresponding content field.

### Draft and publishing workflow

1. Make a small text change without publishing it.
2. Confirm that the change appears in Presentation.
3. Open the public website in a private browser window.
4. Confirm that the unpublished change is not visible publicly.
5. Publish the change in Sanity.
6. Refresh the public page and confirm that the published change appears.
7. Restore the original text and publish it again if the change was only a test.

### Webhook delivery

1. Open **API → Webhooks** in Sanity Manage.
2. Open `Vercel Website Revalidation`.
3. Review the delivery history.
4. Confirm that the latest request received a successful `2xx` response.

---

## 7. Troubleshooting

### `/studio` displays “Connect Sanity Studio”

Confirm that:

- `NEXT_PUBLIC_SANITY_PROJECT_ID` is set to `wtvhoiox` in the Vercel Production environment.
- `NEXT_PUBLIC_SANITY_DATASET` is set to `production`.
- The latest CMS-enabled source code has been deployed.
- The project was redeployed after the environment variables were added.

### Sanity Studio loads, but draft preview is unavailable

Confirm that:

- `SANITY_API_READ_TOKEN` exists in the Vercel Production environment.
- The token belongs to project `wtvhoiox`.
- The token uses the Viewer role.
- `SANITY_STUDIO_PREVIEW_URL` is exactly `https://www.christshandscentre.org`.
- A new Production deployment was created after correcting the variable.

### Published changes do not appear on the website

Confirm that:

- The content was published and is not still a draft.
- The webhook URL is `https://www.christshandscentre.org/api/revalidate`.
- The webhook is enabled for the `production` dataset.
- The webhook and Vercel use the same `SANITY_REVALIDATE_SECRET`.
- The latest webhook delivery received a successful response.

### Webhook returns `401 Unauthorized`

The webhook secret does not match the value configured in Vercel. Update the incorrect value and redeploy the Vercel project.

### Webhook returns `500 Internal Server Error`

Confirm that `SANITY_REVALIDATE_SECRET` exists in the Vercel Production environment, then redeploy the project.

---

## 8. Post-launch security

After successful production verification:

1. Revoke any temporary Editor token used during content migration.
2. Retain only the Viewer token in Vercel.
3. Confirm that neither secret uses the `NEXT_PUBLIC_` prefix.
4. Restrict Vercel and Sanity administration access to authorised maintainers.
5. Schedule the outstanding Next.js security upgrade as a separate maintenance task.

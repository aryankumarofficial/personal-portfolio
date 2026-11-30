# Verify a portfolio release

Use the public site and admin builds that point to the same staging API and database. Record the public, admin and API commit SHAs alongside the results. Use a unique synthetic enquiry for each submission so you can identify duplicates.

| Check | Expected result |
| --- | --- |
| Open the homepage on a phone and a desktop. On the phone, open the navigation menu. | One main landmark, a named menu button, and working links to selected work, the résumé and Website packages. |
| Tab to a project title and press Enter. Switch between light and dark themes. Open a source or demo link from the grid. | The title opens the matching case study. Each external link opens its own destination. Text is readable in both themes. |
| Enable reduced motion and visit the Experience and Contact anchors. | Content is visible immediately, with a stationary portrait and contact background. |
| Follow each of the four package buttons. Also open Contact directly from the homepage. | The enquiry contains the selected package in editable text. A general enquiry starts blank. |
| Submit a spaces-only name and message with an invalid email. | Each field identifies the correction and points to its own error text. |
| Add a unique reference to a valid package enquiry. Take the browser offline, send, restore connectivity and retry. | The failed attempt retains the draft and offers an email fallback. The successful attempt clears it. The signed-in inbox contains one matching message with the package and reference. |
| Click the message text. Then take the browser offline and activate Mark as read with the keyboard. Restore connectivity and retry. | Clicking text leaves the message unread. A failed update keeps the New badge. A successful retry removes it, including after a refresh. |
| Inspect the admin browser console while opening and updating the enquiry. | The app does not log the sender, email address or brief. |
| Inspect the returned HTML for two project URLs and the pricing page. | Each has its own title, description, canonical URL and sharing metadata. |
| Build the public site without `NEXT_PUBLIC_BACKEND_URL`. | The homepage renders and Contact offers a working email link. |

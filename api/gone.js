/**
 * 410 Gone for old Wix pages that should leave Google for good: the forum
 * (/forum/*, a spam page is indexed) and Wix member pages (/profile/*, /account/*,
 * spam profiles that show up in GA4). 410 tells search engines the page was
 * removed on purpose, so it drops out faster than a 404. vercel.json rewrites
 * these paths here.
 */
const page = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="robots" content="noindex" />
    <title>This page has been removed | Meraki Spa</title>
    <style>
      body { margin: 0; font: 17px/1.6 system-ui, sans-serif; color: #12343b; background: #f4fbfa; }
      main { max-width: 34rem; margin: 12vh auto; padding: 0 1.5rem; }
      h1 { font-weight: 600; font-size: 1.75rem; line-height: 1.2; }
      a { color: #12343b; }
    </style>
  </head>
  <body>
    <main>
      <h1>This page has been removed</h1>
      <p>This part of the old Meraki Spa website is closed. Here is where to go instead:</p>
      <ul>
        <li><a href="/services/">Services and prices</a></li>
        <li><a href="/locations/">Our salons in Lynnfield and Newburyport</a></li>
        <li><a href="/book/">Book an appointment</a></li>
      </ul>
    </main>
  </body>
</html>`;

export default {
  fetch() {
    return new Response(page, {
      status: 410,
      headers: { 'Content-Type': 'text/html; charset=utf-8', 'X-Robots-Tag': 'noindex', 'Cache-Control': 'public, max-age=3600' },
    });
  },
};

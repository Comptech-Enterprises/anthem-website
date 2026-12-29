import Script from "next/script";

const GA_ID = "G-SF309M7PPP";

/**
 * Google Analytics, on the live domain only (not localhost or preview links), and
 * not inside a frame: the enquiry forms load /thank-you in a hidden one, which
 * would otherwise count as an extra page view.
 *
 * gtag() must push the `arguments` object. gtag.js silently ignores plain
 * arrays, so a `(...args) => dataLayer.push(args)` version records nothing.
 */
export default function Analytics() {
  return (
    <Script id="google-analytics" strategy="afterInteractive">
      {`
        if (window.top === window.self && /^(www\\.)?theanthem\\.in$/.test(location.hostname)) {
          window.dataLayer = window.dataLayer || [];
          window.gtag = function () { window.dataLayer.push(arguments); };
          window.gtag('js', new Date());
          window.gtag('config', '${GA_ID}');
          var s = document.createElement('script');
          s.async = true;
          s.src = 'https://www.googletagmanager.com/gtag/js?id=${GA_ID}';
          document.head.appendChild(s);
        }
      `}
    </Script>
  );
}

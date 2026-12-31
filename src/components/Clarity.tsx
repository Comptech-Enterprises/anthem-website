import Script from "next/script";

const CLARITY_ID = "101n9xim853";

export default function Clarity() {
  return (
    <Script id="microsoft-clarity" strategy="afterInteractive">
      {`
        if (window.top === window.self && /^(www\\.)?theanthem\\.in$/.test(location.hostname)) {
          (function(c,l,a,r,i,t,y){
            c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
            t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
            y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
          })(window, document, "clarity", "script", "${CLARITY_ID}");
        }
      `}
    </Script>
  );
}

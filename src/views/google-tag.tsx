const ID = "GTM-PR2FZSPS";
/** Google's tag, as Google gave it. React puts the first script in the page's head. Only on the live site, so our own tests are never counted. */
export const GoogleTag = () => process.env.VERCEL_ENV === "production" && (
  <>
    <script async src={`https://www.googletagmanager.com/gtm.js?id=${ID}`} />
    <script dangerouslySetInnerHTML={{ __html: "window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date());" }} />
  </>
);

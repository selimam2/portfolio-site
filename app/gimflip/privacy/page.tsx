const title = "Gimflip Privacy Policy";
const description = "How Gimflip handles game progress, ads, purchases and support requests.";
const url = "/gimflip/privacy";
export const metadata = { title, description, alternates: { canonical: url }, openGraph: { title, description, url } };

export default function Privacy() {
  return <>
    <h1>Privacy policy</h1>
    <p>Effective December 13, 2026</p>
    <p>This policy covers Gimflip for iPhone, also called Glimflip in the game. I’m Sami El-Imam, the developer. You can play without creating an account.</p>
    <h2>What stays on your phone</h2>
    <p>The game saves progress, scores, daily challenge history, settings and ad removal status locally. This version has no online player account or cloud save service. Deleting the app and its data removes local progress. Offloading the app can keep that data.</p>
    <h2>Advertising and choices</h2>
    <p>Gimflip uses Google AdMob and Google’s consent tools. Depending on your settings, region and permissions, Google and its advertising partners may process your IP address, approximate location, device identifiers, ad impressions, interactions, consent choices, crash reports and performance data. They use this information to deliver and measure ads, personalize them where allowed, prevent fraud and diagnose problems.</p>
    <p>Where available, open <strong>Ad privacy</strong> in the game to change or withdraw consent. You can also review tracking permissions in iPhone Settings under Privacy &amp; Security. Restricting personalization may still allow contextual ads.</p>
    <p>See <a href="https://policies.google.com/technologies/partner-sites">how Google uses information from apps</a> and <a href="https://policies.google.com/technologies/retention">how Google retains data</a>.</p>
    <h2>Purchases</h2>
    <p>Apple handles App Store payments. The game uses transaction and receipt information to unlock or restore Remove Ads. I do not receive your payment card details. Apple maintains purchase records under its <a href="https://www.apple.com/legal/privacy/">privacy policy</a>.</p>
    <h2>Support and deletion requests</h2>
    <p>If you email me, I use your email address, message and any files you send to respond and troubleshoot. I keep that correspondence only as long as needed to resolve the issue or meet legal obligations. Email <a href="mailto:hello@debutpage.com">hello@debutpage.com</a> to ask about, access, correct or delete information I hold. Include the name Gimflip so I can identify the game.</p>
    <p>Apple and Google operate their own services and manage their records under their own policies. Contact them directly for requests about those records. If this policy changes, I’ll update this page and its effective date.</p>
  </>;
}

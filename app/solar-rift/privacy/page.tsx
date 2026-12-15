const title = "Solar Rift Privacy Policy";
const description = "How Solar Rift handles game progress, leaderboards, ads, purchases and support requests.";
const url = "/solar-rift/privacy";
export const metadata = { title, description, alternates: { canonical: url }, openGraph: { title, description, url } };

export default function Privacy() {
  return <>
    <h1>Privacy policy</h1>
    <p>Effective December 15, 2026</p>
    <p>This policy covers Solar Rift for iPhone. I’m Sami El-Imam, the developer. You can play without signing up.</p>
    <h2>What stays on your phone</h2>
    <p>The game saves your progress, best scores, settings and whether you removed ads on your phone. Deleting the app and its data removes them. Offloading the app can keep that data.</p>
    <h2>Leaderboards and accounts</h2>
    <p>To run the leaderboards, the game creates a guest account the first time it goes online. A guest shows on leaderboards under a random name such as guest_1a2b3c4d. For this, my server stores a secret device token, your phone’s platform and model description, when it was last seen, and the scores you post with the time each was set.</p>
    <p>Signing up is optional. It adds a username, which is shown publicly on leaderboards, an email address and a password, which is stored only as a secure hash. Your email is used to sign in and to answer requests about your account; it is never shown to other players or shared with advertisers.</p>
    <p>Accounts and leaderboards are hosted by Amazon Web Services in Canada.</p>
    <h2>Advertising</h2>
    <p>Solar Rift shows ads from Google AdMob and uses Google’s consent tools. Depending on your settings, region and permissions, Google and its advertising partners may process your IP address, approximate location, device identifiers, ad impressions and interactions, consent choices, crash reports and performance data. They use this information to deliver and measure ads, prevent fraud and diagnose problems.</p>
    <p>Solar Rift does not track you across other companies’ apps and websites and does not request personalized ads. In the European Economic Area, the UK and Switzerland, and in US states with privacy laws, Google’s consent form lets you choose how your data is used for ads; open <strong>Ad privacy</strong> in the game’s info card to change or withdraw that choice.</p>
    <p>See <a href="https://policies.google.com/technologies/partner-sites">how Google uses information from apps</a> and <a href="https://policies.google.com/technologies/retention">how Google retains data</a>.</p>
    <h2>Purchases</h2>
    <p>Apple handles App Store payments. Remove Ads is checked with the App Store on your phone, and Restore Purchases asks the App Store again; my server does not store your purchases. I do not receive your payment card details. Apple maintains purchase records under its <a href="https://www.apple.com/legal/privacy/">privacy policy</a>.</p>
    <h2>Deleting your data</h2>
    <p>In the game, open the account sheet and choose <strong>Delete account</strong> (or <strong>Delete guest account</strong>). This deletes your account, its phones and your scores from live leaderboards, and frees your username and email. Deleting the app removes what is stored on your phone.</p>
    <h2>Support and requests</h2>
    <p>If you email me, I use your email address, message and any files you send to respond and troubleshoot. Progress remains on the device until app data is deleted. Support messages are retained only as needed to resolve requests or meet legal obligations. Email <a href="mailto:hello@debutpage.com">hello@debutpage.com</a> to ask about, access, correct or delete information I hold. Include the name Solar Rift so I can identify the game.</p>
    <p>Apple, Google and Amazon Web Services operate their own services and manage their records under their own policies. Contact Apple or Google directly for requests about their records. If this policy changes, I’ll update this page and its effective date.</p>
  </>;
}

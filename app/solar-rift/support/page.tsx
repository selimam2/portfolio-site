const title = "Solar Rift Support";
const description = "Get help with Solar Rift controls, game launches and purchase restoration.";
const url = "/solar-rift/support";
export const metadata = { title, description, alternates: { canonical: url }, openGraph: { title, description, url } };

export default function Support() {
  return <>
    <h1>Game support</h1>
    <p>Need help with Solar Rift? Email <a href="mailto:hello@debutpage.com?subject=Solar%20Rift%20support">hello@debutpage.com</a>. Include your iPhone model, iOS version, game version and what happened. Please leave out passwords and payment details.</p>
    <h2>How do I play?</h2>
    <p>Drag anywhere to steer while your ship fires automatically. Lure enemies through your flares, pick a module at each new wave and survive as long as you can.</p>
    <h2>How do I restore Remove Ads?</h2>
    <p>Sign in with the Apple Account used for the purchase. Connect to the internet and tap Restore Purchases in the game. If the purchase is missing, contact support before buying again.</p>
    <h2>What if the game closes on launch?</h2>
    <p>Check for an update, restart your phone and try again. Contact support if it still closes. Deleting the game can erase your local scores and progress.</p>
  </>;
}

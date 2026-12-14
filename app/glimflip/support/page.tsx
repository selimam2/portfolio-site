const title = "Glimflip Support";
const description = "Get help with Glimflip controls, game launches and purchase restoration.";
const url = "/glimflip/support";
export const metadata = { title, description, alternates: { canonical: url }, openGraph: { title, description, url } };

export default function Support() {
  return <>
    <h1>Game support</h1>
    <p>Need help with Glimflip? Email <a href="mailto:hello@debutpage.com?subject=Glimflip%20support">hello@debutpage.com</a>. Include your iPhone model, iOS version, game version and what happened. Please leave out passwords and payment details.</p>
    <h2>How do I play?</h2>
    <p>Tap to switch walls. Tap again in midair to change direction. Collect 12 sparks to trigger Surge. Open How to Play from the menu for a guide to power-ups and scoring.</p>
    <h2>Why can’t I retry today’s challenge?</h2>
    <p>The Daily Challenge gives you one attempt per day. You can keep playing endless mode between challenges.</p>
    <h2>How do I restore Remove Ads?</h2>
    <p>Sign in with the Apple Account used for the purchase. Connect to the internet and tap Restore Purchases in the game. If the purchase is missing, contact support before buying again.</p>
    <h2>What if the game closes on launch?</h2>
    <p>Check for an update, restart your phone and try again. Contact support if it still closes. Deleting the game can erase your local scores and progress.</p>
  </>;
}

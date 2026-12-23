import Link from "@/components/link";
import { TrustView } from "@/components/layout/trust-view";
import { pageMetadata } from "@/lib/seo";
import { getPage } from "@/lib/site";

const page = getPage("/contact");

export const metadata = pageMetadata(page);

const emailLink =
  "font-medium text-link underline-offset-2 hover:text-link-hover hover:underline";

export default function ContactPage() {
  return (
    <TrustView page={page}>
      <p>
        Email{" "}
        <a
          href="mailto:hello@pastekaomoji.com"
          className={emailLink}
        >
          hello@pastekaomoji.com
        </a>
        {" "}
        or call{" "}
        <a href="tel:+923485903367" className={emailLink}>
          +92 348 5903367
        </a>
        . There is no contact form, account system, or chat on
        pastekaomoji.com.
      </p>

      <h2 className="type-h2 text-foreground">What you can send</h2>
      <ul className="list-disc space-y-2 pl-5">
        <li>
          <strong className="text-foreground">Face suggestions</strong>: a
          kaomoji, text face, or symbol you would like added. Paste the face
          and say which page it belongs on, for example{" "}
          <Link href="/happy-kaomoji/" className={emailLink}>
            happy kaomoji
          </Link>{" "}
          or{" "}
          <Link href="/cute-symbols/" className={emailLink}>
            cute symbols
          </Link>
          .
        </li>
        <li>
          <strong className="text-foreground">Corrections</strong>: a face in
          the wrong mood, a wrong meaning, or a typo in an explanation.
        </li>
        <li>
          <strong className="text-foreground">Display problems</strong>: a
          face that shows as boxes, breaks across lines, or copies incorrectly.
        </li>
        <li>
          <strong className="text-foreground">Rights or removal requests</strong>{": "}
          if you believe content on the site should not be here.
        </li>
      </ul>

      <h2 className="type-h2 text-foreground">Help us fix things faster</h2>
      <p>
        Include the page link, the face itself (copy and paste it into the
        email), and for display problems your device, browser, and the app you
        pasted into. Screenshots help when a face looks wrong. For questions
        about typing faces on your own device, the{" "}
        <Link href="/guides/how-to-type-kaomoji/" className={emailLink}>
          guide to typing kaomoji
        </Link>{" "}
        may already have the answer.
      </p>

      <h2 className="type-h2 text-foreground">Response time</h2>
      <p>
        This is a small editorial site, not a support desk with guaranteed SLAs.
        Most messages get a reply within a few business days. Urgent security or
        rights issues should say so in the subject line.
      </p>

      <h2 className="type-h2 text-foreground">What we cannot do by email</h2>
      <p>
        We cannot recover faces you copied hours ago from clipboard history, fix
        how a third-party app renders Unicode, or add account features, because there are
        no logins on pastekaomoji.com. For browsing tips, start with the{" "}
        <Link href="/guides/" className={emailLink}>
          guides page
        </Link>{" "}
        or the{" "}
        <Link href="/blog/" className={emailLink}>
          blog
        </Link>
        .
      </p>

      <p>
        How the site handles data is described in the{" "}
        <Link href="/privacy/" className={emailLink}>
          privacy policy
        </Link>
        , and the rules for using the site are in the{" "}
        <Link href="/terms/" className={emailLink}>
          terms of use
        </Link>
        . Advertising and disclaimer notes live on the{" "}
        <Link href="/disclaimer/" className={emailLink}>
          disclaimer page
        </Link>
        .
      </p>
    </TrustView>
  );
}

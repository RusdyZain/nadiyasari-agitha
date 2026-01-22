import { Html, Head, Main, NextScript } from "next/document";

const METAMASK_SUPPRESS_SCRIPT = `
(function () {
  const METAMASK_EXTENSION_ID = "nkbihfbeogaeaoehlefnkodbefgpgknn";
  const ERROR_SNIPPETS = [
    "failed to connect to metamask",
    "metamask extension not found",
  ];

  function normalize(value) {
    return typeof value === "string" ? value.toLowerCase() : "";
  }

  function isMetaMaskError(details) {
    const combined = [details.message, details.stack, details.filename]
      .map(normalize)
      .join(" ");

    if (!combined) {
      return false;
    }

    if (ERROR_SNIPPETS.some((snippet) => combined.includes(snippet))) {
      return true;
    }

    if (combined.includes("chrome-extension://")) {
      return (
        combined.includes("inpage.js") ||
        combined.includes(METAMASK_EXTENSION_ID)
      );
    }

    return false;
  }

  function suppress(event) {
    event.preventDefault();
    if (typeof event.stopImmediatePropagation === "function") {
      event.stopImmediatePropagation();
    }
  }

  window.addEventListener(
    "error",
    function (event) {
      const message = event.message || (event.error && event.error.message) || "";
      const stack = event.error && event.error.stack || "";
      const filename = event.filename || "";

      if (isMetaMaskError({ message: message, stack: stack, filename: filename })) {
        suppress(event);
      }
    },
    true
  );

  window.addEventListener(
    "unhandledrejection",
    function (event) {
      const reason = event.reason;
      const message =
        typeof reason === "string"
          ? reason
          : (reason && reason.message) || "";
      const stack = reason && reason.stack || "";

      if (isMetaMaskError({ message: message, stack: stack, filename: "" })) {
        suppress(event);
      }
    },
    true
  );
})();
`;

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#000000" />
        <meta name="description" content="Porto Nadya portfolio" />
        {process.env.NODE_ENV === "development" ? (
          <script
            dangerouslySetInnerHTML={{ __html: METAMASK_SUPPRESS_SCRIPT }}
          />
        ) : null}
      </Head>
      <body>
        <noscript>You need to enable JavaScript to run this app.</noscript>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}

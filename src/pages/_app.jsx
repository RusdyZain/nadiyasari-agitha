import "../index.css";
import "../App.css";
import { useEffect } from "react";
import Head from "next/head";
import { Toaster } from "@/components/ui/toaster";

function MyApp({ Component, pageProps }) {
  useEffect(() => {
    if (process.env.NODE_ENV !== "development") {
      return;
    }

    const METAMASK_EXTENSION_ID = "nkbihfbeogaeaoehlefnkodbefgpgknn";
    const META_MASK_ERROR_SNIPPETS = [
      "failed to connect to metamask",
      "metamask extension not found",
    ];

    const normalize = (value) =>
      typeof value === "string" ? value.toLowerCase() : "";

    const isMetaMaskError = ({ message, stack, filename }) => {
      const combined = [message, stack, filename].map(normalize).join(" ");
      const hasMessageMatch = META_MASK_ERROR_SNIPPETS.some((snippet) =>
        combined.includes(snippet)
      );
      const hasExtensionMatch =
        combined.includes(`chrome-extension://${METAMASK_EXTENSION_ID}`) ||
        (combined.includes("chrome-extension://") &&
          combined.includes("inpage.js"));

      return hasMessageMatch || hasExtensionMatch;
    };

    const handleUnhandledRejection = (event) => {
      const reason = event?.reason;
      const message =
        typeof reason === "string"
          ? reason
          : reason?.message || String(reason || "");
      const stack = reason?.stack || "";

      if (isMetaMaskError({ message, stack })) {
        event.preventDefault();
        event.stopImmediatePropagation?.();
      }
    };

    const handleError = (event) => {
      const message = event?.message || event?.error?.message || "";
      const stack = event?.error?.stack || "";
      const filename = event?.filename || "";

      if (isMetaMaskError({ message, stack, filename })) {
        event.preventDefault();
        event.stopImmediatePropagation?.();
      }
    };

    window.addEventListener("unhandledrejection", handleUnhandledRejection);
    window.addEventListener("error", handleError);
    return () => {
      window.removeEventListener("unhandledrejection", handleUnhandledRejection);
      window.removeEventListener("error", handleError);
    };
  }, []);

  return (
    <>
      <Head>
        <title>Porto Nadya</title>
      </Head>
      <div className="App">
        <Component {...pageProps} />
        <Toaster />
      </div>
    </>
  );
}

export default MyApp;

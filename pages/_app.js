import InPagePushAd from "@/component/InPagePushAd";
import AdsterraNativeBanner from "@/component/AdsterraNativeBanner";
import "@/styles/globals.css";
import { SessionProvider } from "next-auth/react";
import Script from "next/script";
import { createContext, useState } from "react";

export const MyContext = createContext();

export default function App({
  Component,
  pageProps: { session, ...pageProps },
}) {
  const [blogcurrent, setBlogCurrent] = useState(1);
  const [catKey, setCatKey] = useState("");

  return (
    <SessionProvider session={session}>
      <MyContext.Provider
        value={{ blogcurrent, setBlogCurrent, catKey, setCatKey }}
      >
        <Component {...pageProps} />
        <AdsterraNativeBanner />
        <Script
          src='https://versatilesentiment.com/e5/22/84/e5228402e8c688e0a248da2c98e701f7.js'
          strategy='afterInteractive'
        />
        <Script
          src='https://versatilesentiment.com/20/b3/a5/20b3a594ea23c17735c1dff0541960eb.js'
          strategy='afterInteractive'
        />
        {/* <InPagePushAd /> */}
      </MyContext.Provider>
    </SessionProvider>
  );
}

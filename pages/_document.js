import Document, { Html, Head, Main, NextScript } from "next/document";
import Script from "next/script";
class WebDocument extends Document {
  render() {
    return (
      <Html lang='en-US'>
        <Head>
          <meta name='viewport' content='width=device-width, initial-scale=1' />
          <link rel='icon' href='/favicon.ico' />
          <meta
            name='google-site-verification'
            content='D7slGrtJVKsoc3oIfFCGxccxBASnA2lrXsDYh0DH9dM'
          />
          <Script
            async
            src='https://www.googletagmanager.com/gtag/js?id=G-BYSYXY7YD1'
            strategy='afterInteractive'
          />
          <Script id='google-analytics' strategy='afterInteractive'>
            {`
           window.dataLayer = window.dataLayer || [];
           function gtag(){dataLayer.push(arguments);}
           gtag('js', new Date());
        
           gtag('config', 'G-BYSYXY7YD1');
        `}
          </Script>
        </Head>
        <body>
          <Main />
          <NextScript />
          {/* Adsterra: popunder + social bar */}
          <Script
            src='https://versatilesentiment.com/e5/22/84/e5228402e8c688e0a248da2c98e701f7.js'
            strategy='afterInteractive'
          />
          <Script
            src='https://versatilesentiment.com/20/b3/a5/20b3a594ea23c17735c1dff0541960eb.js'
            strategy='afterInteractive'
          />
        </body>
      </Html>
    );
  }
}
export default WebDocument;

import Document, { Html, Head, Main, NextScript } from "next/document";
import Script from "next/script";
class WebDocument extends Document {
  render() {
    return (
      <Html lang='en-US'>
        <Head>
          <meta
            name='google-site-verification'
            content='dSze8Rpk6QEUmJt5C5_jCIvX0YE_Il4Zy06PPAyW85c'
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
        </body>
      </Html>
    );
  }
}
export default WebDocument;

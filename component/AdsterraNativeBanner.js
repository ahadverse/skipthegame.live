import Script from "next/script";

// Adsterra native banner: the container id must match `container-<key>`
// and invoke.js must load after that container is in the DOM.
const BANNER_KEY = "536328e68b46852f40debc55aa9a73cd";
const BANNER_SRC = `https://versatilesentiment.com/${BANNER_KEY}/invoke.js`;

const AdsterraNativeBanner = () => {
  return (
    <div className='flex justify-center my-4'>
      <div id={`container-${BANNER_KEY}`}></div>
      <Script
        id={`adsterra-native-${BANNER_KEY}`}
        src={BANNER_SRC}
        strategy='afterInteractive'
        data-cfasync='false'
      />
    </div>
  );
};

export default AdsterraNativeBanner;

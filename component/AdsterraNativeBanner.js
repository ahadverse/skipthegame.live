import { useEffect, useRef } from "react";

const BANNER_KEY = "536328e68b46852f40debc55aa9a73cd";

const AdsterraNativeBanner = () => {
  const loaded = useRef(false);

  useEffect(() => {
    if (loaded.current) return;
    loaded.current = true;

    const script = document.createElement("script");
    script.async = true;
    script.setAttribute("data-cfasync", "false");
    script.src = `https://versatilesentiment.com/${BANNER_KEY}/invoke.js`;
    document.body.appendChild(script);
  }, []);

  return (
    <div className='flex justify-center my-4'>
      <div id={`container-${BANNER_KEY}`}></div>
    </div>
  );
};

export default AdsterraNativeBanner;

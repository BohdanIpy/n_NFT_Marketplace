import React from 'react';

const Banner = ({
  parentStyle,
  childStyle,
  banner,
}: {
  parentStyle: string;
  childStyle: string;
  banner: string;
}) => {
  return (
    <div
      className={`relative w-full flex items-center z-0 overflow-hidden nft-gradient ${parentStyle}`}
    >
      <p
        className={`font-poppins font-bold leading-tight max-w-full md:leading-17.5 text-white ${childStyle}`}
      >
        {banner}
      </p>
      <div className='absolute w-48 h-48 sm:w-32 sm:h-32 rounded-full bg-white/20 -top-9 -left-16 -z-10 blur-sm' />
      <div className='absolute w-72 h-72 sm:w-56 sm:h-56 rounded-full bg-white/20 -bottom-24 -right-14 -z-10 blur-sm' />
    </div>
  );
};

export default Banner;

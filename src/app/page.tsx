'use client';

import { Banner } from '@/components';
import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';

import { CreatorCard, NFTCard } from '@/components';
import images from '@/assets';
import { makeId } from '@/utils/MakeId';
import { useTheme } from 'next-themes';

const Home = () => {
  const parentRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const [hideButtons, setHideButtons] = useState<boolean>(false);
  const { theme } = useTheme();
  const [formattedName, setFormattedName] = useState('0x000...0000');

  const handleScroll = (direction: 'left' | 'right') => {
    const { current } = scrollRef;
    if (!current) return;

    const scrollAmount = window.innerWidth > 1800 ? 270 : 100;

    if (direction === 'left') {
      current.scrollLeft -= scrollAmount;
    } else {
      current.scrollLeft += scrollAmount;
    }
  };

  const checkIsScrollable = () => {
    const currentScroll = scrollRef.current;
    const currentParent = parentRef.current;

    if (currentScroll && currentParent) {
      if (currentScroll.scrollWidth > currentParent.offsetWidth) {
        setHideButtons(false);
      } else {
        setHideButtons(true);
      }
    }
  };

  useEffect(() => {
    const randomAddress = `0x${makeId(3)}...${makeId(4)}`;
    setFormattedName(randomAddress);
    const timer = setTimeout(() => {
      checkIsScrollable();
    }, 100);
    window.addEventListener('resize', checkIsScrollable);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', checkIsScrollable);
    };
  }, []);

  return (
    <div className='flex justify-center sm:px-4 p-12 flex-col'>
      <div className='w-full minmd:w-4/5'>
        <Banner
          banner='Discover, collect, and sell extraordinary NFTs'
          childStyle='text-xl xs:text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-left'
          parentStyle='justify-start mb-6 h-auto min-h-[150px] py-8 px-6 xs:px-8 sm:h-60 md:h-72 sm:p-12 rounded-3xl'
        />
      </div>
      <div className='w-full minmd:w-4/5'>
        <h1 className='font-poppins dark:text-white text-nft-black-1 text-2xl minlg:text-4xl font-semibold ml-4 xs:ml-0'>
          Best Sellers
        </h1>
        <div className='relative flex-1 max-w-full flex mt-3' ref={parentRef}>
          <div
            className='flex flex-row w-max overflow-x-scroll no-scrollbar select-none'
            ref={scrollRef}
          >
            {[6, 7, 8, 9, 10].map((elem, i) => {
              const creatorImage = images[`creator${elem}` as keyof typeof images];
              return (
                <CreatorCard
                  key={`creator-${elem}`}
                  rank={i + 1}
                  creatorImage={creatorImage}
                  creatorName={formattedName}
                  creatorEth={10 - i * 0.5}
                />
              );
            })}
          </div>
          {!hideButtons && (
            <>
              <div
                className='absolute w-8 h-8 minlg:w-12 minlg:h-12 top-45 cursor-pointer left-0'
                onClick={() => handleScroll('left')}
              >
                <Image
                  src={images.left}
                  fill
                  className={`object-contain ${theme === 'light' ? 'filter invert' : ''}`}
                  alt='left_arrow'
                  sizes='(max-width: 1024px) 32px, 48px'
                />
              </div>
              <div
                className='absolute w-8 h-8 minlg:w-12 minlg:h-12 top-45 cursor-pointer right-0'
                onClick={() => handleScroll('right')}
              >
                <Image
                  src={images.right}
                  fill
                  className={`object-contain ${theme === 'light' ? 'filter invert' : ''}`}
                  alt='right_arrow'
                  sizes='(max-width: 1024px) 32px, 48px'
                />
              </div>
            </>
          )}
        </div>
        <div className='mt-10'>
          <div className='flexBetween mx-4 xs:mx-0 minlg:mx-8 sm:flex-col sm:items-start'>
            <h1 className='font-poppins dark:text-white text-nft-black-1 text-2xl minlg:text-4xl font-semibold xs:ml-0 sm:mb-4 flex-1'>
              Hot Bids
            </h1>
            <div>Search bar</div>
          </div>
          <div className='mt-3 w-full flex-wrap justify-start md:justify-center'>
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((elem, i) => {
              return (
                <NFTCard
                  key={`nft-${i}`}
                  nft={{ i, name: `Nifty NFT ${i}` }}
                  seller={formattedName}
                  owner={formattedName}
                  description='Cool NFT on Sale'
                />
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;

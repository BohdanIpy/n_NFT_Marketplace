'use client';

import Image from 'next/image';
import { useTheme } from 'next-themes';

import Link from 'next/link';
import images from '@/assets';
import { Button } from './';

const FooterLinks = ({ heading, items }: { heading: string; items: Array<string> }) => (
  <div className='flex-1 justify-start items-start'>
    <h3 className='font-poppins dark:text-white text-nft-black-1 font-semibold text-xl mb-10'>
      {heading}
    </h3>
    {items.map((elem, i) => (
      <p
        key={i}
        className='dark:text-white text-nft-black-1 font-normal cursor-pointer dark:hover:text-nft-gray-1 hover:text-nft-black-1 my-3'
      >
        {elem}
      </p>
    ))}
  </div>
);

const Footer = () => {
  const { theme } = useTheme();

  return (
    <footer className='flexCenter flex-col border-t dark:border-nft-black-1 border-nft-gray-1 sm:py-8 py-16'>
      <div className='w-full flex flex-row md:flex-col minmd:w-4/5 sm:px-4 px-16'>
        <div className='flexStart flex-1 flex-col'>
          <div className='flexCenter cursor-pointer'>
            <Link href='/'>
              <div className='flexCenter cursor-pointer ' onClick={() => {}}>
                <Image
                  src={images.logo02}
                  className='object-contain'
                  width={32}
                  height={32}
                  alt='logo'
                />
                <p className='block md:hidden dark:text-white text-nft-black-1 font-semibold text-lg ml-1'>
                  Cryptoket
                </p>
              </div>
            </Link>
          </div>

          <p className='font-poppins dark:text-white text-nft-black-1 font-semibold text-base mt-6'>
            Get the latest update
          </p>

          <div className='flexBetween md:w-full minlg:w-557 w-357 mt-6 dark:bg-nft-black-2 bg-white border dark:border-nft-black-2 border-nft-gray-2 rounded-md'>
            <input
              type='email'
              placeholder='Your email'
              className='h-full flex-1 w-full dark:bg-nft-black-2 bg-white px-4 rounded-md dark:text-white text-nft-black-1 font-normal text-xs minlg:text-lg outline-none'
            />
            <div className='flex-initial'>
              <Button btnName='Email me' classStyles='rounded-md' handleClick={() => {}} />
            </div>
          </div>
        </div>

        <div className='flex-1 flexBetweenStart flex-wrap ml-10 md:ml-0 md:mt-8'>
          <FooterLinks heading='CryptoKet' items={['Explore', 'How it Works', 'Contact Us']} />
          <FooterLinks
            heading='CryptoKet'
            items={['Help center', 'Terms of service', 'Legal', 'Privacy policy']}
          />
        </div>
      </div>

      <div className='flexCenter w-full mt-5 border-t dark:border-nft-black-1 border-nft-gray-1 sm:px-4 px-16'>
        <div className='flexBetween flex-row w-full minmd:w-4/5 sm:flex-col mt-7'>
          <p className='font-poppins dark:text-white text-nft-black-1 font-semibold text-base'>
            CryptoKet, Inc. All rights reserved
          </p>
          <div className='flex flex-row sm:mt-4'>
            {[images.instagram, images.twitter, images.telegram, images.discord].map((elem, i) => (
              <div className='mx-2 cursor-pointer' key={i}>
                <Image
                  src={elem}
                  alt={'img'}
                  className={`object-contain ${theme === 'light' ? 'filter invert' : ''}`}
                  width={24}
                  height={24}
                ></Image>
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

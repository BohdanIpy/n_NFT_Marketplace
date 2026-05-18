'use client';

import { useState, useContext, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useTheme } from 'next-themes';
import Image from 'next/image';
import Link from 'next/link';

import images from '@/assets';

import { Button } from './';
import { AppRouterInstance } from 'next/dist/shared/lib/app-router-context.shared-runtime';

interface MenuItemsProps {
  isMobile?: boolean;
  active: string;
  setActive: (item: string) => void;
}

const MenuItems = ({ isMobile = false, active, setActive }: MenuItemsProps) => {
  const generateLinks = (i: number): string => {
    switch (i) {
      case 0:
        return '/';
      case 1:
        return '/created_nfts';
      case 2:
        return '/my_nfts';
      default:
        return '/';
    }
  };

  return (
    <ul className={`list-none flexCenter ${isMobile ? 'flex-col h-full' : 'flex-row'}`}>
      {['Explore NFTs', 'Listed NFTs', 'My NFTs'].map((elem, i) => (
        <li
          key={i}
          onClick={() => {
            setActive(elem);
          }}
          className={`flex flex-row items-center font-poppins font-semibold text-base dark:hover:text-white hover:text-nft-dark mx-3
          ${
            active === elem
              ? 'dark:text-white text-nft-black-1'
              : 'dark:text-nft-gray-3 text-nft-gray-2'
          }
          ${isMobile && 'flex-1'}`}
        >
          <Link href={`${generateLinks(i)}`}>{elem}</Link>
        </li>
      ))}
    </ul>
  );
};

const ButtonGroups = ({
  setActive,
  router,
  isMobile,
}: {
  setActive: (item: string) => void;
  router: AppRouterInstance;
  isMobile: boolean;
}) => {
  const hasConnected: boolean = true;
  return hasConnected ? (
    <Button
      btnName='Create'
      classStyles={`mx-2 rounded-xl ${isMobile && 'flex-grow'}`}
      handleClick={() => {
        setActive('');
        router.push('create_nft');
      }}
    />
  ) : (
    <Button
      btnName='Connect'
      classStyles={`mx-2 rounded-xl ${isMobile && 'flex-grow'}`}
      handleClick={() => {}}
    />
  );
};

const Navbar = () => {
  const { theme, setTheme } = useTheme();
  const [active, setActive] = useState<string>('Explore NFTs');
  const router = useRouter();
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  console.log({ theme });

  return (
    <nav className='flexBetween w-full fixed z-10 p-4 flex-row border-b dark:bg-nft-dark bg-white dark:border-nft-black-1 border-nft-gray-1'>
      <div className='flex flex-1 flex-row items-center justify-start'>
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

        <div className='flex flex-1 flex-row justify-end'>
          <div className='flex items-center mr-2'>
            <input
              type='checkbox'
              className='checkbox'
              id='checkbox'
              onChange={() => {
                setTheme(theme === 'light' ? 'dark' : 'light');
              }}
            ></input>
            <label
              htmlFor='checkbox'
              className='flexBetween w-8 h-4 bg-black rounded-full p-1 relative label'
            >
              <i className='fa fas fa-sun' />
              <i className='fa fas fa-moon' />
              <div className='w-3 h-3 absolute bg-white rounded-full ball'></div>
            </label>
          </div>
        </div>

        <div className='md:hidden flex'>
          <MenuItems active={active} setActive={setActive} />
          <div>
            <ButtonGroups setActive={setActive} router={router} isMobile />
          </div>
        </div>

        <div className='hidden md:flex ml-2'>
          {isOpen ? (
            <Image
              src={images.cross}
              alt='close'
              height={25}
              width={25}
              onClick={() => {
                setIsOpen(false);
              }}
              className={`cursor-pointer object-contain ${
                mounted && theme === 'light' ? 'filter invert' : ''
              }`}
            />
          ) : (
            <Image
              src={images.menu}
              alt='menu'
              height={25}
              width={25}
              onClick={() => {
                setIsOpen(true);
              }}
              className={`cursor-pointer object-contain ${
                mounted && theme === 'light' ? 'filter invert' : ''
              }`}
            />
          )}
        </div>

        {isOpen && (
          <div className='fixed inset-0 top-65 dark:bg-nft-dark gb-white z-10 nav-h flex justify-between flex-col'>
            <div className='flex-1 p-4'>
              <MenuItems active={active} setActive={setActive} isMobile={true} />
            </div>
            <div className='flex flex-row w-full mt-4'>
              <ButtonGroups setActive={setActive} router={router} isMobile={true} />
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;

import React from 'react';

import Image from 'next/image';
import Link from 'next/link';

import images from '@/assets';

interface NFTData {
  i: number;
  name: string;
}

interface NFTCardProps {
  nft: NFTData;
  seller: string;
  owner: string;
  description: string;
}

const NFTCard = ({ nft, seller, owner, description }: NFTCardProps) => {
  return (
    <Link
      href={{
        pathname: '/nft_details',
        query: {
          i: nft.i,
          name: nft.name,
        },
      }}
    >
      <div className='flex-1 min-w-215 max-w-max  xs:max-w-none sm:w-full sm:min-w-155 minmd:min-w-256 minlg:min-w-327 dark:bg-nft-black-3 bg-white rounded-2xl p-4 m-4 minlg:m-8 sm:my-2 sm:mx-2 cursor-pointer shadow-md'>
        <div>
          <Image src={nft.image || images[`nft${nft.i}`]} />
        </div>
        {nft.name}
      </div>
    </Link>
  );
};

export default NFTCard;

'use client';

import {
  UserGroupIcon,
  HomeIcon,
  DocumentDuplicateIcon,
} from '@heroicons/react/24/outline';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';


const links = [
  { name: 'Home', href: '/dustboard', icon: HomeIcon, },
  {
    name: 'misrable-history',
    href: '/dustboard/misrable',
    icon: DocumentDuplicateIcon,
  },
  { name: 'Melancholic', href: '/dustboard/melancholic', icon: UserGroupIcon },
];

export default function NavLinks() {
  const pathname = usePathname();
  return (
    <>
      {links.map(l => {
        const LinkIcon = l.icon;
        return (
          <Link
            key={l.name}
            href={l.href}
            className={clsx(
              'flex h-[60px] grow items-center justify-center gap-2 rounded-md bg-mist-500 p-3 text-sm font-medium hover:bg-sky-100 hover:text-blue-600 md:flex-none md:justify-start md:p-2 md:px-3',
              {
                'bg-sky-300 text-blue-600': pathname === l.href,
              },
            )}
          >
            <LinkIcon className="w-6" />
            <p className="hidden md:block">{l.name}</p>
          </Link>
        );
      })}
    </>
  );
}



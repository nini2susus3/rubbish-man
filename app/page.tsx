import Image from "next/image";
import Link from 'next/link';
import { ArrowRightIcon } from '@heroicons/react/24/outline';

export default function Home() {
  return (
    <div className="box">
      <div className="flex justify-center">
        <h1>ごみ人間</h1>
      </div>
      <div className="flex justify-center">
        <Image
          className="dark:invert"
          src="/globe.svg"
          alt="gomi logo"
          width={100}
          height={20}
          priority
        />
      </div>
      <div className="flex justify-center">
        <Link
          href="/login"
          className="flex items-center gap-5 self-start rounded-lg bg-blue-500 px-6 py-1 text-sm font-medium text-white transition-colors hover:bg-blue-400 md:text-base"
        >
          <span>Log in</span> <ArrowRightIcon className="w-5 md:w-6" />
        </Link>
      </div>
    </div>
  );
}

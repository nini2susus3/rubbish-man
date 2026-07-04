'use client';

import React from 'react';
import {
  SparklesIcon,
  BellAlertIcon
} from '@heroicons/react/24/outline';
import { useState, useEffect } from 'react';
import { AnimalImg, type AnimalKind } from '@/app/lib/definitions';
import { fetchImage } from '@/app/lib/actions';

export type ImageState = {
  [k in 'id' | 'url' | 'animalKind' as k]: AnimalImg[k]
};

const iconMap: { [k in AnimalKind]: typeof SparklesIcon } = {
  cat: SparklesIcon,
  dog: BellAlertIcon,
};

export function AnimalCard(
  { animalKind }: { animalKind: AnimalKind }
): React.ReactNode {
  const [imgState, setImgState] = useState({
    id: 'requesting...', animalKind, url: ''
  });

  useEffect(() => { refreshImg(animalKind) }, []);

  let Icon = iconMap[animalKind];

  async function refreshImg(newAnimalKind: AnimalKind) {
    setImgState({ id: 'requesting...', animalKind, url: '' });

    try {
      const { id, animalKind, url } = await fetchImage(newAnimalKind);
      setImgState({ id, animalKind, url });
    } catch (error) {
      console.log('Image Fetch Error: ', error);
      setImgState(
        { id: 'error', animalKind: newAnimalKind, url: '' }
      );
    }
  };

  return (
    <div className="rounded-xl bg-gray-50 text-blue-500 p-2 shadow-sm">
      <div className="flex p-4">
        {Icon ? <Icon className="h-5 w-5 text-gray-700" /> : null}
        <h3 className="ml-2 text-sm font-medium">{imgState.id}</h3>
      </div>
      <div>
        {imgState.url && <img src={imgState.url} alt="cat image" />}
        <div className="position-center">
          <button
            className="rounded-xl bg-gray-200 text-blue-900 p-3"
            onClick={() => refreshImg('cat')}
          >
            次の猫
          </button>
          <button
            onClick={() => refreshImg('dog')}
            className="rounded-xl bg-gray-200 text-blue-900 p-3"
          >
            次の犬
          </button>
        </div>
      </div>
    </div>
  );
}


import React from 'react';
import { Link } from '@inertiajs/react';

import adoption from '../images/adoption.png';
import shelter from '../images/animal-shelter.png';

export default function Welcome() {
  return (
    <div className="flex min-h-screen flex-col justify-center p-5 md:py-5 md:px-10 text-center leading-[1.2]">
      {/* Header */}
      <div className="mb-5 lg:mx-auto lg:w-1/2">
        <h1 className="mb-5 text-4xl font-bold md:text-5xl lg:text-6xl">
          Welcome to PetCare <i className="fa-solid fa-paw" />
        </h1>
        <p className="text-[14px] md:text-[20px]">
          Connect loving pets with caring families. Whether you're a shelter
          looking to find homes for animals or someone ready to adopt, you're in
          the right place.
        </p>
      </div>

      {/* Choices */}
      <div className="mx-auto flex w-full max-w-5xl flex-col flex-wrap items-center justify-center gap-5 md:flex-row">
        {/* Shelter */}
        <Link
          prefetch
          href="/login"
          className="flex-1 cursor-pointer rounded-3xl border border-gray-200 p-6 transition-transform duration-300 hover:scale-105 dark:border-gray-800"
        >
          <img
            src={shelter}
            alt="Shelter"
            className="mx-auto w-24 md:w-32"
          />
          <h2 className="mt-3 font-bold md:text-2xl">Shelter</h2>
          <p className="mt-1 text-[14px] md:text-[17px]">
            Animal shelters and rescue organizations. Create an account to post
            pets looking for homes.
          </p>
        </Link>

        {/* Adopter */}
        <Link
          prefetch
          href="/adoption"
          className="flex-1 cursor-pointer rounded-3xl border border-gray-200 p-6 transition-transform duration-300 hover:scale-105 dark:border-gray-800"
        >
          <img
            src={adoption}
            alt="Adopter"
            className="mx-auto w-24 md:w-32"
          />
          <h2 className="mt-3 font-bold md:text-2xl">Adopter</h2>
          <p className="mt-1 text-[14px] md:text-[17px]">
            Looking for a new companion? Browse available pets from local
            shelters. No account needed!
          </p>
        </Link>
      </div>
    </div>
  );
}

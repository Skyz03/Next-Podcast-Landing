'use client';
import { useState } from 'react';
import Button from './Button';
import Email from './Email';

export default function Form() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  return (
    <div className="flex w-full flex-col items-center justify-center px-4 md:justify-start md:px-0">
      <div className="flex w-full flex-col items-start md:w-full md:flex-row">
        <div className="flex w-full flex-col">
          <Email
            email={email}
            setEmail={setEmail}
            error={error}
            setError={setError}
          />
          {error && (
            <p className="mt-2 text-red md:ml-4 md:mt-0 md:hidden">{error}</p>
          )}
        </div>

        {/* Button */}
        <div className="mt-4 w-full md:ml-0 md:mt-0 md:w-auto">
          <Button disabled={!!error} />
        </div>
      </div>

      {/* Error Message for larger screens (desktop) */}
      {error && <p className="mt-2 hidden text-red md:block">{error}</p>}
    </div>
  );
}

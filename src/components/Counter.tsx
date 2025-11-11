'use client';
import {FC} from 'react';


const Counter: FC<{
    page: number;
    totalPages: number;
}> = ({
          page,
          totalPages
      }) => (
    <div className="space-y-[17px] poppins">
        <b>{page}</b>/{totalPages}
    </div>
);

export default Counter;

'use client';
import Image from 'next/image';
import {FC, useEffect, useState} from 'react';


interface ResultImageProps {
    comparison: string;
}

const GetImage: FC<ResultImageProps> = ({
                                            comparison
                                        }) => {
    const [gender, setGender] = useState<string | null>(null);

    useEffect(() => {
        const cookieValue = document.cookie
            .split('; ')
            .find(row => row.startsWith('gender='))
            ?.split('=')[1];

        setGender(cookieValue || 'male');
    }, []);

    const imageSrc = gender === 'female' ? `/comparison/female${comparison}.png` : `/comparison/male${comparison}.png`;

    return (
        <Image
            src={imageSrc}
            alt={gender === 'female' ? 'Female' : 'Male'}
            width={168}
            height={240}
        />
    );
};

export default GetImage;

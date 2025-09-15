import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';
import { Plus } from 'lucide-react';
import { useState } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Adoption',
        href: '/adoption',
    },
];

export default function Index() {

    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Adoption" />

            <button onClick={() => setIsModalOpen(true)}
            className='rounded-full bg-blue-600 absolute bottom-3 right-3 cursor-pointer hover:bg-blue-500 transition-all text-white p-3'>
                <Plus size={35}/>
            </button>

            {isModalOpen && (
                <div className='relative w-full h-screen bg-gray-100'>
                    <div className='absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2'>
                    <button onClick={() => setIsModalOpen(false)}
                    className='bg-red-500'> Close</button>
                    </div>

                </div>




            )}

        </AppLayout>
    );
}

import React from 'react';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'About',
        href: '/about',
    },

];

export default function about() {
  return (
    <AppLayout breadcrumbs={breadcrumbs}>
    <Head title="About Us" />
    <div>
      <h1>About page</h1>
    </div>
    </AppLayout>
  );
}

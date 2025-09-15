import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from '@/components/ui/sidebar';
import { type NavItem} from '@/types';
import { Link } from '@inertiajs/react';
import {LayoutGrid, User, Info, House, HandHeart, Dog, Cat} from 'lucide-react';
import AppLogo from './app-logo';
import { route } from 'ziggy-js';

const mainNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        href: route('dashboard'),
        icon: LayoutGrid,
    },
    {
        title: 'Profile',
        href: '/profile',
        icon: User,
    },
    {
        title: 'Adoption',
        href: '/adoption',
        icon: HandHeart,
        children: [
            {
                title: 'Dogs',
                href: '/adoption/dogs',
                icon: Dog,
            },
            {
                title: 'Cats',
                href: '/adoption/cats',
                icon: Cat,
            },
        ],
    },
    {
        title: 'Shelter',
        href: '/shelter',
        icon: House,
    },
];

const footerNavItems: NavItem[] = [
    {
        title: 'About Us',
        href: '/about',
        icon: Info,
    },
];

export function AppSidebar() {
    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href='/dashboard' prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={mainNavItems} />
            </SidebarContent>

            <SidebarFooter>
                <NavFooter items={footerNavItems} className="mt-auto" />
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}

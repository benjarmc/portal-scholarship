/* eslint-disable */
import { FuseNavigationItem } from '@fuse/components/navigation';

export const studentNavigation: FuseNavigationItem[] = [
    {
        id: 'welcome',
        title: 'Welcome',
        subtitle: 'Get scholarships and seize your day',
        type: 'group',
        children: [
            {
                id: 'dashboard',
                title: 'Dashboard',
                type: 'basic',
                icon: 'heroicons_outline:home-modern',
                link: '/example'
            },
            {
                id: 'schoolarship',
                title: 'My schoolarships',
                type: 'basic',
                icon: 'heroicons_outline:banknotes',
                link: '/example'
            },
            {
                id: 'search',
                title: 'Schoolarship search',
                type: 'basic',
                icon: 'heroicons_outline:magnifying-glass-circle',
                link: '/example'
            }
        ]
    },
    {
        id: 'divider-1',
        type: 'divider',
    },
    {
        id: 'help',
        title: 'Help center',
        type: 'basic',
        icon: 'heroicons_outline:chat-bubble-bottom-center-text',
        link: '/example'
    },
    
];

export const schoolNavigation: FuseNavigationItem[] = [
    {
        id: 'welcome',
        title: 'Welcome',
        subtitle: 'Win the day and help students',
        type: 'group',
        children: [
            {
                id: 'dashboard',
                title: 'Dashboard',
                type: 'basic',
                icon: 'heroicons_outline:home-modern',
                link: '/example'
            },
            {
                id: 'schoolarship',
                title: 'My schoolarships',
                type: 'basic',
                icon: 'heroicons_outline:banknotes',
                link: '/example'
            },
            {
                id: 'search',
                title: 'Student search',
                type: 'basic',
                icon: 'heroicons_outline:magnifying-glass-circle',
                link: '/example'
            },
            {
                id: 'downloads',
                title: 'My downloads',
                type: 'basic',
                icon: 'heroicons_outline:arrow-down-circle',
                link: '/example'
            }
        ]
    },
    {
        id: 'divider-1',
        type: 'divider',
    },
    {
        id: 'help',
        title: 'Help center',
        type: 'basic',
        icon: 'heroicons_outline:chat-bubble-bottom-center-text',
        link: '/example'
    },
    
];

export const defaultNavigation: FuseNavigationItem[] = [
    {
        id: 'example',
        title: 'Student',
        type: 'basic',
        icon: 'heroicons_outline:chart-pie',
        link: '/example'
    }
]


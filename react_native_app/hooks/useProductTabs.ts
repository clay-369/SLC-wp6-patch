import { useState } from 'react';

export function useProductTabs(defaultTab: string = 'Beschrijving') {
    const [activeTab, setActiveTab] = useState(defaultTab);
    return {activeTab, setActiveTab};
}
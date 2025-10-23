// app/_layout.tsx
import React from 'react'
import { Tabs } from 'expo-router'
import { TabBar } from '@/components/TabBar'

const TabLayout = () => {
    return (
        <Tabs
            tabBar={props => <TabBar {...props} />}
            screenOptions={{
                headerShown: false,
            }}
        >
            <Tabs.Screen name="Home" options={{ title: "Home" }} />
            <Tabs.Screen name="Search" options={{ title: "Search" }} />
            <Tabs.Screen name="AddProduct" options={{ title: "Add" }} />
            <Tabs.Screen name="Likes" options={{ title: "Likes" }} />
            <Tabs.Screen name="Profile" options={{ title: "Profile" }} />
        </Tabs>
    )
}

export default TabLayout
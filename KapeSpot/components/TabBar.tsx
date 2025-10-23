// components/TabBar.tsx
import { View, TouchableOpacity, StyleSheet, LayoutChangeEvent } from 'react-native';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { Feather } from "@expo/vector-icons";
import TabbarButton from './TabbarButton';
import { useState } from 'react';

export function TabBar({ state, descriptors, navigation }: BottomTabBarProps) {
    const [dimensions, setDimensions] = useState({ height: 20, width: 100 });

    const onTabbarLayout = (e: LayoutChangeEvent) => {
        setDimensions({
            height: e.nativeEvent.layout.height,
            width: e.nativeEvent.layout.width,
        });
    };

    // Custom center button handler - Show modal even if already on AddProduct screen
    const onAddProductPress = () => {
        const currentRoute = state.routes[state.index].name;

        if (currentRoute === 'AddProduct') {
            // If already on AddProduct screen, emit a custom event to show modal
            navigation.emit({
                type: 'tabPress',
                target: 'AddProduct',
                canPreventDefault: true,
            });

            // You can also pass a parameter to trigger the modal
            navigation.navigate('AddProduct', { showModal: true });
        } else {
            // If not on AddProduct screen, navigate to it
            navigation.navigate('AddProduct');
        }
    };

    return (
        <View onLayout={onTabbarLayout} style={styles.tabbar}>
            {state.routes.map((route, index) => {
                // Skip the center button route for normal rendering
                if (route.name === 'AddProduct') return null;

                const { options } = descriptors[route.key];
                const label =
                    options.tabBarLabel !== undefined
                        ? options.tabBarLabel
                        : options.title !== undefined
                            ? options.title
                            : route.name;

                const isFocused = state.index === index;

                const onPress = () => {
                    const event = navigation.emit({
                        type: 'tabPress',
                        target: route.key,
                        canPreventDefault: true,
                    });

                    if (!isFocused && !event.defaultPrevented) {
                        navigation.navigate(route.name, route.params);
                    }
                };

                const onLongPress = () => {
                    navigation.emit({
                        type: 'tabLongPress',
                        target: route.key,
                    });
                };

                return (
                    <TabbarButton
                        key={route.name}
                        onPress={onPress}
                        onLongPress={onLongPress}
                        isFocused={isFocused}
                        routeName={route.name}
                        color={isFocused ? "#fff" : "#222"}
                        label={label}
                    />
                );
            })}

            {/* Custom Center Add Product Button */}
            <TouchableOpacity
                style={styles.centerButton}
                onPress={onAddProductPress}
            >
                <View style={styles.centerButtonIcon}>
                    <Feather name="plus" size={28} color="#fff" />
                </View>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    tabbar: {
        position: 'absolute',
        bottom: 25,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#FFFEEA',
        marginHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 35,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowRadius: 10,
        shadowOpacity: 0.1,
        elevation: 5,
    },
    centerButton: {
        position: 'absolute',
        top: -25,
        left: '50%',
        marginLeft: -30,
        zIndex: 1,
    },
    centerButtonIcon: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: '#874E3B',
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        elevation: 6,
        borderWidth: 4,
        borderColor: '#FFFEEA',
    },
});
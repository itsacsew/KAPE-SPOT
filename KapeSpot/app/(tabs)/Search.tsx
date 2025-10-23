// app/Search.tsx
import React from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';

const Search = () => {
    return (
        <SafeAreaView style={styles.container}>
            <Text style={styles.title}>Search</Text>
            <Text style={styles.subtitle}>Search for products</Text>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f5f5f5',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    subtitle: {
        fontSize: 16,
        color: '#666',
    },
});

export default Search;
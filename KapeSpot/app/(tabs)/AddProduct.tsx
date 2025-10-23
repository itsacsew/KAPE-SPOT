// app/AddProduct.tsx
import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Modal, TextInput, StyleSheet, SafeAreaView } from 'react-native';
import { useFocusEffect, useRoute, useNavigation } from '@react-navigation/native';

// Define the type for route params
type AddProductRouteParams = {
    showModal?: boolean;
};

const AddProduct = () => {
    const [isAddProductModalVisible, setAddProductModalVisible] = useState(false);
    const [isProductFormVisible, setProductFormVisible] = useState(false);
    const route = useRoute();
    const navigation = useNavigation();

    // Type assertion for route params
    const routeParams = route.params as AddProductRouteParams;

    // Show modal when screen is focused (when navigated to via center button)
    useFocusEffect(
        React.useCallback(() => {
            console.log('AddProduct screen focused - showing first modal');
            setAddProductModalVisible(true);
            setProductFormVisible(false);

            return () => {
                console.log('AddProduct screen unfocused');
            };
        }, [])
    );

    // Listen for route params to show modal again
    useEffect(() => {
        if (routeParams?.showModal) {
            console.log('Show modal parameter received - reopening modal');
            setAddProductModalVisible(true);
            setProductFormVisible(false);
        }
    }, [routeParams]);

    const closeAllModals = () => {
        console.log('Closing all modals');
        setAddProductModalVisible(false);
        setProductFormVisible(false);
    };

    const openProductForm = () => {
        console.log('Opening product form');
        setAddProductModalVisible(false);
        setProductFormVisible(true);
    };

    const handleSaveProduct = () => {
        console.log('Saving product');
        setProductFormVisible(false);
        // After saving, show the first modal again
        setAddProductModalVisible(true);
    };

    const handleCloseProductForm = () => {
        console.log('Closing product form');
        setProductFormVisible(false);
        // Show the first modal again when closing product form
        setAddProductModalVisible(true);
    };

    // Function to reopen the first modal
    const reopenFirstModal = () => {
        console.log('Reopening first modal');
        setAddProductModalVisible(true);
        setProductFormVisible(false);
    };

    return (
        <SafeAreaView style={styles.container}>
            {/* Background Content */}
            <View style={styles.mainContent}>
                <Text style={styles.welcomeText}>Product Management</Text>
                <Text style={styles.subText}>Add new products to your inventory</Text>

                {/* Button to reopen modal if user closes it but stays on screen */}

            </View>

            {/* FIRST MODAL - Add Product Options */}
            <Modal
                animationType="slide"
                transparent={true}
                visible={isAddProductModalVisible}
                onRequestClose={closeAllModals}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContainer}>
                        <View style={styles.modalHeader}>
                            <Text style={styles.modalTitle}>Add Product</Text>
                            <TouchableOpacity
                                onPress={closeAllModals}
                                style={styles.closeButton}
                            >
                                <Text style={styles.closeButtonText}>Close</Text>
                            </TouchableOpacity>
                        </View>

                        <View style={styles.optionsContainer}>
                            <TouchableOpacity
                                style={styles.optionItem}
                                onPress={openProductForm}
                            >
                                <View style={styles.optionRadio}>
                                    <View style={styles.radioCircle} />
                                </View>
                                <Text style={styles.optionText}>Add One Product</Text>
                            </TouchableOpacity>

                            <TouchableOpacity style={styles.optionItem}>
                                <View style={styles.optionRadio}>
                                    <View style={styles.radioCircle} />
                                </View>
                                <Text style={styles.optionText}>Add Suggested Product</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>

            {/* SECOND MODAL - Product Form */}
            <Modal
                animationType="slide"
                transparent={true}
                visible={isProductFormVisible}
                onRequestClose={handleCloseProductForm}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.productFormContainer}>
                        <ScrollView contentContainerStyle={styles.formScrollContent}>
                            <View style={styles.formHeader}>
                                <Text style={styles.formTitle}>Add Product</Text>
                                <TouchableOpacity
                                    onPress={handleCloseProductForm}
                                    style={styles.closeButton}
                                >
                                    <Text style={styles.closeButtonText}>Close</Text>
                                </TouchableOpacity>
                            </View>

                            {/* Product Name */}
                            <View style={styles.formSection}>
                                <Text style={styles.sectionLabel}>Product Name</Text>
                                <TextInput
                                    style={styles.textInput}
                                    placeholder="Enter product name"
                                    placeholderTextColor="#999"
                                />
                            </View>

                            <View style={styles.divider} />

                            {/* Product Group */}
                            <View style={styles.formSection}>
                                <Text style={styles.sectionLabel}>Product Group (Ex. Soft Drinks)</Text>
                                <TextInput
                                    style={styles.textInput}
                                    placeholder="Enter product group"
                                    placeholderTextColor="#999"
                                />
                            </View>

                            <View style={styles.divider} />

                            {/* Product Name Detailed */}
                            <View style={styles.formSection}>
                                <Text style={styles.sectionLabel}>Product Name (Ex. Coke Mismo 100ML)</Text>
                                <TextInput
                                    style={styles.textInput}
                                    placeholder="Enter detailed product name"
                                    placeholderTextColor="#999"
                                />
                            </View>

                            <View style={styles.divider} />

                            {/* Product Code */}
                            <View style={styles.formSection}>
                                <Text style={styles.sectionLabel}>Product Code (Optional)</Text>
                                <TextInput
                                    style={styles.textInput}
                                    placeholder="Enter product code"
                                    placeholderTextColor="#999"
                                />
                            </View>

                            <View style={styles.divider} />

                            {/* Unit of Measurement */}
                            <View style={styles.formSection}>
                                <Text style={styles.sectionLabel}>Unit of Measurement:</Text>
                                <View style={styles.measurementRow}>
                                    <Text style={styles.measurementText}>Per pieces</Text>
                                    <Text style={styles.measurementUnit}>(pcs)</Text>
                                </View>
                            </View>

                            <View style={styles.divider} />

                            {/* Price and Cost */}
                            <View style={styles.formSection}>
                                <Text style={styles.sectionLabel}>Price (Presyo o SRP)</Text>
                                <Text style={styles.sectionSubLabel}>Cost (Puhunan)</Text>
                                <View style={styles.priceRow}>
                                    <TextInput
                                        style={[styles.textInput, styles.halfInput]}
                                        placeholder="0.00"
                                        placeholderTextColor="#999"
                                        keyboardType="numeric"
                                    />
                                    <TextInput
                                        style={[styles.textInput, styles.halfInput]}
                                        placeholder="0.00"
                                        placeholderTextColor="#999"
                                        keyboardType="numeric"
                                    />
                                </View>
                            </View>

                            <View style={styles.divider} />

                            {/* Stocks */}
                            <View style={styles.formSection}>
                                <Text style={styles.sectionLabel}>Stocks</Text>
                                <Text style={styles.sectionSubLabel}>Low Stock Level</Text>
                                <View style={styles.stockRow}>
                                    <View style={styles.stockInputContainer}>
                                        <TextInput
                                            style={[styles.textInput, styles.stockInput]}
                                            placeholder="0"
                                            placeholderTextColor="#999"
                                            keyboardType="numeric"
                                        />
                                        <Text style={styles.stockUnit}>pcs</Text>
                                    </View>
                                    <View style={styles.stockInputContainer}>
                                        <TextInput
                                            style={[styles.textInput, styles.stockInput]}
                                            placeholder="0"
                                            placeholderTextColor="#999"
                                            keyboardType="numeric"
                                        />
                                        <Text style={styles.stockUnit}>pcs</Text>
                                    </View>
                                </View>
                            </View>

                            <View style={styles.divider} />

                            {/* Additional Options */}
                            <View style={styles.formSection}>
                                <Text style={styles.sectionLabel}>Variant</Text>
                                <Text style={styles.sectionSubLabel}>Add-on</Text>
                                <Text style={styles.sectionSubLabel}>Notes</Text>
                                <Text style={styles.sectionSubLabel}>Description</Text>
                                <Text style={styles.sectionSubLabel}>Selling Method</Text>
                            </View>

                            <View style={styles.divider} />

                            {/* Online Store */}
                            <View style={styles.formSection}>
                                <Text style={styles.sectionLabel}>Add to Online Store</Text>
                            </View>

                            <View style={styles.divider} />

                            {/* Save Button */}
                            <TouchableOpacity
                                style={styles.saveButton}
                                onPress={handleSaveProduct}
                            >
                                <Text style={styles.saveButtonText}>SAVE</Text>
                            </TouchableOpacity>

                            <View style={styles.spacer} />
                        </ScrollView>
                    </View>
                </View>
            </Modal>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    mainContent: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    welcomeText: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 10,
    },
    subText: {
        fontSize: 16,
        color: '#666',
        textAlign: 'center',
        marginBottom: 20,
    },
    reopenButton: {
        backgroundColor: '#874E3B',
        paddingVertical: 12,
        paddingHorizontal: 24,
        borderRadius: 8,
        marginTop: 20,
    },
    reopenButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'flex-end',
    },
    modalContainer: {
        backgroundColor: 'white',
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        padding: 20,
        minHeight: 300,
    },
    productFormContainer: {
        backgroundColor: 'white',
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        maxHeight: '90%',
    },
    formScrollContent: {
        padding: 20,
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    formHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    modalTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#333',
    },
    formTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#333',
    },
    closeButton: {
        padding: 5,
    },
    closeButtonText: {
        color: '#874E3B',
        fontSize: 16,
        fontWeight: 'bold',
    },
    optionsContainer: {
        marginTop: 10,
    },
    optionItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    optionRadio: {
        width: 20,
        height: 20,
        borderRadius: 10,
        borderWidth: 2,
        borderColor: '#874E3B',
        marginRight: 15,
        justifyContent: 'center',
        alignItems: 'center',
    },
    radioCircle: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: '#874E3B',
    },
    optionText: {
        fontSize: 16,
        color: '#333',
    },
    formSection: {
        marginVertical: 10,
    },
    sectionLabel: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 5,
    },
    sectionSubLabel: {
        fontSize: 14,
        color: '#666',
        marginBottom: 3,
    },
    textInput: {
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8,
        padding: 12,
        fontSize: 16,
        backgroundColor: '#f9f9f9',
    },
    halfInput: {
        flex: 1,
        marginHorizontal: 5,
    },
    priceRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    stockRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    stockInputContainer: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        marginHorizontal: 5,
    },
    stockInput: {
        flex: 1,
        marginRight: 10,
    },
    stockUnit: {
        fontSize: 14,
        color: '#666',
        fontWeight: 'bold',
    },
    measurementRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 5,
    },
    measurementText: {
        fontSize: 16,
        color: '#333',
        marginRight: 10,
    },
    measurementUnit: {
        fontSize: 14,
        color: '#666',
        fontStyle: 'italic',
    },
    divider: {
        height: 1,
        backgroundColor: '#e0e0e0',
        marginVertical: 15,
    },
    saveButton: {
        backgroundColor: '#874E3B',
        paddingVertical: 15,
        borderRadius: 10,
        alignItems: 'center',
        marginTop: 20,
    },
    saveButtonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
    spacer: {
        height: 20,
    },
});

export default AddProduct;
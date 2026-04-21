import {
    Alert,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

export default function HomeScreen() {

    const handleOrder = () => {
        Alert.alert("Mellow's Coffee", "Your order has been placed ☕");
    };

    const handlePromo = () => {
        Alert.alert("Promo", "Buy 1 Take 1 Latte today!");
    };

    return (
        <View style={styles.container}>

            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.logo}>Mellow's Coffee</Text>
                <Text style={styles.tagline}>Relax. Sip. Enjoy.</Text>
            </View>

            {/* Search Bar */}
            <TextInput
                placeholder="Search your favorite coffee..."
                style={styles.input}
            />

            {/* Promo Section */}
            <View style={styles.promo}>
                <Text style={styles.promoTitle}>🔥 Today's Special</Text>
                <Text style={styles.promoText}>Caramel Macchiato - ₱130</Text>
            </View>

            {/* Categories */}
            <View style={styles.section}>
                <Text style={styles.title}>Menu</Text>
                <Text>☕ Espresso</Text>
                <Text>🥛 Mocha</Text>
                <Text>🍫 Americano</Text>
                <Text>🧊 Macchiato</Text>
                <Text>☕ Frappe</Text>
            </View>

            {/* Buttons */}
            <TouchableOpacity style={styles.buttonPrimary} onPress={handleOrder}>
                <Text style={styles.buttonText}>Order Now</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.buttonSecondary} onPress={handlePromo}>
                <Text style={styles.buttonText}>View Promo</Text>
            </TouchableOpacity>

            {/* Footer */}
            <View style={styles.footer}>
                <Text>📍 Surigao City</Text>
                <Text>📞 0912-345-6789</Text>
            </View>

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#fdf6f0',
    },
    header: {
        alignItems: 'center',
        marginBottom: 20,
    },
    logo: {
        fontSize: 26,
        fontWeight: 'bold',
        color: '#5c3d2e',
    },
    tagline: {
        fontSize: 14,
        color: '#8b6f47',
    },
    input: {
        backgroundColor: '#fff',
        padding: 12,
        borderRadius: 10,
        marginBottom: 15,
    },
    promo: {
        backgroundColor: '#ffe8cc',
        padding: 15,
        borderRadius: 12,
        marginBottom: 15,
    },
    promoTitle: {
        fontWeight: 'bold',
        marginBottom: 5,
    },
    promoText: {
        fontSize: 16,
    },
    section: {
        backgroundColor: '#fff',
        padding: 15,
        borderRadius: 12,
        marginBottom: 15,
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 5,
    },
    buttonPrimary: {
        backgroundColor: '#6f4e37',
        padding: 15,
        borderRadius: 12,
        alignItems: 'center',
        marginBottom: 10,
    },
    buttonSecondary: {
        backgroundColor: '#a67c52',
        padding: 15,
        borderRadius: 12,
        alignItems: 'center',
    },
    buttonText: {
        color: '#fff',
        fontWeight: 'bold',
    },
    footer: {
        marginTop: 20,
        alignItems: 'center',
    },
});
import { View, Text, StyleSheet } from "react-native";

type Props = {
    title: string
    description: string
    color?: string
}

export default function Card({
    title,
    description,
    color = '#6200ea',
}: Props){
    return(
        <View style={[styles.card, { borderLeftColor: color, borderLeftWidth:2 }]}>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.description}>{description}</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#fff',
        padding: 16,
        borderRadius: 8,
        marginBottom: 12,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2},
        shadowOpacity: 0.1
    },
    title: {
        fontSize: 18,
        fontWeight: '600',
        marginBottom: 4
    },
    description: {
        color: '#666'
    }
})
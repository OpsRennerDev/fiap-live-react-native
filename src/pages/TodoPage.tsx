import { useState } from "react";
import { FlatList, 
    TextInput, 
    Pressable, 
    View, 
    Text, 
    TouchableOpacity, 
    StyleSheet, 
    KeyboardAvoidingView, 
    Platform,
} from "react-native";
import { useCounter } from "../hooks/useCounter";


type Tarefa = {
    id: number;
    texto: string;
    concluido: boolean;
}

type Props = {
    onBack: () => void;
}

export default function TodoPage(){
    const [tarefas, setTarefas] = useState<Tarefa[]>([
        {id: 1, texto: 'Estudar useState', concluido: false},
        {id: 2, texto: 'Estudar useEffect', concluido: true},
        {id: 3, texto: 'Estudar useMemo', concluido: false},
    ])


    const {count} = useCounter(10)


    const [texto, setTexto] = useState('')

    const addTodo = () => {
        if (texto.trim() === '' ) return;
        const newTodo: Tarefa = {
            id: Date.now(),
            texto: texto.trim(),
            concluido: false
        };
        setTarefas([...tarefas, newTodo]);
        setTexto('')
    }

    const toggleDone = (id: number) =>{
        setTarefas(
            tarefas.map((task) => (task.id === id ? {...task, concluido: !task.concluido}: task)) 
        );
    }

    const remove = (id: number) => {
        setTarefas(tarefas.filter((task) => task.id !== id ))
    }

    const done = tarefas.filter((task) => task.concluido).length;

    const ComponentList = ({id, concluido, texto}: Tarefa) => {
        return (
            <View style={[styles.item, concluido && styles.itemChecked]}>
                <Pressable onPress={() => toggleDone(id)}>
                    <Text>{concluido ? '✅' : '❌'}</Text>
                </Pressable>
                <Text>{texto}</Text>
                <TouchableOpacity onPress={() => remove(id)}>
                    <Text>🗑️</Text>
                </TouchableOpacity>
            </View>
        )
    }

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
            <Text>{done}</Text>
            <FlatList 
                data={tarefas}
                keyExtractor={(item) => String(item.id)}
                contentContainerStyle={styles.list}
                renderItem={({item}) => <ComponentList {...item}/>}
                ListEmptyComponent={
                    <Text>Nenhuma tarefa ainda!</Text>
                }
            />

            {/* Input */}
            <View style={styles.inputArea}>
                <TextInput 
                    placeholder="Nova tarefa..."
                    placeholderTextColor="#999"
                    value={texto}
                    onChangeText={setTexto}
                    onSubmitEditing={addTodo}
                />
                <TouchableOpacity onPress={addTodo}>
                    <Text>+</Text>
                </TouchableOpacity>
            </View>
        </KeyboardAvoidingView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f0f9ff'
    },
    list: {
        paddingHorizontal: 14,
        paddingBottom: 10
    },
    item: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        borderRadius: 10,
        padding: 14,
        marginBottom: 8,
        elevation: 1,
        shadowColor: '#000',
        shadowOffset: {width: 0, height: 1},
        shadowOpacity: 0.06,
    },
    itemChecked: {
        opacity: 0.6,
    },
    inputArea: {
        flexDirection: 'row',
        padding: 14,
        backgroundColor: '#fff',
        borderTopWidth: 1,
        borderTopColor: '#e2e8f0',
        gap: 10,
    }
})
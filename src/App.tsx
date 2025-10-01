import { useState } from 'react';
import SystemBox from './components/SystemBox';
import Text from './components/Text';
import Button from './components/Button';
import './App.css';
import Input from './components/Input';

function App() {
    const [count, setCount] = useState(0);
    const [text, setText] = useState('');

    function handleTextChange(value: string) {
        const pinyinMap: { [key: string]: string } = {
            'a1': 'ā', 'a2': 'á', 'a3': 'ǎ', 'a4': 'à',
            'e1': 'ē', 'e2': 'é', 'e3': 'ě', 'e4': 'è',
            'i1': 'ī', 'i2': 'í', 'i3': 'ǐ', 'i4': 'ì',
            'o1': 'ō', 'o2': 'ó', 'o3': 'ǒ', 'o4': 'ò',
            'u1': 'ū', 'u2': 'ú', 'u3': 'ǔ', 'u4': 'ù',
            'v1': 'ǖ', 'v2': 'ǘ', 'v3': 'ǚ', 'v4': 'ǜ'
        };

        const convertToAccentedPinyin = (input: string) => {
            return input.replace(/([aeiouv])([1-4])/g, (match, p1, p2) => {
          return pinyinMap[p1 + p2] || match;
            });
        };

        setText(convertToAccentedPinyin(value));
    }

    return (
        <SystemBox
            flexDirection="column"
            alignItems="center"
            justifyContent="center"
        >
            <Text fontSize="large" fontWeight="bold">
                Pinyin Flashcards
            </Text>
            <SystemBox
                flexDirection="row"
                justifyContent="space-between"
                alignItems="center"
            >
                <Input onChange={handleTextChange} />
                <Button
                    label={`${count}`}
                    onClick={() => setCount((count) => count + 1)}
                />
            </SystemBox>
            <SystemBox>
                <Text fontSize="large">Text: {text}</Text>
            </SystemBox>
        </SystemBox>
    );
}

export default App;

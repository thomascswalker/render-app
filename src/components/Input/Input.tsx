import type React from 'react';
import * as style from './Input.css';

type InputProps = React.PropsWithChildren<{
    onChange?: (value: string) => void;
}>;

function Input({ onChange }: InputProps) {
    return (
        <input
            className={style.container}
            onChange={(e) => onChange?.(e.target.value)}
        />
    );
}

export default Input;

interface Props {
    readonly value: number;
    readonly label: string;
}

export function Stat({ value, label }: Props) {
    return (
        <div className="stat">
            <dt>{label}</dt>
            <dd>{new Intl.NumberFormat('en-US').format(value)}</dd>
        </div>
    );
}

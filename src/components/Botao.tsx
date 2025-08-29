interface BotaoProps {
    cor?: 'green' | 'blue' | 'gray'
    className?: string
    children: any
    onClick?: () => void // Adicionei a prop onClick, pois botões geralmente a possuem
}

export default function Botao(props: BotaoProps) {
    // Mapeamento das cores para as classes completas do Tailwind
    const cores = {
        green: 'from-green-400 to-green-700',
        blue: 'from-blue-400 to-blue-700',
        gray: 'from-gray-400 to-gray-700',
    }

    // Seleciona a cor do map, ou usa 'gray' como padrão
    const corClasses = cores[props.cor ?? 'gray']
    return (
        <button onClick={props.onClick} className={`
            bg-gradient-to-r ${corClasses}
            text-white
            rounded-md
            px-4 py-2  
            ${props.className}
        `}>
            {props.children}
        </button>
    )
}
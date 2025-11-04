import "./IconButton.css";

export type IconButtonProps = {
    icon: string;
    text: string;
    onClick?: () => void;
};

export function IconButton({ icon, text, onClick }: IconButtonProps) {
    return (
        <button class="IconButton" type="button" onClick={onClick}>
            <span class="material-symbols-outlined">{icon}</span>
            {text}
        </button>
    );
}

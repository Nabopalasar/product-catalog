import { ReactNode } from "react";

interface TitleProps {
    text: string;
    children?: ReactNode;
}

export const Title = ({text}: TitleProps) => {
    return <h2 className="font-bold mb-3">{text}</h2>
}
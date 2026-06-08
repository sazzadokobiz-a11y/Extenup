"use client";

import { createContext, ReactNode, useState } from "react";

interface OrderContextType {
    orderItems: string[];
    setOrderItems: React.Dispatch<React.SetStateAction<string[]>>;
    selectedSize: string;
    setSelectedSize: React.Dispatch<React.SetStateAction<string>>;
    color: string;
    setColor: React.Dispatch<React.SetStateAction<string>>;
}

export const OrderContext = createContext<OrderContextType>({
    orderItems: [],
    setOrderItems: () => { },
    selectedSize: "Size",
    setSelectedSize: () => { },
    color: "Color",
    setColor: () => { },
});

export const OrderProvider = ({children}: {children: ReactNode}) => {
    const [orderItems, setOrderItems] = useState<string[]>([]);
    const [selectedSize, setSelectedSize] = useState("Size");
    const [color, setColor] = useState("Color");

    return (
        <OrderContext.Provider
            value={{
                orderItems,
                setOrderItems,
                selectedSize,
                setSelectedSize,
                color,
                setColor
            }}
        >
            {children}
        </OrderContext.Provider>
    );
};
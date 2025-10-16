import React from "react";
export type AppButtonProps = {
    title: string;
    onPress: () => void;
    disabled?: boolean;
    color?: string;
};
export declare const AppButton: React.FC<AppButtonProps>;

import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";

export type AppButtonProps = {
  title: string;
  onPress: () => void;
  disabled?: boolean;
  color?: string;
};

export const AppButton: React.FC<AppButtonProps> = ({
  title,
  onPress,
  disabled = false,
  color = "#007bff",
}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      style={[
        styles.button,
        { backgroundColor: color, opacity: disabled ? 0.5 : 1 },
      ]}
    >
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 20,
    alignItems: "center",
  },
  text: {
    color: "#fff",
    fontWeight: "600",
  },
});

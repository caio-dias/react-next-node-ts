import { borderRadius, colors, fontSize, spacing } from "@/constants/Theme"
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableOpacityProps,
} from "react-native"

interface ButtonProps extends TouchableOpacityProps {
  title: string
  variant?: "primary" | "secondary"
  loading?: Boolean
}

export function Button({
  title,
  variant = "primary",
  loading = false,
  disabled,
  style,
  ...AllButtonsProps
}: ButtonProps) {
  const backgroundColor = variant === "primary" ? colors.green : colors.brand

  return(
    <TouchableOpacity
      style={[
        { backgroundColor: backgroundColor },
        styles.button,
        (disabled || loading) && styles.buttonDisabled,
        style,
      ]}
      {...AllButtonsProps}
    >
        {loading ? (
          <ActivityIndicator />
        ) : (
          <Text
            style={styles.buttonText}
          >
            {title}
          </Text>
        )}
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  button: {
    width: "100%",
    height: 50,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.lg,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: colors.background,
    fontSize: fontSize.lg,
    fontWeight: 600,
  }
})
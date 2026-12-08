import { borderRadius, colors, fontSize, spacing } from "@/constants/Theme"
import { StyleSheet, Text, TextInput, TextInputProps, View } from "react-native"

interface InputProps extends TextInputProps {
  label?: string
}

export function Input({ label, style, ...TextInputAllProps }: InputProps) {
  return(
    <View style={styles.container}>
      { label && <Text style={styles.label}>{ label }</Text> }
      <TextInput
        style={[styles.input, style]}
        {...TextInputAllProps}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    width: "100%"
  },
  label: {
    color: colors.primary,
    fontSize: fontSize.lg,
    marginBottom: spacing.sm
  },
  input: {
    height: 50,
    backgroundColor: colors.backgroundInput,
    borderRadius: borderRadius.md,
    borderColor: colors.borderColor,
    paddingHorizontal: spacing.md,
    color: colors.primary,
    fontSize: fontSize.lg,
  },
})
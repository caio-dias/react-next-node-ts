import { StyleSheet, Text, TouchableOpacity, TouchableOpacityProps } from "react-native"

interface ButtonProps extends TouchableOpacityProps {
  title: string
  variant?: "primary" | "secondary"
  loading? : boolean
}

export function Button({
  title,
  variant = "primary",
  loading = false,
  disabled,
  style,
  ...AllButtonsProps
}: ButtonProps) {
  return(
    <TouchableOpacity style={styles.container}>
      <Text>
        {title}
      </Text>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  container: {
    width: "100%"
  }
})
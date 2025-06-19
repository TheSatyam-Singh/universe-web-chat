import * as React from "react"
import volcanoDynamic from "../icons/volcanodynamic.gif"

interface VolcanoDynamicIconProps
  extends React.ImgHTMLAttributes<HTMLImageElement> {
  size?: number
}

export const VolcanoDynamicIcon = ({
  size = 42,
  ...props
}: VolcanoDynamicIconProps) => (
  <img
    src={
      typeof volcanoDynamic === "string" ? volcanoDynamic : volcanoDynamic.src
    }
    alt="Volcano Dynamic Icon"
    width={size}
    height={size}
    style={{
      display: "inline-block",
      width: size,
      height: size,
      ...props.style,
      maxWidth: "unset",
      maxHeight: "unset",
    }}
    {...props}
  />
)

export default VolcanoDynamicIcon

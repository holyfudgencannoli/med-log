import { FlexStyle, ViewStyle } from "react-native";


export const colors = {
    primary: '#0000ff', 
    secondary: '#44ff88', 
    background: '#f5f5f5', 
    surface: '#ffffff', 
    accent: '#00ffff',  
    error: '#b00020',
    text: '#000000',
    textShadow: 'rgba(0, 0, 0, 0.2)',
    onSurface: '#000000',
    disabled: 'rgba(0, 0, 0, 0.38)',
    placeholder: 'rgba(0, 0, 0, 0.54)',
    backdrop: 'rgba(0, 0, 0, 0.5)',
  }

export const theme = {
  // button:,
  // 'Card',
  // 'Dialog',
  // 'Input',
  // 'List',
  // 'Modal',
  // 'Navbar',
  // 'Popover',
  // 'Text',
  // 'Tooltip',
  view_primary: {
    backgroundColor: 'rgba(0, 0, 255, 0.3)',
    // opacity: 100
  } as const as FlexStyle & ViewStyle
  

}

import { definePreset } from '@primeuix/themes'
import Aura from '@primeuix/themes/aura'

const HomebookPreset = definePreset(Aura, {
  semantic: {
    primary: {
      50: '#eef8ff',
      100: '#d6ecff',
      200: '#addaff',
      300: '#78bfff',
      400: '#439fff',
      500: '#267cf6',
      600: '#1b62d1',
      700: '#174eaa',
      800: '#183f88',
      900: '#18366f',
      950: '#132247'
    },
    colorScheme: {
      light: {
        primary: {
          color: '{primary.500}',
          contrastColor: '#ffffff',
          hoverColor: '{primary.600}',
          activeColor: '{primary.700}'
        },
        highlight: {
          background: '#eff7ff',
          focusBackground: '#d8ebff',
          color: '#163456',
          focusColor: '#102946'
        }
      }
    }
  }
})

export default HomebookPreset

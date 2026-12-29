import { ScrollView, StyleSheet, type StyleProp, type ViewStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { MaxContentWidth } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type ScreenProps = {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
};

/**
 * Base container for every screen. It lays out from the space it is given, so the same code
 * works on a folded or unfolded iPhone Duo and on other iPhones.
 */
export function Screen({ children, style }: ScreenProps) {
  const theme = useTheme();

  return (
    <ScrollView
      style={{ backgroundColor: theme.background }}
      // iOS keeps content clear of the status bar and of tab bars, whichever edge they are on.
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={styles.content}>
      {/* The Duo can inset one side and not the other, which a vertical ScrollView ignores. */}
      <SafeAreaView edges={['left', 'right']} style={[styles.column, style]}>
        {children}
      </SafeAreaView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  // No flexGrow here: iOS adds the bar insets on top of the content height, so content that
  // fills the frame ends up partly hidden behind the tab bar.
  content: {
    alignItems: 'center',
  },
  column: {
    width: '100%',
    maxWidth: MaxContentWidth,
  },
});

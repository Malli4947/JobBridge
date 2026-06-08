import { Platform, StyleSheet } from 'react-native';
import app_colors from '../Themes/Colors';
import { getStatusBarHeight } from 'react-native-status-bar-height';
import { rHeight, rWidth } from '../Themes/pixalSizes';
import fonts from '../Themes/fonts';
import { flexVaraiables } from '../Themes/FlexVaraiables';

const statusBarHeight = getStatusBarHeight();

const constStyles = StyleSheet.create({
  light_container: {
    flex: 1,
    backgroundColor: app_colors.WHITE,
  },
  Button: {
    backgroundColor: app_colors.Primary_ButtonColor,
    paddingHorizontal: rWidth(20),
    paddingVertical: rHeight(16),
    borderRadius: rWidth(12),
    alignItems: flexVaraiables.CENTER,
    justifyContent: flexVaraiables.CENTER
  },
  buttonText: {
    fontSize: rWidth(16),
    fontFamily: fonts.Font_700,
    color: app_colors.WHITE
  },
  borderButton: {
    borderWidth: 1,
    borderColor: app_colors.borderColor,
    borderRadius: rWidth(12),
    alignItems: flexVaraiables.CENTER,
    justifyContent: flexVaraiables.CENTER,
    flexDirection: flexVaraiables.ROW,
    paddingHorizontal: rWidth(20),
    paddingVertical: rHeight(14),
  },
  borderButtonText: {
    fontSize: rWidth(16),
    fontFamily: fonts.Font_700,
    color: app_colors.Primary_TextColor,
    marginLeft: rWidth(16)
  }
});

export default constStyles;

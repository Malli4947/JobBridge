//--------------------------------: created by baargav
import React from 'react';
import { Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import app_colors from '../Themes/Colors';
import { flexVaraiables } from '../Themes/FlexVaraiables';
import { rHeight, rWidth } from '../Themes/pixalSizes';
import fonts from '../Themes/fonts';

const CustomButton = props => {
  const {
    buttonText,
    handleClick,
    buttonStyle,
    textStyle,
    disabled = false,
    showView = true,
  } = props;

  return (
    <View style={[showView && styles.btnView]}>
      <TouchableOpacity
        disabled={disabled}
        style={[styles.buttonView, buttonStyle]}
        onPress={handleClick}>
        <Text style={[styles.buttonText, textStyle]}>{buttonText}</Text>
      </TouchableOpacity>
    </View>
  );
};

export default CustomButton;

const styles = StyleSheet.create({
  buttonView: {
    width: rWidth(361),
    height: rHeight(54),
    backgroundColor: app_colors.BUTTON_COLOR,
    borderRadius: rHeight(99),
    justifyContent: flexVaraiables.CENTER,
    alignContent: flexVaraiables.CENTER,
  },
  buttonTextContainer: {
    flexDirection: flexVaraiables.ROW,
    alignSelf: flexVaraiables.CENTER,
  },
  buttonText: {
    fontSize: rHeight(20),
    color: app_colors.WHITE,
    textAlign: flexVaraiables.CENTER,
    fontFamily: fonts.Font_700,
  },
  btnView: {
    height: rHeight(80),
    backgroundColor: app_colors.WHITE,
    position: flexVaraiables.ABSOLUTE,
    bottom: rHeight(Platform.OS == 'ios' ? 10 : 0),
    width: '100%',
    alignItems: flexVaraiables.CENTER,
    justifyContent: flexVaraiables.CENTER,
    borderTopWidth: 1,
    borderColor: app_colors.BORDER_COLOR,
  },
});

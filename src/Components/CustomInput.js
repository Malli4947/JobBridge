import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableHighlight,
} from 'react-native';

import { rWidth, rHeight } from '../Themes/pixalSizes';
import app_colors from '../Themes/Colors';
import { flexVaraiables } from '../Themes/FlexVaraiables';
import fonts from '../Themes/fonts';

const CustomInput = ({
  label,
  placeholder,
  onChangeText,
  value,
  icon: IconComponent,
  containerStyle,
  autoFocus = false,
  onFocus,
  onBlur,
  keyboardType,
  labelStyle,
  returnKeyType,
  inputRef,
  onSubmitEditing,
  defaultValue,
  editable = true,
  showLable = false,
  onIconPres,
  righIcon: RightIconComponent,
  showIcon = true,
  maxLength,
  secureTextEntry = false,
}) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View
      style={[
        styles.con_1,
        containerStyle,
        { borderColor: isFocused ? app_colors.Pink_Color : app_colors.borderColor }, // Change borderColor based on focus state
      ]}
    >
      {showLable && (
        <Text style={[styles.inputHeader, labelStyle]}>{label}</Text>
      )}
      {showIcon === true && IconComponent && <IconComponent />}
      <TextInput
        placeholder={placeholder}
        placeholderTextColor={app_colors.Primary_TextColor}
        style={styles.textInput}
        selectionColor={app_colors.Pink_Color} // Pink selection color for text
        onChangeText={onChangeText}
        defaultValue={defaultValue}
        autoFocus={autoFocus}
        onFocus={(e) => {
          setIsFocused(true);
          onFocus && onFocus(e); // Call the onFocus prop if provided
        }}
        onBlur={(e) => {
          setIsFocused(false);
          onBlur && onBlur(e); // Call the onBlur prop if provided
        }}
        keyboardType={keyboardType}
        returnKeyType={returnKeyType}
        ref={inputRef}
        onSubmitEditing={onSubmitEditing}
        editable={editable}
        maxLength={maxLength}
        secureTextEntry={secureTextEntry}
      />
      {RightIconComponent && (
        <TouchableHighlight
          underlayColor={app_colors.primaryLight}
          onPress={onIconPres}
          style={{ position: 'absolute', right: 30, borderRadius: 99 }}
        >
          <RightIconComponent />
        </TouchableHighlight>
      )}
    </View>
  );
};

export default CustomInput;

const styles = StyleSheet.create({
  con_1: {
    width: '100%',
    height: rHeight(56),
    borderWidth: rWidth(1),
    marginTop: rHeight(16),
    borderRadius: 12,
    borderColor: app_colors.borderColor,
    backgroundColor: app_colors.WHITE,
    flexDirection: flexVaraiables.ROW,
    alignSelf: 'center',
    paddingLeft: rWidth(16),
  },
  inputHeader: {
    position: flexVaraiables.ABSOLUTE,
    top: -13,
    left: rWidth(12.5),
    color: app_colors.Primary_TextColor,
    fontFamily: fonts.Font_400,
    fontSize: rWidth(12),
    borderRadius: 16,
  },
  textInput: {
    color: app_colors.Primary_TextColor,
    fontFamily: fonts.Font_400,
    fontSize: rWidth(16),
    textAlignVertical: flexVaraiables.CENTER,
    width: '100%',
    marginLeft: rWidth(5),
    marginTop: rHeight(5),
  },
});

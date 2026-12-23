import React from "react";
import { StyleSheet } from "react-native";
import { Searchbar as RNPSearchbar, useTheme } from "react-native-paper";

import { useTranslation } from "localization";

const styles = StyleSheet.create({
  container: { borderRadius: 14, borderWidth: 1, height: 48 },
  input: { minHeight: 0 },
});

type Props = {
  placeholder?: string;
  onChange: (value: string) => void;
  value?: string;
};

export const Searchbar = (props: Props) => {
  const {
    placeholder: placeholderProp = "common:search",
    onChange,
    value,
  } = props;

  const { t } = useTranslation();
  const theme = useTheme();

  return (
    <RNPSearchbar
      placeholder={t(placeholderProp)}
      onChangeText={onChange}
      inputStyle={styles.input}
      style={[styles.container, { borderColor: theme.colors.outlineVariant }]}
      value={value as string}
    />
  );
};

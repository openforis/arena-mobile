import { useMemo } from "react";

import { Icon } from "./Icon";
import { statusColors } from "theme/statusColors";

type Props = {
  hasErrors?: boolean;
  hasWarnings?: boolean;
  size?: number;
};

export const AlertIcon = (props: Props) => {
  const { hasErrors, hasWarnings, size } = props;

  const iconColor = useMemo(() => {
    if (hasErrors) return statusColors.error;
    if (hasWarnings) return statusColors.warning;
    return undefined;
  }, [hasErrors, hasWarnings]);

  return iconColor ? (
    <Icon color={iconColor} size={size} source="alert" />
  ) : null;
};

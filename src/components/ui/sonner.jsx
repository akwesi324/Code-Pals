import { useTheme } from "next-themes";
import { Toaster, toast } from "sonner";

const ToasterComponent = ({ ...props }) => {
  const { theme = "system" } = useTheme();

  return (
    <Toaster {...props} theme={theme} />
  );
};

export { Toaster, toast };

import ThemeSwitch from "@/components/theme-switch";

const AuthLayout = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  return (
    <div className="grid">
      <div className="absolute mt-4 mr-4 justify-self-end">
        <ThemeSwitch />
      </div>
      <div className="flex h-screen items-center justify-center">{children}</div>
    </div>
  );
};

export default AuthLayout;

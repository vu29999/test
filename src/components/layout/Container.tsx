import clsx from "clsx";

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
}

const Container = ({ children, className }: ContainerProps) => {
  return (
    <div className={clsx("mx-auto w-full max-w-[156rem]", className)}>
      <div className="w-full">{children}</div>
    </div>
  );
};

export default Container;

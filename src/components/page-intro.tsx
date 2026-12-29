import { cn, fadeIn } from "@/lib/utils";

type Props = {
  title: string;
  children?: React.ReactNode;
  className?: string;
};

export default function PageIntro({ title, children, className }: Props) {
  return (
    <section className={cn(fadeIn, "flex flex-col gap-3 pt-4 sm:pt-8", className)}>
      <h1 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h1>
      {children ? <div className="max-w-xl text-pretty leading-7 text-muted-foreground">{children}</div> : null}
    </section>
  );
}

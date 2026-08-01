import Link from "next/link";
import { type ComponentProps } from "react";

import { cn } from "@/lib/utils";

type ButtonProps = ComponentProps<"button"> & {
  asChild?: false;
};

type ButtonLinkProps = ComponentProps<typeof Link> & {
  asChild: true;
};

export function Button(props: ButtonProps | ButtonLinkProps) {
  const className = cn(
    "inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
    props.className,
  );

  if (props.asChild) {
    const { asChild, className: _className, ...linkProps } = props;
    void asChild;
    void _className;
    return <Link className={className} {...linkProps} />;
  }

  const { asChild, className: _className, ...buttonProps } = props;
  void asChild;
  void _className;
  return <button className={className} {...buttonProps} />;
}

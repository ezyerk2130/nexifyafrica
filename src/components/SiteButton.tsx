import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { isSafeHref, safeHref } from "@/lib/url";

export type SiteButtonVariant = "primary" | "primary-on-light" | "disabled";

interface SiteButtonSharedProps {
  children: ReactNode;
  variant?: SiteButtonVariant;
  className?: string;
  title?: string;
}

export interface SiteButtonLinkProps extends SiteButtonSharedProps {
  href: string;
  external?: boolean;
  type?: never;
  disabled?: never;
  onClick?: never;
}

export interface SiteButtonButtonProps extends SiteButtonSharedProps {
  href?: never;
  external?: never;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  onClick?: ButtonHTMLAttributes<HTMLButtonElement>["onClick"];
}

export type SiteButtonProps = SiteButtonLinkProps | SiteButtonButtonProps;

function joinClasses(...parts: Array<string | undefined | false>): string {
  return parts.filter(Boolean).join(" ");
}

function isInternalNavigationHref(href: string): boolean {
  const value = href.trim();
  return (
    value.startsWith("/") || value.startsWith("#") || value.startsWith("?")
  );
}

function resolveVariantClasses(
  variant: SiteButtonVariant,
  isDisabled: boolean,
  className?: string,
): string {
  const variantClass =
    variant === "primary-on-light"
      ? "site-button--primary-on-light"
      : "site-button--primary";

  return joinClasses(
    "site-button",
    variantClass,
    (variant === "disabled" || isDisabled) && "site-button--disabled",
    className,
  );
}

function SiteButtonArrow() {
  return (
    <span className="site-button__icon" aria-hidden="true">
      <svg
        className="site-button__arrow"
        width={18}
        height={18}
        viewBox="0 0 18 18"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M4.5 4.5L13.5 13.5M13.5 13.5H7.5M13.5 13.5V7.5"
          stroke="currentColor"
          strokeWidth={1.75}
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
      </svg>
    </span>
  );
}

function SiteButtonLabel({ children }: { children: ReactNode }) {
  return <span className="site-button__label">{children}</span>;
}

export function SiteButton(props: SiteButtonProps) {
  const { children, variant = "primary", className, title } = props;
  const isDisabled = variant === "disabled";

  const content = (
    <>
      <SiteButtonLabel>{children}</SiteButtonLabel>
      <SiteButtonArrow />
    </>
  );

  if ("href" in props && props.href !== undefined) {
    const resolvedHref = safeHref(props.href, "/");
    const useNextLink =
      !props.external &&
      isInternalNavigationHref(resolvedHref) &&
      isSafeHref(props.href);

    const linkClassName = resolveVariantClasses(variant, isDisabled, className);

    if (isDisabled) {
      return (
        <span
          className={linkClassName}
          aria-disabled="true"
          role="link"
        >
          {content}
        </span>
      );
    }

    if (useNextLink) {
      return (
        <Link href={resolvedHref} className={linkClassName}>
          {content}
        </Link>
      );
    }

    return (
      <a
        href={resolvedHref}
        className={linkClassName}
        title={title}
        {...(props.external || !isInternalNavigationHref(resolvedHref)
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
      >
        {content}
      </a>
    );
  }

  const {
    type = "button",
    disabled = false,
    onClick,
  } = props as SiteButtonButtonProps;
  const buttonDisabled = isDisabled || disabled;

  return (
    <button
      type={type}
      className={resolveVariantClasses(variant, buttonDisabled, className)}
      disabled={buttonDisabled}
      onClick={onClick}
      title={title}
    >
      {content}
    </button>
  );
}
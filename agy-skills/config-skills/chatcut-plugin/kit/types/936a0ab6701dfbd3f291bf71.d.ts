import type { VariantProps } from "./4115ca36d2f64446aa3b786c";
export declare const buttonVariants: (props?: ({
    size?: "icon" | "default" | "compact" | "dense" | "icon-lg" | "icon-md" | "icon-sm" | "lg" | "sm" | null | undefined;
    variant?: "link" | "default" | "destructive" | "ghost" | "outline" | "secondary" | null | undefined;
} & import("./85bbb362e8cc3dcefc5e113d").ClassProp) | undefined) => string;
export declare function Button({ asChild, className, raised, size, variant, ...props }: React.ComponentProps<"button"> & VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
    /** The skin's raised face. Only Send and Export wear it; every other button is flat. */
    raised?: boolean;
}): import("react/jsx-runtime").JSX.Element;

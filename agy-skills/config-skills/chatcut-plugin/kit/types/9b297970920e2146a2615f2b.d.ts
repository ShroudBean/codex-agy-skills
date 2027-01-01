import { Select as SelectPrimitive } from "./d96091554af9964cd5531c83";
import * as React from "react";
declare function InspectorSelectContent({ children }: {
    children: React.ReactNode;
}): import("react/jsx-runtime").JSX.Element;
declare function Select({ defaultOpen, lazyContent, ...props }: React.ComponentProps<typeof SelectPrimitive.Root> & {
    /** Skip mounting closed DocumentFragment portal when trigger already renders its label. */
    lazyContent?: boolean;
}): import("react/jsx-runtime").JSX.Element;
declare function SelectContent({ align, children, className, forceMount, position, ref, style, ...props }: React.ComponentProps<typeof SelectPrimitive.Content>): import("react/jsx-runtime").JSX.Element | null;
declare function SelectGroup({ ...props }: React.ComponentProps<typeof SelectPrimitive.Group>): import("react/jsx-runtime").JSX.Element;
declare function SelectItem({ children, className, ...props }: React.ComponentProps<typeof SelectPrimitive.Item>): import("react/jsx-runtime").JSX.Element;
declare function SelectLabel({ className, ...props }: React.ComponentProps<typeof SelectPrimitive.Label>): import("react/jsx-runtime").JSX.Element;
declare function SelectScrollDownButton({ className, ...props }: React.ComponentProps<typeof SelectPrimitive.ScrollDownButton>): import("react/jsx-runtime").JSX.Element;
declare function SelectScrollUpButton({ className, ...props }: React.ComponentProps<typeof SelectPrimitive.ScrollUpButton>): import("react/jsx-runtime").JSX.Element;
declare function SelectSeparator({ className, ...props }: React.ComponentProps<typeof SelectPrimitive.Separator>): import("react/jsx-runtime").JSX.Element;
declare function SelectTrigger({ children, className, ref, size, ...props }: React.ComponentProps<typeof SelectPrimitive.Trigger> & {
    size?: "default" | "sm";
}): import("react/jsx-runtime").JSX.Element;
declare function SelectValue({ children, ...props }: React.ComponentProps<typeof SelectPrimitive.Value>): import("react/jsx-runtime").JSX.Element;
export { InspectorSelectContent, Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectScrollDownButton, SelectScrollUpButton, SelectSeparator, SelectTrigger, SelectValue, };

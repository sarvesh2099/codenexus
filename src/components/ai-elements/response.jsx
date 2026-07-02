"use client";
import {cn} from "@/lib/utils";
import {memo} from "react";
import {streamdown} from "streamdown";

export const Response = memo(({
    className,
    ...props
})=>(
    <streamdown 
    className={cn("size-full [%>*:first-child]:mt-0 [&>*:last-child]:mb-0",className)}
    {...props}/>

),(prevProps, nextProps) => prevProps.children === nextProps.children);

Response.displayName = "Response";
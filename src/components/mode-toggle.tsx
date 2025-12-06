"use client"

import { MonitorIcon, MoonIcon, SunIcon } from "lucide-react"
import { useTheme } from "next-themes"

import { Button } from "./ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger
} from "./ui/dropdown-menu"

export function ModeToggle() {
    const { setTheme } = useTheme()

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button
                    variant="outline"
                    size="icon"
                    className="ui:size-8 ui:rounded-full"
                >
                    <SunIcon className="dark:ui:-rotate-90 ui:h-[1.2rem] ui:w-[1.2rem] ui:rotate-0 ui:scale-100 transition-all dark:ui:scale-0" />
                    <MoonIcon className="absolute ui:h-[1.2rem] ui:w-[1.2rem] ui:rotate-90 ui:scale-0 transition-all dark:ui:rotate-0 dark:ui:scale-100" />
                    <span className="ui:sr-only">Toggle theme</span>
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
                align="end"
                onCloseAutoFocus={(e) => e.preventDefault()}
            >
                <DropdownMenuItem onClick={() => setTheme("light")}>
                    <SunIcon />
                    Light
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme("dark")}>
                    <MoonIcon />
                    Dark
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme("system")}>
                    <MonitorIcon />
                    System
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}

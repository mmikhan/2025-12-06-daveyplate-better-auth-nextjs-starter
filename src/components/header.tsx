import { GitHubIcon, UserButton } from "@daveyplate/better-auth-ui"
import Link from "next/link"

import { ModeToggle } from "./mode-toggle"
import { Button } from "./ui/button"

export function Header() {
    return (
        <header className="ui:sticky ui:top-0 ui:z-50 ui:flex ui:h-12 ui:justify-between ui:border-b ui:bg-background/60 ui:px-safe-or-4 ui:backdrop-blur ui:md:h-14 ui:md:px-safe-or-6">
            <Link href="/" className="flex items-center gap-2">
                <svg
                    className="ui:size-5"
                    fill="none"
                    height="45"
                    viewBox="0 0 60 45"
                    width="60"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path
                        className="fill-black dark:fill-white"
                        clipRule="evenodd"
                        d="M0 0H15V45H0V0ZM45 0H60V45H45V0ZM20 0H40V15H20V0ZM20 30H40V45H20V30Z"
                        fillRule="evenodd"
                    />
                </svg>
                BETTER-AUTH. STARTER
            </Link>

            <div className="flex items-center gap-2">
                <Link
                    href="https://github.com/daveyplate/better-auth-nextjs-starter"
                    target="_blank"
                >
                    <Button
                        variant="outline"
                        size="icon"
                        className="ui:size-8 ui:rounded-full"
                    >
                        <GitHubIcon />
                    </Button>
                </Link>

                <ModeToggle />
                <UserButton size="icon" />
            </div>
        </header>
    )
}

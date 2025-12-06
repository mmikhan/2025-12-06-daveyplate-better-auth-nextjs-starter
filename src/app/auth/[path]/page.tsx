import { AuthView } from "@daveyplate/better-auth-ui"
import { authViewPaths } from "@daveyplate/better-auth-ui/server"
import Link from "next/link"

export const dynamicParams = false

export function generateStaticParams() {
    return Object.values(authViewPaths).map((path) => ({ path }))
}

export default async function AuthPage({
    params
}: {
    params: Promise<{ path: string }>
}) {
    const { path } = await params

    return (
        <main className="ui:container ui:flex ui:grow ui:flex-col ui:items-center ui:justify-center ui:gap-4 ui:self-center ui:p-4 ui:md:p-6">
            <AuthView path={path} />

            {!["callback", "sign-out"].includes(path) && (
                <p className="ui:w-3xs ui:text-center ui:text-muted-foreground ui:text-xs">
                    By continuing, you agree to our{" "}
                    <Link
                        className="ui:text-warning ui:underline"
                        href="/terms"
                        target="_blank"
                    >
                        Terms of Service
                    </Link>{" "}
                    and{" "}
                    <Link
                        className="ui:text-warning ui:underline"
                        href="/privacy"
                        target="_blank"
                    >
                        Privacy Policy
                    </Link>
                    .
                </p>
            )}
        </main>
    )
}

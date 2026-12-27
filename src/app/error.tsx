"use client";

import { useEffect } from "react";

type ErrorPageProps = { error: Error & { digest?: string }; unstable_retry: () => void };

const buttonClasses =
    "inline-flex min-h-12 min-w-[164px] items-center justify-center rounded-full px-7 text-sm font-semibold transition duration-300 hover:-translate-y-0.5";

// This file loads with every page, so it uses plain markup instead of the shared
// components (they would add about 30 KB of JavaScript to each page).
export default function ErrorPage({ error, unstable_retry }: ErrorPageProps) {
    useEffect(() => {
        console.error(error);
    }, [error]);

    return (
        <main className="grid min-h-screen place-items-center px-5 py-20">
            <div className="rainbow-border w-full max-w-3xl rounded-[2.5rem]">
                <div className="rounded-[2.45rem] bg-[var(--surface)] px-6 py-16 text-center shadow-[var(--shadow-glow)] sm:px-12">
                    <p className="font-display text-5xl sm:text-6xl">
                        <span className="rainbow-text">Oops</span>
                    </p>
                    <h1 className="mt-4 font-display text-xl text-[var(--text)] sm:text-2xl">Something went wrong.</h1>
                    <p className="mx-auto mt-4 max-w-md text-base leading-8 text-[var(--muted)]">
                        This page ran into a problem. Please try again, or go back to the home page.
                    </p>

                    <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
                        <button
                            type="button"
                            onClick={unstable_retry}
                            className={`rainbow-bg text-white shadow-[var(--shadow-glow)] ${buttonClasses}`}
                        >
                            Try Again
                        </button>
                        {/* A full page load on purpose: it also resets whatever caused the error */}
                        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
                        <a
                            href="/"
                            className={`border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] ${buttonClasses}`}
                        >
                            Back to Home
                        </a>
                    </div>
                </div>
            </div>
        </main>
    );
}

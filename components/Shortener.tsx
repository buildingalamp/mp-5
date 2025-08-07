"use client";
import insertUrlToDB from "@/lib/insertUrlToDB";
import {useEffect, useState} from "react";

export default function Shortener() {
    const [original, setOriginal] = useState("");
    const [alias, setAlias] = useState("");
    const [error, setError] = useState("");
    const [shortened, setShortened] = useState("");
    const [loading, setLoading] = useState(false);
    const [domain, setDomain] = useState("");
    const [copied, setCopied] = useState(false);

    // handle submission
    async function submitUrl() {
        setLoading(true);
        setError("");
        setCopied(false);
        try {
            // create new DB document
            const result = await insertUrlToDB({original, alias});
            if (result.length > 0) {
                setError(result);
            } else {
                // success, set full alias url
                setShortened(`${domain}/${alias}`);
            }
        } catch (e) {
            console.error(e);
            setError("Something went wrong. Please try again later.");
        } finally {
            setLoading(false);
        }
    }

    const copyToClipboard = () => {
        if (shortened) {
            navigator.clipboard.writeText(shortened);
            setCopied(true);
        }
    };

    useEffect(() => {
        setDomain(window.location.origin);
    }, []);

    return (
        <div className="w-full bg-white p-6 rounded-xl border-2">
            <header className="mb-6">
                <h1 className="font-bold text-2x text-center">Shorten a URL</h1>
            </header>
            <form
                onSubmit={(e) => {
                    e.preventDefault();
                    submitUrl();
                }}
                className="space-y-4"
            >
                <div>
                    <label htmlFor="url" className="text-lg">
                        Original URL
                    </label>
                    <div>
                        <input
                            placeholder="https://originalurl.com/xxxxxxxxxx"
                            name="url"
                            className="w-full border px-3 py-2 rounded-md"
                            required
                            disabled={loading}
                            value={original}
                            onChange={(e) => setOriginal(e.target.value)}
                        />
                    </div>
                </div>

                <div>
                    <label htmlFor="alias" className="text-lg">
                        Custom URL
                    </label>
                    <div className="flex gap-2 items-center">
                        <p className="text-neutral-500 whitespace-nowrap">{domain}/</p>
                        <input
                            placeholder="your-custom-url"
                            name="alias"
                            required
                            disabled={loading}
                            className="w-48 border px-3 py-3 rounded-md"
                            value={alias}
                            onChange={(e) => setAlias(e.target.value)}
                        />
                    </div>
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full text-white bg-black font-medium rounded-lg text-md px-5 py-2.5 text-center"
                >
                    {loading ? "Shortening..." : "Shorten"}
                </button>

                {error && (
                    <div className="text-sm font-medium text-red-600 text-center">
                        {error}
                    </div>
                )}
            </form>

            {shortened && (
                <div className="mt-6 p-4 rounded-lg border">
                    <div className="flex flex-col gap-2">
                        <div className="text-md font-medium">
                            Your shortened custom URL:
                        </div>
                        <div className="flex items-center gap-2">
                            <a
                                href={shortened}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-primary font-medium hover:underline break-all"
                            >
                                {shortened}
                            </a>
                            <button
                                onClick={copyToClipboard}
                                className="ml-auto shrink-0 px-3 py-2 rounded-md active:bg-neutral-100 transition-colors"
                            >
                                {copied ? "Copied✓" : "Copy to Clipboard"}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
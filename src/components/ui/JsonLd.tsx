/** Structured data for search engines */
export default function JsonLd({ data }: { data: object[] }) {
    const json = JSON.stringify({ "@context": "https://schema.org", "@graph": data });

    return (
        <script
            type="application/ld+json"
            // "<" is escaped so the text can never close the script tag
            dangerouslySetInnerHTML={{ __html: json.replace(/</g, "\\u003c") }}
        />
    );
}
